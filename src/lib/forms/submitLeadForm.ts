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
}

/**
 * Submits a general lead form to `/api/appointment` so both the agency
 * and the submitter receive confirmation emails via SMTP, with automatic
 * fallback to Netlify Forms (`/__forms.html`) if SMTP is unavailable.
 */
export async function submitLeadForm(
  input: LeadSubmissionInput
): Promise<LeadSubmissionResult> {
  let apiSucceeded = false;
  let ownerEmailSent = false;
  let clientEmailSent = false;
  let appointmentId: string | null = null;
  let apiErrorMessage: string | null = null;

  try {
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
      apiSucceeded = Boolean(data.success);
      ownerEmailSent = Boolean(data.ownerEmailSent ?? data.emailSent);
      clientEmailSent = Boolean(data.clientEmailSent ?? data.emailSent);
      appointmentId = typeof data.appointmentId === "string" ? data.appointmentId : null;
    } else if (apiResponse.status >= 400 && apiResponse.status < 500) {
      const errData = await apiResponse.json().catch(() => null);
      apiErrorMessage = errData?.error || null;
    }
  } catch {
    // Fall through to Netlify Forms backup
  }

  // If the server explicitly rejected invalid input (4xx), surface that immediately
  if (apiErrorMessage) {
    throw new Error(apiErrorMessage);
  }

  // If SMTP did not deliver to the agency owner, submit to Netlify Forms as a backup
  let netlifyAccepted = false;
  if (!ownerEmailSent) {
    try {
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
      netlifyAccepted = formResponse.ok;
    } catch {
      // Local dev servers do not serve Netlify Forms POST handlers
    }
  }

  if (!apiSucceeded && !netlifyAccepted) {
    throw new Error("Form submission failed");
  }

  return {
    appointmentId,
    confirmationEmailSent: clientEmailSent,
  };
}
