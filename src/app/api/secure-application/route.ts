import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";
import nodemailer from "nodemailer";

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
]);

const VALID_FORM_TYPES = new Set(["medicare", "ifp", "group-health"]);
const REF_PATTERN = /^UPO-(MED|IFP|GRP)-\d{8}-[A-F0-9]{8}$/;
const KID_PATTERN = /^[A-F0-9]{16}$/;
const BASE64_PATTERN = /^[A-Za-z0-9+/]+={0,2}$/;
const MAX_BODY_BYTES = 131072; // 128 KB

const FORM_TITLES: Record<string, string> = {
  medicare: "Medicare Application Form",
  ifp: "IFP Application Form (Covered California)",
  "group-health": "Group Health Insurance Form",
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
} {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { valid: false, error: "Invalid request payload." };
  }

  const record = body as Record<string, unknown>;
  const keys = Object.keys(record);

  // Strict allowlist: reject ANY unexpected or plaintext fields immediately
  for (const key of keys) {
    if (!ALLOWED_KEYS.has(key)) {
      return {
        valid: false,
        error: "Plaintext or unrecognized fields are strictly prohibited. Payload must be end-to-end encrypted.",
      };
    }
  }

  if (record.v !== 1 || record.alg !== "RSA-OAEP-SHA256+AES-256-GCM") {
    return { valid: false, error: "Unsupported encryption envelope version or algorithm." };
  }

  if (typeof record.kid !== "string" || !KID_PATTERN.test(record.kid)) {
    return { valid: false, error: "Invalid encryption key fingerprint." };
  }

  if (typeof record.ref !== "string" || !REF_PATTERN.test(record.ref)) {
    return { valid: false, error: "Invalid application reference ID." };
  }

  if (typeof record.formType !== "string" || !VALID_FORM_TYPES.has(record.formType)) {
    return { valid: false, error: "Invalid application form type." };
  }

  if (typeof record.submittedAt !== "string" || Number.isNaN(Date.parse(record.submittedAt))) {
    return { valid: false, error: "Invalid submission timestamp." };
  }

  if (
    typeof record.ek !== "string" ||
    typeof record.iv !== "string" ||
    typeof record.ct !== "string" ||
    !BASE64_PATTERN.test(record.ek) ||
    !BASE64_PATTERN.test(record.iv) ||
    !BASE64_PATTERN.test(record.ct)
  ) {
    return { valid: false, error: "Malformed encrypted payload blocks." };
  }

  const ekBuf = Buffer.from(record.ek, "base64");
  const ivBuf = Buffer.from(record.iv, "base64");
  const ctBuf = Buffer.from(record.ct, "base64");

  // RSA-4096 ciphertext is 512 bytes (allow 256-1024 for future key sizes >= 2048-bit)
  if (ekBuf.length < 256 || ekBuf.length > 1024) {
    return { valid: false, error: "Invalid wrapped key length." };
  }
  if (ivBuf.length !== 12) {
    return { valid: false, error: "Invalid AES-GCM IV length." };
  }
  if (ctBuf.length <= 16) {
    return { valid: false, error: "Ciphertext block is empty or truncated." };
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
    const envelopeJson = JSON.stringify(envelope, null, 2);
    const formTitle = FORM_TITLES[envelope.formType] || envelope.formType;

    let savedLocally = false;
    let webhookSent = false;
    let emailSent = false;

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

    // 3. Optional SMTP email delivery carrying ONLY the RSA-4096 + AES-256-GCM ciphertext attachment
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const ownerEmail = process.env.OWNER_EMAIL || "contact@ultraproone.com";

    if (smtpUser && smtpPass) {
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST || "smtp.gmail.com",
          port: Number(process.env.SMTP_PORT) || 587,
          secure: Number(process.env.SMTP_PORT) === 465,
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        await transporter.sendMail({
          from: `"Ultra Pro One Secure Portal" <${smtpUser}>`,
          to: ownerEmail,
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
        emailSent = true;
      } catch {
        console.error(`[secure-application] SMTP delivery failed for ${envelope.ref}`);
      }
    }

    return noStoreJson({
      success: true,
      referenceId: envelope.ref,
      keyFingerprint: envelope.kid,
      submittedAt: envelope.submittedAt,
      deliveredRemotely: webhookSent || emailSent,
      savedLocally,
    });
  } catch {
    return noStoreJson({ error: "Unable to process encrypted submission." }, 500);
  }
}
