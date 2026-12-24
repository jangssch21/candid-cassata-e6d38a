/**
 * Client-side End-to-End Hybrid Encryption (RSA-OAEP-4096 + AES-256-GCM)
 * using the native browser Web Crypto API (zero third-party crypto dependencies).
 *
 * Security model:
 * 1. Every submission generates a fresh random 256-bit AES-GCM key and 96-bit IV.
 * 2. The full JSON payload (including SSN, MBI, EIN, DOB, PHI) is encrypted with
 *    AES-256-GCM inside the applicant's browser before any network request is made.
 * 3. The ephemeral AES key is encrypted (wrapped) with the agency's RSA-4096 public
 *    key (RSA-OAEP with SHA-256).
 * 4. Only the agency holding the offline RSA private key can decrypt the submission.
 */

export type ApplicationFormType = "medicare" | "ifp" | "group-health";

export interface EncryptedApplicationEnvelope {
  v: 1;
  alg: "RSA-OAEP-SHA256+AES-256-GCM";
  kid: string;
  ref: string;
  formType: ApplicationFormType;
  submittedAt: string;
  ek: string; // Base64 RSA-OAEP encrypted 32-byte AES key
  iv: string; // Base64 12-byte GCM IV
  ct: string; // Base64 AES-256-GCM ciphertext + 16-byte auth tag
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const slice = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...slice);
  }
  return btoa(binary);
}

function base64ToBytes(base64: string): Uint8Array {
  const cleaned = base64.replace(/\s+/g, "");
  const binary = atob(cleaned);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/**
 * Normalizes a PEM or Base64-encoded PEM public key from NEXT_PUBLIC_APPLICATION_PUBLIC_KEY
 * into raw SPKI DER bytes suitable for crypto.subtle.importKey("spki", ...).
 */
export function parsePublicKeySpki(rawKey: string): Uint8Array {
  const trimmed = rawKey.trim();
  if (!trimmed) {
    throw new Error("Encryption public key is not configured.");
  }

  let pemText = trimmed;
  // Support escaped newlines from .env files ("-----BEGIN PUBLIC KEY-----\n...")
  if (pemText.includes("\\n")) {
    pemText = pemText.replace(/\\n/g, "\n");
  }

  // Support base64-encoded PEM string (common in Netlify/Vercel env vars)
  if (!pemText.includes("BEGIN PUBLIC KEY")) {
    try {
      const decoded = atob(pemText.replace(/\s+/g, ""));
      if (decoded.includes("BEGIN PUBLIC KEY")) {
        pemText = decoded;
      }
    } catch {
      // May already be raw Base64 SPKI DER body
    }
  }

  const base64Body = pemText
    .replace(/-----BEGIN PUBLIC KEY-----/g, "")
    .replace(/-----END PUBLIC KEY-----/g, "")
    .replace(/\s+/g, "");

  if (!base64Body) {
    throw new Error("Invalid RSA public key format.");
  }

  return base64ToBytes(base64Body);
}

export function getConfiguredPublicKey(): string {
  return (process.env.NEXT_PUBLIC_APPLICATION_PUBLIC_KEY || "").trim();
}

export function isWebCryptoAvailable(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.crypto !== "undefined" &&
    typeof window.crypto.subtle !== "undefined" &&
    typeof window.crypto.getRandomValues === "function"
  );
}

export function isSecureContextAvailable(): boolean {
  if (typeof window === "undefined") return false;
  return window.isSecureContext || window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
}

export async function getPublicKeyFingerprint(rawKey?: string): Promise<string> {
  const keyStr = rawKey ?? getConfiguredPublicKey();
  if (!keyStr) {
    throw new Error("Encryption public key is not configured.");
  }
  const spkiBytes = parsePublicKeySpki(keyStr);
  const digest = await window.crypto.subtle.digest("SHA-256", spkiBytes.buffer as ArrayBuffer);
  return bytesToHex(new Uint8Array(digest)).slice(0, 16).toUpperCase();
}

