import {
  ApplicationFormType,
  EncryptedApplicationEnvelope,
  encryptApplicationPayload,
} from "./crypto";

export interface SecureSubmissionResult {
  referenceId: string;
  keyFingerprint: string;
  submittedAt: string;
  formType: ApplicationFormType;
  deliveryChannel: "api" | "netlify-ciphertext" | "local-encrypted";
  confirmationEmailSent: boolean;
}

export interface SecureConfirmationOptions {
  email?: string;
  lang?: "en" | "ko";
}

/**
 * Encrypts the application payload in the browser (RSA-OAEP-4096 + AES-256-GCM)
 * and transmits ONLY the opaque ciphertext envelope:
 * 1. To `/api/secure-application` (sends encrypted attachment to agency + zero-PHI receipt to applicant)
 * 2. To Netlify Forms (`/__forms.html`) with ciphertext-only metadata so submissions appear in Netlify Forms
 */
export async function submitEncryptedApplication(
  formType: ApplicationFormType,
  payload: Record<string, unknown>,
  confirmation?: SecureConfirmationOptions
): Promise<SecureSubmissionResult> {
  // 1. Encrypt entirely inside the browser before any network traffic
  const envelope: EncryptedApplicationEnvelope = await encryptApplicationPayload(
    formType,
    payload
  );

  // 2. Submit ciphertext envelope to hardened API endpoint AND ciphertext-only Netlify Forms in parallel
  //    (optional confirmationEmail is sent ONLY to our API endpoint for a transient zero-PHI receipt — NEVER to Netlify Forms)
  const apiPromise = (async () => {
    const requestPayload: Record<string, unknown> = { ...envelope };
    const trimmedEmail = confirmation?.email?.trim();
    if (trimmedEmail) {
      requestPayload.confirmationEmail = trimmedEmail;
      if (confirmation?.lang === "ko" || confirmation?.lang === "en") {
        requestPayload.confirmationLang = confirmation.lang;
      }
    }

    const apiResponse = await fetch("/api/secure-application", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store",
      },
      body: JSON.stringify(requestPayload),
    });

    if (apiResponse.ok) {
      const data = await apiResponse.json();
      return {
        deliveredRemotely: Boolean(data.deliveredRemotely),
        savedLocally: Boolean(data.savedLocally),
        confirmationEmailSent: Boolean(data.confirmationEmailSent),
      };
    }

    return {
      deliveredRemotely: false,
      savedLocally: false,
      confirmationEmailSent: false,
    };
  })();

  const netlifyPromise = (async () => {
    const formResponse = await fetch("/__forms.html", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        "form-name": "secure-application",
        subject: `[ENCRYPTED] ${formType} Application (${envelope.ref})`,
        ref: envelope.ref,
        formType: envelope.formType,
        submittedAt: envelope.submittedAt,
        kid: envelope.kid,
        encryptedEnvelope: JSON.stringify(envelope),
      }).toString(),
    });
    return formResponse.ok;
  })();

  const [apiSettled, netlifySettled] = await Promise.allSettled([apiPromise, netlifyPromise]);

  const apiResult =
    apiSettled.status === "fulfilled"
      ? apiSettled.value
      : { deliveredRemotely: false, savedLocally: false, confirmationEmailSent: false };

  const netlifyAccepted = netlifySettled.status === "fulfilled" && netlifySettled.value;

  if (!apiResult.deliveredRemotely && !apiResult.savedLocally && !netlifyAccepted) {
    throw new Error(
      "Your encrypted application could not be transmitted right now. Please try again or call our office directly."
    );
  }

  return {
    referenceId: envelope.ref,
    keyFingerprint: envelope.kid,
    submittedAt: envelope.submittedAt,
    formType: envelope.formType,
    deliveryChannel: apiResult.deliveredRemotely
      ? "api"
      : netlifyAccepted
      ? "netlify-ciphertext"
      : "local-encrypted",
    confirmationEmailSent: apiResult.confirmationEmailSent,
  };
}
