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
 * and transmits ONLY the opaque ciphertext envelope (plus optional transient
 * confirmation email address for sending a zero-PHI receipt).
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

  let apiDeliveredRemotely = false;
  let apiSavedLocally = false;
  let confirmationEmailSent = false;

  // 2. Submit ciphertext envelope to our hardened API endpoint
  //    (optional confirmationEmail is used transiently to send a zero-PHI receipt and never stored)
  try {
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
      apiDeliveredRemotely = Boolean(data.deliveredRemotely);
      apiSavedLocally = Boolean(data.savedLocally);
      confirmationEmailSent = Boolean(data.confirmationEmailSent);
    }
  } catch {
    // Fall through to ciphertext-only Netlify backup
  }

  // 3. If no remote delivery channel (SMTP/webhook) was configured on the server,
  //    also transmit the ALREADY-ENCRYPTED ciphertext envelope via Netlify Forms
  //    so the agency can retrieve and decrypt it offline with their private key.
  let netlifyAccepted = false;
  if (!apiDeliveredRemotely) {
    try {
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
      netlifyAccepted = formResponse.ok;
    } catch {
      // Local dev servers may not handle Netlify /__forms.html POSTs
    }
  }

  if (!apiDeliveredRemotely && !apiSavedLocally && !netlifyAccepted) {
    throw new Error(
      "Your encrypted application could not be transmitted right now. Please try again or call our office directly."
    );
  }

  return {
    referenceId: envelope.ref,
    keyFingerprint: envelope.kid,
    submittedAt: envelope.submittedAt,
    formType: envelope.formType,
    deliveryChannel: apiDeliveredRemotely
      ? "api"
      : netlifyAccepted
      ? "netlify-ciphertext"
      : "local-encrypted",
    confirmationEmailSent,
  };
}