export async function verifyEncryptionReadiness(): Promise<{
  ready: boolean;
  keyFingerprint: string | null;
  reason?: string;
}> {
  if (!isSecureContextAvailable()) {
    return {
      ready: false,
      keyFingerprint: null,
      reason: "HTTPS secure context is required to encrypt confidential information.",
    };
  }
  if (!isWebCryptoAvailable()) {
    return {
      ready: false,
      keyFingerprint: null,
      reason: "Your browser does not support Web Crypto encryption. Please use a modern browser.",
    };
  }
  const rawKey = getConfiguredPublicKey();
  if (!rawKey) {
    return {
      ready: false,
      keyFingerprint: null,
      reason: "Agency encryption key is not configured on this deployment.",
    };
  }
  try {
    const spkiBytes = parsePublicKeySpki(rawKey);
    await window.crypto.subtle.importKey(
      "spki",
      spkiBytes.buffer as ArrayBuffer,
      { name: "RSA-OAEP", hash: "SHA-256" },
      false,
      ["encrypt"]
    );
    const keyFingerprint = await getPublicKeyFingerprint(rawKey);
    return { ready: true, keyFingerprint };
  } catch {
    return {
      ready: false,
      keyFingerprint: null,
      reason: "Agency encryption key is invalid or corrupted.",
    };
  }
}

export function generateApplicationReference(formType: ApplicationFormType): string {
  const prefixMap: Record<ApplicationFormType, string> = {
    medicare: "MED",
    ifp: "IFP",
    "group-health": "GRP",
  };
  const now = new Date();
  const datePart = `${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(2, "0")}${String(
    now.getUTCDate()
  ).padStart(2, "0")}`;
  const randomBytes = new Uint8Array(4);
  window.crypto.getRandomValues(randomBytes);
  const randHex = bytesToHex(randomBytes).toUpperCase();
  return `UPO-${prefixMap[formType]}-${datePart}-${randHex}`;
}

/**
 * Encrypts a confidential application payload completely inside the browser.
 * Fails closed if Web Crypto or the agency RSA public key is unavailable.
 */
export async function encryptApplicationPayload(
  formType: ApplicationFormType,
  payload: Record<string, unknown>,
  overridePublicKey?: string
): Promise<EncryptedApplicationEnvelope> {
  if (!isSecureContextAvailable() || !isWebCryptoAvailable()) {
    throw new Error("Secure browser encryption (HTTPS + Web Crypto) is unavailable.");
  }

  const rawKey = (overridePublicKey ?? getConfiguredPublicKey()).trim();
  if (!rawKey) {
    throw new Error("Agency public encryption key is not configured. Submission blocked for your security.");
  }

  const spkiBytes = parsePublicKeySpki(rawKey);
  const rsaPublicKey = await window.crypto.subtle.importKey(
    "spki",
    spkiBytes.buffer as ArrayBuffer,
    { name: "RSA-OAEP", hash: "SHA-256" },
    false,
    ["encrypt"]
  );

  const kid = await getPublicKeyFingerprint(rawKey);
  const ref = generateApplicationReference(formType);
  const submittedAt = new Date().toISOString();

  // 1. Generate ephemeral 256-bit AES-GCM key
  const aesKey = await window.crypto.subtle.generateKey(
    { name: "AES-GCM", length: 256 },
    true,
    ["encrypt"]
  );

  // 2. Generate 96-bit random IV
  const iv = new Uint8Array(12);
  window.crypto.getRandomValues(iv);

  // 3. Serialize complete confidential record with binding metadata
  const innerDocument = {
    schemaVersion: 1,
    referenceId: ref,
    formType,
    submittedAt,
    payload,
  };
  const plaintextBytes = new TextEncoder().encode(JSON.stringify(innerDocument));

  // 4. Encrypt payload with AES-256-GCM (includes 128-bit auth tag)
  const additionalData = new TextEncoder().encode(`UPO-ENC-V1:${ref}:${formType}:${kid}`);
  const ciphertextBuffer = await window.crypto.subtle.encrypt(
    {
      name: "AES-GCM",
      iv,
      additionalData,
      tagLength: 128,
    },
    aesKey,
    plaintextBytes
  );

  // 5. Export raw AES key & encrypt it with agency RSA-4096 public key
  const rawAesKeyBuffer = await window.crypto.subtle.exportKey("raw", aesKey);
  const encryptedKeyBuffer = await window.crypto.subtle.encrypt(
    { name: "RSA-OAEP" },
    rsaPublicKey,
    rawAesKeyBuffer
  );

  // Zero out temporary plaintext bytes in memory
  plaintextBytes.fill(0);

  return {
    v: 1,
    alg: "RSA-OAEP-SHA256+AES-256-GCM",
    kid,
    ref,
    formType,
    submittedAt,
    ek: bytesToBase64(new Uint8Array(encryptedKeyBuffer)),
    iv: bytesToBase64(iv),
    ct: bytesToBase64(new Uint8Array(ciphertextBuffer)),
  };
}
