import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import nodemailer from "nodemailer";

interface AppointmentPayload {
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

export async function POST(request: Request) {
  try {
    const body: AppointmentPayload = await request.json();
    const name = (body.name || body.fullName || "").trim();
    const phone = (body.phone || "").trim();
    const email = (body.email || "").trim();
    const service = body.service || body.coverageType || "General Consultation";
    const preferredTime = body.preferredTime || "Standard Business Hours";
    const zipCode = body.zipCode || "";
    const priority = body.priority || "";
    const notes = body.notes || body.message || "";

    if (!name || !phone || !email) {
      return NextResponse.json(
        { error: "Name, phone number, and email address are required." },
        { status: 400 }
      );
    }

    const timestamp = new Date().toISOString();
    const appointmentRecord = {
      id: `APT-${Date.now()}`,
      timestamp,
      name,
      phone,
      email,
      service,
      preferredTime,
      zipCode,
      priority,
      notes,
    };

    // 1. ALWAYS persist to local file so leads are never lost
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
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const ownerEmail = process.env.OWNER_EMAIL || "contact@ultraproone.com";

    let emailSent = false;
    let emailError: string | null = null;

    if (smtpUser && smtpPass) {
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST || "smtp.gmail.com",
          port: Number(process.env.SMTP_PORT) || 587,
          secure: false, // true for 465, false for 587
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        // Email 1: Notification to Agency Owner ("myself")
        const ownerMailOptions = {
          from: `"Ultra Pro One Inquiries" <${smtpUser}>`,
          to: ownerEmail,
          replyTo: email,
          subject: `🔔 New Consultation Request: ${name} (${service})`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
              <div style="background-color: #0c1f38; color: #ffffff; padding: 22px; text-align: center;">
                <h2 style="margin: 0; font-size: 20px;">New Consultation Request Received</h2>
                <p style="margin: 5px 0 0; color: #14b8a6; font-size: 13px;">Ultra Pro One Insurance Solutions (CDI #6020496)</p>
              </div>
              <div style="padding: 24px; color: #334155;">
                <p style="font-size: 15px; margin-top: 0;">A client has submitted an appointment request via the website:</p>
                <table style="width: 100%; border-collapse: collapse; margin: 20px 0; font-size: 14px;">
                  <tr style="background-color: #f8fafc;">
                    <td style="padding: 10px; font-weight: bold; width: 35%; border-bottom: 1px solid #e2e8f0;">Full Name:</td>
                    <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;"><strong>${name}</strong></td>
                  </tr>
                  <tr>
                    <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Phone Number:</td>
                    <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;"><a href="tel:${phone}" style="color: #0d9488; text-decoration: none; font-weight: bold;">${phone}</a></td>
                  </tr>
                  <tr style="background-color: #f8fafc;">
                    <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Email Address:</td>
                    <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;"><a href="mailto:${email}" style="color: #0d9488; text-decoration: none;">${email}</a></td>
                  </tr>
                  <tr>
                    <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Coverage Area:</td>
                    <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;"><strong>${service}</strong></td>
                  </tr>
                  <tr style="background-color: #f8fafc;">
                    <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Preferred Time:</td>
                    <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${preferredTime}</td>
                  </tr>
                  ${
                    zipCode
                      ? `<tr>
                          <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">California ZIP:</td>
                          <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${zipCode}</td>
                        </tr>`
                      : ""
                  }
                  ${
                    priority
                      ? `<tr style="background-color: #f8fafc;">
                          <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Client Priority:</td>
                          <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${priority}</td>
                        </tr>`
                      : ""
                  }
                  ${
                    notes
                      ? `<tr>
                          <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Notes / Message:</td>
                          <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">${notes}</td>
                        </tr>`
                      : ""
                  }
                </table>
                <div style="text-align: center; margin-top: 25px;">
                  <a href="tel:${phone}" style="background-color: #0d9488; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 8px; font-weight: bold; display: inline-block;">
                    Call Client Now (${phone})
                  </a>
                </div>
              </div>
              <div style="background-color: #f1f5f9; padding: 14px; text-align: center; font-size: 11px; color: #64748b;">
                Received on ${new Date().toLocaleString("en-US", { timeZone: "America/Los_Angeles" })} PST
              </div>
            </div>
          `,
        };

        // Email 2: Confirmation to Client / Requester ("the sender")
        const clientMailOptions = {
          from: `"Ultra Pro One Insurance Solutions" <${smtpUser}>`,
          to: email,
          replyTo: "contact@ultraproone.com",
          subject: `Appointment Request Confirmed - Ultra Pro One Insurance Solutions`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
              <div style="background-color: #0c1f38; color: #ffffff; padding: 24px; text-align: center;">
                <h1 style="margin: 0; font-size: 22px;">Ultra Pro One</h1>
                <p style="margin: 4px 0 0; color: #14b8a6; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Insurance Solutions • California License CDI #6020496</p>
              </div>
              <div style="padding: 28px; color: #334155; line-height: 1.6;">
                <h2 style="color: #0f172a; font-size: 18px; margin-top: 0;">Thank You, ${name}!</h2>
                <p>We have received your request for a <strong>100% free California health insurance consultation</strong>.</p>
                <div style="background-color: #f8fafc; border-left: 4px solid #0d9488; padding: 16px; margin: 20px 0; border-radius: 0 8px 8px 0;">
                  <p style="margin: 0 0 8px; font-weight: bold; color: #0f172a;">Your Consultation Summary:</p>
                  <p style="margin: 4px 0;"><strong>Coverage Area:</strong> ${service}</p>
                  <p style="margin: 4px 0;"><strong>Contact Phone:</strong> ${phone}</p>
                  <p style="margin: 4px 0;"><strong>Preferred Time Window:</strong> ${preferredTime}</p>
                  ${zipCode ? `<p style="margin: 4px 0;"><strong>ZIP Code:</strong> ${zipCode}</p>` : ""}
                </div>
                <p>A licensed California health insurance specialist will contact you during your preferred time window to review tailored plan options, doctor networks, and subsidy savings.</p>
                <div style="background-color: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; padding: 14px; margin: 20px 0; font-size: 13px; color: #166534;">
                  <strong>✓ 100% Free Consultation Guarantee:</strong> Health insurance rates in California are strictly regulated by the State. You pay the exact same premium whether you enroll through us or direct, with $0 in advisory fees.
                </div>
                <p style="margin-bottom: 0;">Need immediate assistance? Speak directly with an agent:</p>
                <p style="margin-top: 6px;">
                  📞 <strong>Direct Line:</strong> <a href="tel:+16575771699" style="color: #0d9488; font-weight: bold;">(657) 577-1699</a><br/>
                  ✉️ <strong>Email:</strong> <a href="mailto:contact@ultraproone.com" style="color: #0d9488;">contact@ultraproone.com</a>
                </p>
              </div>
              <div style="background-color: #f1f5f9; padding: 16px; text-align: center; font-size: 11px; color: #64748b;">
                © 2026 Ultra Pro One Insurance Solutions. All rights reserved.<br/>
                Serving all 58 California Counties • CDI License #6020496
              </div>
            </div>
          `,
        };

        // Send both emails simultaneously
        await Promise.all([
          transporter.sendMail(ownerMailOptions),
          transporter.sendMail(clientMailOptions),
        ]);

        emailSent = true;
      } catch (err: any) {
        console.error("Nodemailer dispatch error:", err);
        emailError = err.message || "Failed to dispatch email";
      }
    }

    return NextResponse.json({
      success: true,
      appointmentId: appointmentRecord.id,
      emailSent,
      emailError,
      message: emailSent
        ? "Confirmation emails sent successfully to both the client and agency."
        : "Appointment recorded. (Email dispatch pending SMTP credentials configuration).",
    });
  } catch (error: any) {
    console.error("API Appointment Error:", error);
    return NextResponse.json(
      { error: "Internal server error", details: error.message },
      { status: 500 }
    );
  }
}
