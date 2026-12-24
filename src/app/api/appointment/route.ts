import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import nodemailer from "nodemailer";
import { AGENCY_CONFIG } from "@/lib/data";

type LeadFormType = "consultation" | "contact" | "quote-request";

interface AppointmentPayload {
  formType?: LeadFormType;
  lang?: "en" | "ko";
  name?: string;
  fullName?: string;
  phone?: string;
  email?: string;
  service?: string;
  coverageType?: string;
  preferredTime?: string;
  priority?: string;
  zipCode?: string;
  notes?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@<>()[\]\\,;:\s@"]+@[^\s@<>()[\]\\,;:\s@"]+\.[^\s@<>()[\]\\,;:\s@"]{2,}$/;

const COVERAGE_LABELS: Record<string, string> = {
  medicare: "Medicare Coverage",
  "covered-ca": "Covered California (Individual & Family)",
  "group-health": "Small Business Group Health",
};

const PRIORITY_LABELS: Record<string, string> = {
  "keep-doctor": "Keep Current Doctors & Hospital",
  "lowest-premium": "Lowest Monthly Cost / Maximize Subsidies",
  "rx-drugs": "Prescription Drug (Part D) Coverage",
  "comprehensive-benefits": "Comprehensive Dental, Vision & Hearing",
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function normalizeFormType(value?: string): LeadFormType {
  if (value === "contact" || value === "quote-request" || value === "consultation") {
    return value;
  }
  return "consultation";
}

function getFormCopy(formType: LeadFormType) {
  switch (formType) {
    case "contact":
      return {
        ownerSubjectPrefix: "New Contact Page Inquiry",
        ownerHeading: "New Contact Inquiry Received",
        ownerIntro: "A visitor has submitted an inquiry via the Contact page:",
        clientSubject: `We Received Your Message - ${AGENCY_CONFIG.name}`,
        clientLead:
          "Thank you for reaching out. We have received your inquiry and a licensed California health insurance advisor will review your message and respond shortly.",
        summaryTitle: "Your Inquiry Summary:",
      };
    case "quote-request":
      return {
        ownerSubjectPrefix: "New Quote Request",
        ownerHeading: "New Quote Comparison Request Received",
        ownerIntro: "A prospective client has completed the 60-Second Quote Matcher:",
        clientSubject: `Your California Health Plan Quote Request - ${AGENCY_CONFIG.name}`,
        clientLead:
          "We have received your request for a <strong>100% free customized California health plan comparison</strong>.",
        summaryTitle: "Your Quote Request Summary:",
      };
    default:
      return {
        ownerSubjectPrefix: "New Consultation Request",
        ownerHeading: "New Consultation Request Received",
        ownerIntro: "A client has submitted a consultation request via the website:",
        clientSubject: `Consultation Request Confirmed - ${AGENCY_CONFIG.name}`,
        clientLead:
          "We have received your request for a <strong>100% free California health insurance consultation</strong>.",
        summaryTitle: "Your Consultation Summary:",
      };
  }
}

export async function POST(request: Request) {
  try {
    const body: AppointmentPayload = await request.json();
    const formType = normalizeFormType(body.formType);
    const name = sanitizeHeaderValue(body.name || body.fullName || "");
    const phone = sanitizeHeaderValue(body.phone || "");
    const email = sanitizeHeaderValue(body.email || "");
    const rawService = (body.service || body.coverageType || "General Consultation").trim();
    const service = COVERAGE_LABELS[rawService] || rawService;
    const preferredTime = (body.preferredTime || "").trim();
    const zipCode = (body.zipCode || "").trim();
    const rawPriority = (body.priority || "").trim();
    const priority = PRIORITY_LABELS[rawPriority] || rawPriority;
    const notes = (body.notes || body.message || "").trim();

    if (!name || !phone || !email) {
      return NextResponse.json(
        { error: "Name, phone number, and email address are required." },
        { status: 400 }
      );
    }

    if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const timestamp = new Date().toISOString();
    const appointmentRecord = {
      id: `APT-${Date.now()}`,
      formType,
      timestamp,
      name,
      phone,
      email,
      service,
      preferredTime: preferredTime || "Standard Business Hours",
      zipCode,
      priority,
      notes,
    };

    // 1. Best-effort local persistence (dev / self-hosted environments; skipped on read-only serverless hosts)
    try {
      const appointmentsPath = path.join(process.cwd(), "appointments.json");
      let existingAppointments = [];
      if (fs.existsSync(appointmentsPath)) {
        const fileData = fs.readFileSync(appointmentsPath, "utf-8");
        existingAppointments = JSON.parse(fileData || "[]");
      }
      existingAppointments.unshift(appointmentRecord);
      fs.writeFileSync(
        appointmentsPath,
        JSON.stringify(existingAppointments, null, 2),
        "utf-8"
      );
    } catch (fsErr) {
      console.error("Error persisting appointment to file:", fsErr);
    }

    // 2. Email Dispatch via Nodemailer (requires SMTP env vars)
    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS?.trim();
    const ownerEmailRaw = process.env.OWNER_EMAIL?.trim() || AGENCY_CONFIG.email;
    const ownerRecipients = ownerEmailRaw
      .split(/[,;]+/)
      .map((addr) => addr.trim())
      .filter(Boolean);
    const smtpPort = Number(process.env.SMTP_PORT) || 587;

    let ownerEmailSent = false;
    let clientEmailSent = false;
    let emailError: string | null = null;

    if (smtpUser && smtpPass) {
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST || "smtp.gmail.com",
          port: smtpPort,
          secure: smtpPort === 465,
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        const copy = getFormCopy(formType);
        const safeName = escapeHtml(name);
        const safePhone = escapeHtml(phone);
        const safeEmail = escapeHtml(email);
        const safeService = escapeHtml(service);
        const safePreferredTime = escapeHtml(preferredTime);
        const safeZip = escapeHtml(zipCode);
        const safePriority = escapeHtml(priority);
        const safeNotes = escapeHtml(notes).replace(/\n/g, "<br/>");
        const formattedPacificTime = new Date(timestamp).toLocaleString("en-US", {
          timeZone: "America/Los_Angeles",
          dateStyle: "medium",
          timeStyle: "short",
        });

        // Email 1: Notification to Agency Owner
        const ownerMailOptions = {
          from: `"${AGENCY_CONFIG.shortName} Inquiries" <${smtpUser}>`,
          to: ownerRecipients,
          replyTo: email,
          subject: `${copy.ownerSubjectPrefix}: ${name} (${sanitizeHeaderValue(service)})`,
          text: [
            copy.ownerHeading,
            `Reference ID: ${appointmentRecord.id}`,
            `Full Name: ${name}`,
            `Phone: ${phone}`,
            `Email: ${email}`,
            `Coverage Area: ${service}`,
            preferredTime ? `Preferred Time: ${preferredTime}` : null,
            zipCode ? `California ZIP: ${zipCode}` : null,
            priority ? `Client Priority: ${priority}` : null,
            notes ? `Notes / Message: ${notes}` : null,
            `Received: ${formattedPacificTime} PT`,
          ]
            .filter(Boolean)
            .join("\n"),
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
              <div style="background-color: #0c1f38; color: #ffffff; padding: 22px; text-align: center;">
                <h2 style="margin: 0; font-size: 20px;">${copy.ownerHeading}</h2>
                <p style="margin: 5px 0 0; color: #14b8a6; font-size: 13px;">${AGENCY_CONFIG.name} (${AGENCY_CONFIG.licenseNumber})</p>
              </div>
              <div style="padding: 24px; color: #334155;">
                <p style="font-size: 15px; margin-top: 0;">${copy.ownerIntro}</p>
                <table style="width: 100%; border-collapse: collapse; margin: 20px 0; font-size: 14px;">
                  <tr style="background-color: #f8fafc;">
                    <td style="padding: 10px; font-weight: bold; width: 35%; border-bottom: 1px solid #e2e8f0;">Reference ID:</td>
                    <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; font-family: monospace;">${appointmentRecord.id}</td>
                  </tr>
                  <tr>
                    <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Full Name:</td>
                    <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;"><strong>${safeName}</strong></td>
                  </tr>
                  <tr style="background-color: #f8fafc;">
                    <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Phone Number:</td>
                    <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;"><a href="tel:${safePhone}" style="color: #0d9488; text-decoration: none; font-weight: bold;">${safePhone}</a></td>
                  </tr>
                  <tr>
                    <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Email Address:</td>
                    <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;"><a href="mailto:${safeEmail}" style="color: #0d9488; text-decoration: none;">${safeEmail}</a></td>
                  </tr>
                  <tr style="background-color: #f8fafc;">
                    <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Coverage Area:</td>
                    <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;"><strong>${safeService}</strong></td>
                  </tr>
                  ${
                    safePreferredTime
                      ? `<tr>
                          <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Preferred Time:</td>
                          <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${safePreferredTime}</td>
                        </tr>`
                      : ""
                  }
                  ${
                    safeZip
                      ? `<tr style="background-color: #f8fafc;">
                          <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">California ZIP:</td>
                          <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${safeZip}</td>
                        </tr>`
                      : ""
                  }
                  ${
                    safePriority
                      ? `<tr>
                          <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Client Priority:</td>
                          <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${safePriority}</td>
                        </tr>`
                      : ""
                  }
                  ${
                    safeNotes
                      ? `<tr style="background-color: #f8fafc;">
                          <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Notes / Message:</td>
                          <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${safeNotes}</td>
                        </tr>`
                      : ""
                  }
                </table>
                <div style="text-align: center; margin-top: 25px;">
                  <a href="tel:${safePhone}" style="background-color: #0d9488; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 8px; font-weight: bold; display: inline-block;">
                    Call Client Now (${safePhone})
                  </a>
                </div>
              </div>
              <div style="background-color: #f1f5f9; padding: 14px; text-align: center; font-size: 11px; color: #64748b;">
                Received on ${formattedPacificTime} PT
              </div>
            </div>
          `,
        };

        // Email 2: Confirmation to Client / Submitter
        const clientMailOptions = {
          from: `"${AGENCY_CONFIG.name}" <${smtpUser}>`,
          to: email,
          replyTo: AGENCY_CONFIG.email,
          subject: copy.clientSubject,
          text: [
            `Thank you, ${name}!`,
            ``,
            `We have received your submission at ${AGENCY_CONFIG.name} (${AGENCY_CONFIG.licenseNumber}).`,
            ``,
            `Confirmation ID: ${appointmentRecord.id}`,
            `Coverage Area: ${service}`,
            `Contact Phone: ${phone}`,
            preferredTime ? `Preferred Time Window: ${preferredTime}` : null,
            zipCode ? `ZIP Code: ${zipCode}` : null,
            priority ? `Primary Priority: ${priority}` : null,
            notes ? `Your Notes: ${notes}` : null,
            ``,
            `A licensed California health insurance specialist will follow up with you shortly to review plan options, doctor networks, and potential subsidy savings at $0 advisory cost.`,
            ``,
            `Need immediate assistance?`,
            `Phone: ${AGENCY_CONFIG.phone}`,
            `Email: ${AGENCY_CONFIG.email}`,
            `Hours: ${AGENCY_CONFIG.officeHours}`,
          ]
            .filter((line) => line !== null)
            .join("\n"),
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
              <div style="background-color: #0c1f38; color: #ffffff; padding: 24px; text-align: center;">
                <h1 style="margin: 0; font-size: 22px;">${AGENCY_CONFIG.shortName}</h1>
                <p style="margin: 4px 0 0; color: #14b8a6; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Insurance Solutions • California License ${AGENCY_CONFIG.licenseNumber}</p>
              </div>
              <div style="padding: 28px; color: #334155; line-height: 1.6;">
                <h2 style="color: #0f172a; font-size: 18px; margin-top: 0;">Thank You, ${safeName}!</h2>
                <p>${copy.clientLead}</p>
                <div style="background-color: #f8fafc; border-left: 4px solid #0d9488; padding: 16px; margin: 20px 0; border-radius: 0 8px 8px 0;">
                  <p style="margin: 0 0 8px; font-weight: bold; color: #0f172a;">${copy.summaryTitle}</p>
                  <p style="margin: 4px 0;"><strong>Confirmation ID:</strong> <span style="font-family: monospace;">${appointmentRecord.id}</span></p>
                  <p style="margin: 4px 0;"><strong>Coverage Area:</strong> ${safeService}</p>
                  <p style="margin: 4px 0;"><strong>Contact Phone:</strong> ${safePhone}</p>
                  ${safePreferredTime ? `<p style="margin: 4px 0;"><strong>Preferred Time Window:</strong> ${safePreferredTime}</p>` : ""}
                  ${safeZip ? `<p style="margin: 4px 0;"><strong>ZIP Code:</strong> ${safeZip}</p>` : ""}
                  ${safePriority ? `<p style="margin: 4px 0;"><strong>Primary Priority:</strong> ${safePriority}</p>` : ""}
                  ${safeNotes ? `<p style="margin: 4px 0;"><strong>Your Notes:</strong> ${safeNotes}</p>` : ""}
                </div>
                <p>A licensed California health insurance specialist will contact you shortly to review tailored plan options, doctor networks, and subsidy savings.</p>
                <div style="background-color: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; padding: 14px; margin: 20px 0; font-size: 13px; color: #166534;">
                  <strong>✓ 100% Free Consultation Guarantee:</strong> Health insurance rates in California are strictly regulated by the State. You pay the exact same premium whether you enroll through us or direct, with $0 in advisory fees.
                </div>
                <p style="margin-bottom: 0;">Need immediate assistance? Speak directly with an agent:</p>
                <p style="margin-top: 6px;">
                  📞 <strong>Direct Line:</strong> <a href="tel:${AGENCY_CONFIG.rawPhone}" style="color: #0d9488; font-weight: bold;">${AGENCY_CONFIG.phone}</a><br/>
                  ✉️ <strong>Email:</strong> <a href="mailto:${AGENCY_CONFIG.email}" style="color: #0d9488;">${AGENCY_CONFIG.email}</a><br/>
                  🕒 <strong>Hours:</strong> ${AGENCY_CONFIG.officeHours}
                </p>
              </div>
              <div style="background-color: #f1f5f9; padding: 16px; text-align: center; font-size: 11px; color: #64748b;">
                © ${new Date().getFullYear()} ${AGENCY_CONFIG.name}. All rights reserved.<br/>
                Serving ${AGENCY_CONFIG.serviceArea} • ${AGENCY_CONFIG.licenseNumber}
              </div>
            </div>
          `,
        };

        const [ownerResult, clientResult] = await Promise.allSettled([
          transporter.sendMail(ownerMailOptions),
          transporter.sendMail(clientMailOptions),
        ]);

        ownerEmailSent = ownerResult.status === "fulfilled";
        clientEmailSent = clientResult.status === "fulfilled";

        if (ownerResult.status === "rejected") {
          console.error("Owner email dispatch error:", ownerResult.reason);
        }
        if (clientResult.status === "rejected") {
          console.error("Client confirmation email dispatch error:", clientResult.reason);
        }
        if (!ownerEmailSent || !clientEmailSent) {
          emailError = "One or more emails failed to dispatch.";
        }
      } catch (err: unknown) {
        console.error("Nodemailer dispatch error:", err);
        emailError = err instanceof Error ? err.message : "Failed to dispatch email";
      }
    }

    const emailSent = ownerEmailSent && clientEmailSent;

    return NextResponse.json({
      success: true,
      appointmentId: appointmentRecord.id,
      emailSent,
      ownerEmailSent,
      clientEmailSent,
      emailError,
      message: clientEmailSent
        ? "Confirmation email sent successfully."
        : "Submission recorded. (Email dispatch pending SMTP configuration).",
    });
  } catch (error: unknown) {
    console.error("API Appointment Error:", error);
    return NextResponse.json(
      {
        error: "Internal server error",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
