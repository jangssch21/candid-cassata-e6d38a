export type LeadFormType = "consultation" | "contact" | "quote-request";

export interface LeadSubmissionInput {
  formType: LeadFormType;
  name: string;
  phone: string;
  email: string;
  service?: string;
  preferredTime?: string;
  zipCode?: string;
  priority?: string;
  notes?: string;
  netlifySubject: string;
}

export interface LeadSubmissionResult {
  appointmentId: string | null;
  confirmationEmailSent: boolean;
  netlifyRecorded: boolean;
}

/**
 * Submits a general lead form to BOTH:
 * 1. `/api/appointment` — sends the confirmation email to the submitter & agency email via SMTP.
 * 2. `/__forms.html` — records every submission in the Netlify Forms dashboard.
 */
export async function submitLeadForm(
  input: LeadSubmissionInput
): Promise<LeadSubmissionResult> {
  const apiPromise = (async () => {
    const apiResponse = await fetch("/api/appointment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        formType: input.formType,
        name: input.name,
        phone: input.phone,
        email: input.email,
        service: input.service,
        preferredTime: input.preferredTime,
        zipCode: input.zipCode,
        priority: input.priority,
        notes: input.notes,
      }),
    });

    if (apiResponse.ok) {
      const data = await apiResponse.json();
      return {
        ok: Boolean(data.success),
        clientEmailSent: Boolean(data.clientEmailSent ?? data.emailSent),
        appointmentId: typeof data.appointmentId === "string" ? data.appointmentId : null,
        clientError: null as string | null,
      };
    }

    if (apiResponse.status >= 400 && apiResponse.status < 500) {
      const errData = await apiResponse.json().catch(() => null);
      return {
        ok: false,
        clientEmailSent: false,
        appointmentId: null,
        clientError: (errData?.error as string) || "Please check your form details and try again.",
      };
    }

    return {
      ok: false,
      clientEmailSent: false,
      appointmentId: null,
      clientError: null as string | null,
    };
  })();

  const netlifyPromise = (async () => {
    const params = new URLSearchParams({
      "form-name": input.formType,
      subject: input.netlifySubject,
      name: input.name,
      phone: input.phone,
      email: input.email,
      service: input.service || "",
    });
    if (input.preferredTime !== undefined) params.set("preferredTime", input.preferredTime);
    if (input.zipCode !== undefined) params.set("zipCode", input.zipCode);
    if (input.priority !== undefined) params.set("priority", input.priority);
    if (input.notes !== undefined) params.set("notes", input.notes);

    const formResponse = await fetch("/__forms.html", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString(),
    });
    return formResponse.ok;
  })();

  const [apiSettled, netlifySettled] = await Promise.allSettled([apiPromise, netlifyPromise]);

  const apiResult =
    apiSettled.status === "fulfilled"
      ? apiSettled.value
      : { ok: false, clientEmailSent: false, appointmentId: null, clientError: null };

  const netlifyAccepted = netlifySettled.status === "fulfilled" && netlifySettled.value;

  // If the API explicitly rejected invalid input (4xx), surface that message
  if (apiResult.clientError) {
    throw new Error(apiResult.clientError);
  }

  if (!apiResult.ok && !netlifyAccepted) {
    throw new Error("Form submission failed");
  }

  return {
    appointmentId: apiResult.appointmentId,
    confirmationEmailSent: apiResult.clientEmailSent,
    netlifyRecorded: netlifyAccepted,
  };
}
