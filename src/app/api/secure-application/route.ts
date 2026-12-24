import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";
import nodemailer from "nodemailer";
import { AGENCY_CONFIG } from "@/lib/data";

const ALLOWED_KEYS = new Set([
  "v",
  "alg",
  "kid",
  "ref",
  "formType",
  "submittedAt",
  "ek",
  "iv",
  "ct",
  // Transient delivery-only receipt metadata (never persisted, never logged, zero PHI)
  "confirmationEmail",
  "confirmationLang",
]);

const VALID_FORM_TYPES = new Set(["medicare", "ifp", "group-health"]);
const VALID_LANGS = new Set(["en", "ko"]);
const REF_PATTERN = /^UPO-(MED|IFP|GRP)-\d{8}-[A-F0-9]{8}$/;
const KID_PATTERN = /^[A-F0-9]{16}$/;
const BASE64_PATTERN = /^[A-Za-z0-9+/]+={0,2}$/;
const EMAIL_PATTERN = /^[^\s@<>()[\]\\,;:\s@"]+@[^\s@<>()[\]\\,;:\s@"]+\.[^\s@<>()[\]\\,;:\s@"]{2,}$/;
const MAX_BODY_BYTES = 131072; // 128 KB

const FORM_TITLES: Record<string, { en: string; ko: string }> = {
  medicare: {
    en: "Medicare Application Form",
    ko: "메디케어 신청서 (Medicare Application Form)",
  },
  ifp: {
    en: "IFP Application Form (Covered California)",
    ko: "개인/가족 건강보험 신청서 (IFP / Covered California)",
  },
  "group-health": {
    en: "Group Health Insurance Form",
    ko: "그룹 건강보험 신청서 (Group Health Insurance Form)",
  },
};

function noStoreJson(data: unknown, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store, no-cache, must-revalidate, private",
      Pragma: "no-cache",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

function validateEnvelope(body: unknown): {
  valid: boolean;
  error?: string;
  envelope?: {
    v: 1;
    alg: "RSA-OAEP-SHA256+AES-256-GCM";
    kid: string;
    ref: string;
    formType: "medicare" | "ifp" | "group-health";
    submittedAt: string;
    ek: string;
    iv: string;
    ct: string;
  };
  confirmationEmail?: string;
  confirmationLang: "en" | "ko";
} {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { valid: false, error: "Invalid request payload.", confirmationLang: "en" };
  }

  const record = body as Record<string, unknown>;
  const keys = Object.keys(record);

  // Strict allowlist: reject ANY unexpected or plaintext confidential fields immediately
  for (const key of keys) {
    if (!ALLOWED_KEYS.has(key)) {
      return {
        valid: false,
        error: "Plaintext or unrecognized fields are strictly prohibited. Payload must be end-to-end encrypted.",
        confirmationLang: "en",
      };
    }
  }

  if (record.v !== 1 || record.alg !== "RSA-OAEP-SHA256+AES-256-GCM") {
    return { valid: false, error: "Unsupported encryption envelope version or algorithm.", confirmationLang: "en" };
  }

  if (typeof record.kid !== "string" || !KID_PATTERN.test(record.kid)) {
    return { valid: false, error: "Invalid encryption key fingerprint.", confirmationLang: "en" };
  }

  if (typeof record.ref !== "string" || !REF_PATTERN.test(record.ref)) {
    return { valid: false, error: "Invalid application reference ID.", confirmationLang: "en" };
  }

  if (typeof record.formType !== "string" || !VALID_FORM_TYPES.has(record.formType)) {
    return { valid: false, error: "Invalid application form type.", confirmationLang: "en" };
  }

  if (typeof record.submittedAt !== "string" || Number.isNaN(Date.parse(record.submittedAt))) {
    return { valid: false, error: "Invalid submission timestamp.", confirmationLang: "en" };
  }

  let confirmationEmail: string | undefined;
  if (record.confirmationEmail !== undefined && record.confirmationEmail !== "") {
    if (typeof record.confirmationEmail !== "string") {
      return { valid: false, error: "Invalid confirmation email address.", confirmationLang: "en" };
    }
    const cleanedEmail = record.confirmationEmail.trim();
    if (
      cleanedEmail.length > 254 ||
      /[\r\n]/.test(cleanedEmail) ||
      !EMAIL_PATTERN.test(cleanedEmail)
    ) {
      return { valid: false, error: "Invalid confirmation email address.", confirmationLang: "en" };
    }
    confirmationEmail = cleanedEmail;
  }

  let confirmationLang: "en" | "ko" = "en";
  if (record.confirmationLang !== undefined) {
    if (typeof record.confirmationLang !== "string" || !VALID_LANGS.has(record.confirmationLang)) {
      return { valid: false, error: "Invalid confirmation language.", confirmationLang: "en" };
    }
    confirmationLang = record.confirmationLang as "en" | "ko";
  }

  if (
    typeof record.ek !== "string" ||
    typeof record.iv !== "string" ||
    typeof record.ct !== "string" ||
    !BASE64_PATTERN.test(record.ek) ||
    !BASE64_PATTERN.test(record.iv) ||
    !BASE64_PATTERN.test(record.ct)
  ) {
    return { valid: false, error: "Malformed encrypted payload blocks.", confirmationLang: "en" };
  }

  const ekBuf = Buffer.from(record.ek, "base64");
  const ivBuf = Buffer.from(record.iv, "base64");
  const ctBuf = Buffer.from(record.ct, "base64");

  // RSA-4096 ciphertext is 512 bytes (allow 256-1024 for future key sizes >= 2048-bit)
  if (ekBuf.length < 256 || ekBuf.length > 1024) {
    return { valid: false, error: "Invalid wrapped key length.", confirmationLang: "en" };
  }
  if (ivBuf.length !== 12) {
    return { valid: false, error: "Invalid AES-GCM IV length.", confirmationLang: "en" };
  }
  if (ctBuf.length <= 16) {
    return { valid: false, error: "Ciphertext block is empty or truncated.", confirmationLang: "en" };
  }

  return {
    valid: true,
    envelope: {
      v: 1,
      alg: "RSA-OAEP-SHA256+AES-256-GCM",
      kid: record.kid,
      ref: record.ref,
      formType: record.formType as "medicare" | "ifp" | "group-health",
      submittedAt: record.submittedAt,
      ek: record.ek,
      iv: record.iv,
      ct: record.ct,
    },
    confirmationEmail,
    confirmationLang,
  };
}

function buildApplicantConfirmationMail(params: {
  to: string;
  from: string;
  ref: string;
  formType: "medicare" | "ifp" | "group-health";
  submittedAt: string;
  lang: "en" | "ko";
}) {
  const { to, from, ref, formType, submittedAt, lang } = params;
  const formTitles = FORM_TITLES[formType] || { en: formType, ko: formType };
  const formTitle = lang === "ko" ? formTitles.ko : formTitles.en;
  const formattedTime = new Date(submittedAt).toLocaleString(
    lang === "ko" ? "ko-KR" : "en-US",
    { timeZone: "America/Los_Angeles", dateStyle: "medium", timeStyle: "short" }
  );

  if (lang === "ko") {
    return {
      from,
      to,
      replyTo: AGENCY_CONFIG.email,
      subject: `[접수 확인] ${formTitle} — 접수번호 ${ref}`,
      text: [
        `${AGENCY_CONFIG.name} (${AGENCY_CONFIG.licenseNumber})`,
        ``,
        `암호화된 건강보험 신청서가 안전하게 접수되었습니다.`,
        ``,
        `접수 확인 번호 (Reference ID): ${ref}`,
        `신청서 종류: ${formTitle}`,
        `제출 일시: ${formattedTime} (PT)`,
        ``,
        `보안 안내: 고객님의 개인정보(SSN, 생년월일, 의료/소득 정보 등) 보호를 위해 본 확인 이메일에는 어떠한 민감 정보도 포함되어 있지 않습니다.`,
        ``,
        `다음 절차: 캘리포니아 공인 보험 전문가가 영업일 기준 1일 이내에 암호화된 신청서를 안전하게 확인한 후 직접 연락드릴 예정입니다.`,
        ``,
        `문의 사항이 있으시면 접수 번호(${ref})와 함께 연락해 주세요:`,
        `전화: ${AGENCY_CONFIG.phone}`,
        `이메일: ${AGENCY_CONFIG.email}`,
        `운영 시간: ${AGENCY_CONFIG.officeHours}`,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
          <div style="background-color: #0c1f38; color: #ffffff; padding: 24px; text-align: center;">
            <h1 style="margin: 0; font-size: 22px;">${AGENCY_CONFIG.shortName}</h1>
            <p style="margin: 4px 0 0; color: #14b8a6; font-size: 12px; letter-spacing: 0.5px;">Insurance Solutions • California License ${AGENCY_CONFIG.licenseNumber}</p>
          </div>
          <div style="padding: 28px; color: #334155; line-height: 1.65;">
            <h2 style="color: #0f172a; font-size: 18px; margin-top: 0;">암호화된 신청서가 안전하게 접수되었습니다</h2>
            <p><strong>${AGENCY_CONFIG.name}</strong>을 통해 신청서를 제출해 주셔서 감사합니다. 제출하신 정보는 종단간 암호화(RSA-4096 + AES-256-GCM)되어 안전하게 전달되었습니다.</p>
            <div style="background-color: #f8fafc; border-left: 4px solid #0d9488; padding: 16px; margin: 20px 0; border-radius: 0 8px 8px 0;">
              <p style="margin: 0 0 8px; font-weight: bold; color: #0f172a;">접수 확인 영수증:</p>
              <p style="margin: 4px 0;"><strong>접수 확인 번호:</strong> <span style="font-family: monospace; font-weight: bold; color: #0f172a;">${ref}</span></p>
              <p style="margin: 4px 0;"><strong>신청서 종류:</strong> ${formTitle}</p>
              <p style="margin: 4px 0;"><strong>제출 일시:</strong> ${formattedTime} (PT)</p>
            </div>
            <div style="background-color: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; padding: 14px; margin: 20px 0; font-size: 13px; color: #166534;">
              <strong>🔒 개인정보 보호 안내:</strong> 보안을 위해 본 이메일에는 SSN, 생년월일, 의료/소득 정보 등 어떠한 기밀 정보도 포함되어 있지 않습니다.
            </div>
            <p>캘리포니아 공인 에이전트(${AGENCY_CONFIG.licenseNumber})가 영업일 기준 1일 이내에 신청서를 검토하고 직접 연락드리겠습니다.</p>
            <p style="margin-bottom: 0;">문의 사항이 있으시면 접수 번호(<strong>${ref}</strong>)를 말씀해 주세요:</p>
            <p style="margin-top: 6px;">
              📞 <strong>전화:</strong> <a href="tel:${AGENCY_CONFIG.rawPhone}" style="color: #0d9488; font-weight: bold;">${AGENCY_CONFIG.phone}</a><br/>
              ✉️ <strong>이메일:</strong> <a href="mailto:${AGENCY_CONFIG.email}" style="color: #0d9488;">${AGENCY_CONFIG.email}</a><br/>
              🕒 <strong>운영 시간:</strong> ${AGENCY_CONFIG.officeHours}
            </p>
          </div>
          <div style="background-color: #f1f5f9; padding: 16px; text-align: center; font-size: 11px; color: #64748b;">
            © ${new Date().getFullYear()} ${AGENCY_CONFIG.name}. All rights reserved.<br/>
            Serving ${AGENCY_CONFIG.serviceArea} • ${AGENCY_CONFIG.licenseNumber}
          </div>
        </div>
      `,
    };
  }

  return {
    from,
    to,
    replyTo: AGENCY_CONFIG.email,
    subject: `Application Received (${ref}) - ${AGENCY_CONFIG.name}`,
    text: [
      `${AGENCY_CONFIG.name} (${AGENCY_CONFIG.licenseNumber})`,
      ``,
      `Your encrypted health insurance application has been received securely.`,
      ``,
      `Confirmation Reference ID: ${ref}`,
      `Application Type: ${formTitle}`,
      `Submitted At: ${formattedTime} PT`,
      ``,
      `Privacy & Security Notice: To protect your confidentiality, no SSN, date of birth, or personal medical/financial details are included in this confirmation email.`,
      ``,
      `What Happens Next: A licensed California health insurance specialist will securely decrypt and review your application within 1 business day and follow up directly.`,
      ``,
      `Questions? Reference your ID (${ref}) when reaching out:`,
      `Phone: ${AGENCY_CONFIG.phone}`,
      `Email: ${AGENCY_CONFIG.email}`,
      `Hours: ${AGENCY_CONFIG.officeHours}`,
    ].join("\n"),
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
        <div style="background-color: #0c1f38; color: #ffffff; padding: 24px; text-align: center;">
          <h1 style="margin: 0; font-size: 22px;">${AGENCY_CONFIG.shortName}</h1>
          <p style="margin: 4px 0 0; color: #14b8a6; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Insurance Solutions • California License ${AGENCY_CONFIG.licenseNumber}</p>
        </div>
        <div style="padding: 28px; color: #334155; line-height: 1.65;">
          <h2 style="color: #0f172a; font-size: 18px; margin-top: 0;">Your Encrypted Application Has Been Received</h2>
          <p>Thank you for submitting your application to <strong>${AGENCY_CONFIG.name}</strong>. Your confidential information was encrypted end-to-end (RSA-4096 + AES-256-GCM) in your browser before transmission.</p>
          <div style="background-color: #f8fafc; border-left: 4px solid #0d9488; padding: 16px; margin: 20px 0; border-radius: 0 8px 8px 0;">
            <p style="margin: 0 0 8px; font-weight: bold; color: #0f172a;">Confirmation Receipt:</p>
            <p style="margin: 4px 0;"><strong>Reference ID:</strong> <span style="font-family: monospace; font-weight: bold; color: #0f172a;">${ref}</span></p>
            <p style="margin: 4px 0;"><strong>Application Type:</strong> ${formTitle}</p>
            <p style="margin: 4px 0;"><strong>Submitted At:</strong> ${formattedTime} PT</p>
          </div>
          <div style="background-color: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; padding: 14px; margin: 20px 0; font-size: 13px; color: #166534;">
            <strong>🔒 Privacy Protection:</strong> For your security, no SSN, date of birth, or confidential medical/financial details are included in this email.
          </div>
          <p>A licensed California health insurance specialist (${AGENCY_CONFIG.licenseNumber}) will decrypt and review your application within <strong>1 business day</strong> and follow up directly.</p>
          <p style="margin-bottom: 0;">Need immediate assistance? Keep your Reference ID (<strong>${ref}</strong>) handy and contact us:</p>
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
}

export async function POST(request: Request) {
  try {
    const contentLength = Number(request.headers.get("content-length") || "0");
    if (contentLength > MAX_BODY_BYTES) {
      return noStoreJson({ error: "Encrypted payload exceeds maximum allowed size." }, 413);
    }

    const rawText = await request.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
      return noStoreJson({ error: "Encrypted payload exceeds maximum allowed size." }, 413);
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      return noStoreJson({ error: "Invalid JSON body." }, 400);
    }

    const validation = validateEnvelope(parsed);
    if (!validation.valid || !validation.envelope) {
      return noStoreJson({ error: validation.error || "Invalid encrypted envelope." }, 400);
    }

    const envelope = validation.envelope;
    const { confirmationEmail, confirmationLang } = validation;
    // Persist and attach ONLY the pure encrypted envelope (never confirmationEmail)
    const envelopeJson = JSON.stringify(envelope, null, 2);
    const formTitle = FORM_TITLES[envelope.formType]?.en || envelope.formType;

    let savedLocally = false;
    let webhookSent = false;
    let emailSent = false;
    let confirmationEmailSent = false;

    // 1. Save ONLY the encrypted ciphertext file locally (dev / self-hosted servers)
    try {
      const storageDir = path.join(process.cwd(), "encrypted-applications");
      fs.mkdirSync(storageDir, { recursive: true });
      const filePath = path.join(storageDir, `${envelope.ref}.upo-enc.json`);
      fs.writeFileSync(filePath, envelopeJson, { encoding: "utf8", mode: 0o600 });
      savedLocally = true;
    } catch {
      // Serverless hosts (e.g. Netlify Functions) may have a read-only filesystem; ignore safely
    }

    // 2. Optional encrypted webhook delivery (e.g. agency vault / HIPAA-eligible endpoint)
    const webhookUrl = process.env.APPLICATION_WEBHOOK_URL?.trim();
    if (webhookUrl && webhookUrl.startsWith("https://")) {
      try {
        const res = await fetch(webhookUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-UPO-Reference": envelope.ref,
            "X-UPO-Form-Type": envelope.formType,
          },
          body: envelopeJson,
        });
        webhookSent = res.ok;
      } catch {
        console.error(`[secure-application] Webhook delivery failed for ${envelope.ref}`);
      }
    }

    // 3. Optional SMTP email delivery:
    //    (a) Agency notification carrying ONLY the RSA-4096 + AES-256-GCM ciphertext attachment
    //    (b) Zero-PHI confirmation receipt to the applicant (if confirmationEmail provided)
    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS?.trim();
    const ownerEmailRaw = process.env.OWNER_EMAIL?.trim() || AGENCY_CONFIG.email;
    const ownerRecipients = ownerEmailRaw
      .split(/[,;]+/)
      .map((addr) => addr.trim())
      .filter(Boolean);
    const smtpPort = Number(process.env.SMTP_PORT) || 587;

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

        const ownerSendPromise = transporter.sendMail({
          from: `"${AGENCY_CONFIG.shortName} Secure Portal" <${smtpUser}>`,
          to: ownerRecipients,
          subject: `[ENCRYPTED] ${formTitle} — Ref ${envelope.ref}`,
          text: [
            `A new end-to-end encrypted health insurance application has been submitted.`,
            ``,
            `Reference ID:   ${envelope.ref}`,
            `Form Type:      ${formTitle}`,
            `Submitted At:   ${envelope.submittedAt}`,
            `Encryption:     ${envelope.alg}`,
            `Key ID (kid):   ${envelope.kid}`,
            ``,
            `Zero confidential data is included in plaintext in this email.`,
            `To decrypt locally, download the attached ${envelope.ref}.upo-enc.json file and run:`,
            `  npm run security:decrypt -- --file "${envelope.ref}.upo-enc.json"`,
          ].join("\n"),
          attachments: [
            {
              filename: `${envelope.ref}.upo-enc.json`,
              content: envelopeJson,
              contentType: "application/json",
            },
          ],
        });

        const applicantSendPromise = confirmationEmail
          ? transporter.sendMail(
              buildApplicantConfirmationMail({
                to: confirmationEmail,
                from: `"${AGENCY_CONFIG.name}" <${smtpUser}>`,
                ref: envelope.ref,
                formType: envelope.formType,
                submittedAt: envelope.submittedAt,
                lang: confirmationLang,
              })
            )
          : null;

        const [ownerResult, applicantResult] = await Promise.allSettled([
          ownerSendPromise,
          applicantSendPromise ?? Promise.resolve(null),
        ]);

        if (ownerResult.status === "fulfilled") {
          emailSent = true;
        } else {
          console.error(`[secure-application] Agency SMTP delivery failed for ${envelope.ref}`);
        }

        if (confirmationEmail) {
          if (applicantResult.status === "fulfilled") {
            confirmationEmailSent = true;
          } else {
            console.error(`[secure-application] Confirmation receipt email failed for ${envelope.ref}`);
          }
        }
      } catch {
        console.error(`[secure-application] SMTP transport error for ${envelope.ref}`);
      }
    }

    return noStoreJson({
      success: true,
      referenceId: envelope.ref,
      keyFingerprint: envelope.kid,
      submittedAt: envelope.submittedAt,
      deliveredRemotely: webhookSent || emailSent,
      confirmationEmailSent,
      savedLocally,
    });
  } catch {
    return noStoreJson({ error: "Unable to process encrypted submission." }, 500);
  }
}
