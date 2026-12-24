#!/usr/bin/env node
/**
 * Offline Decryption Utility for Ultra Pro One Encrypted Insurance Applications
 *
 * Decrypts UPO-ENC-V1 envelopes (RSA-OAEP-SHA256 + AES-256-GCM) locally using
 * the agency's private key. Makes ZERO network requests.
 *
 * Usage:
 *   npm run security:decrypt -- --file encrypted-applications/UPO-MED-....upo-enc.json
 *   node scripts/security/decrypt-application.mjs --file <path> [--key private-keys/application-private.pem] [--passphrase "..."] [--json]
 */

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

export function decryptEnvelope(envelope, privateKeyPem, passphrase) {
  if (!envelope || envelope.v !== 1 || envelope.alg !== "RSA-OAEP-SHA256+AES-256-GCM") {
    throw new Error("Unsupported or malformed encrypted envelope.");
  }
  if (!envelope.ek || !envelope.iv || !envelope.ct || !envelope.ref || !envelope.formType || !envelope.kid) {
    throw new Error("Encrypted envelope is missing required fields.");
  }

  const privateKey = crypto.createPrivateKey({
    key: privateKeyPem,
    format: "pem",
    ...(passphrase ? { passphrase } : {}),
  });

  // 1. Unwrap 256-bit AES key using RSA-OAEP SHA-256
  const encryptedKeyBuf = Buffer.from(envelope.ek, "base64");
  const aesKeyBuf = crypto.privateDecrypt(
    {
      key: privateKey,
      padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
      oaepHash: "sha256",
    },
    encryptedKeyBuf
  );

  if (aesKeyBuf.length !== 32) {
    throw new Error(`Unexpected decrypted AES key length: ${aesKeyBuf.length}`);
  }

  // 2. Decrypt AES-256-GCM ciphertext (last 16 bytes are GCM auth tag)
  const ivBuf = Buffer.from(envelope.iv, "base64");
  const ctWithTagBuf = Buffer.from(envelope.ct, "base64");
  if (ctWithTagBuf.length <= 16) {
    throw new Error("Ciphertext payload is truncated or invalid.");
  }

  const ciphertextBuf = ctWithTagBuf.subarray(0, ctWithTagBuf.length - 16);
  const authTagBuf = ctWithTagBuf.subarray(ctWithTagBuf.length - 16);

  const aadBuf = Buffer.from(`UPO-ENC-V1:${envelope.ref}:${envelope.formType}:${envelope.kid}`, "utf8");

  const decipher = crypto.createDecipheriv("aes-256-gcm", aesKeyBuf, ivBuf);
  decipher.setAAD(aadBuf);
  decipher.setAuthTag(authTagBuf);

  const plaintextBuf = Buffer.concat([decipher.update(ciphertextBuf), decipher.final()]);

  // Zero sensitive key material
  aesKeyBuf.fill(0);

  return JSON.parse(plaintextBuf.toString("utf8"));
}

// CLI execution when invoked directly
const isDirectRun =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));

if (isDirectRun) {
  const args = process.argv.slice(2);
  const getArg = (flag) => {
    const idx = args.indexOf(flag);
    return idx !== -1 ? args[idx + 1] : undefined;
  };

  const filePath = getArg("--file");
  const keyPath = getArg("--key") || path.join(process.cwd(), "private-keys", "application-private.pem");
  const passphrase = getArg("--passphrase");
  const rawJson = args.includes("--json");

  if (!filePath) {
    console.error("Usage: node scripts/security/decrypt-application.mjs --file <envelope.json> [--key <private.pem>] [--passphrase <pass>] [--json]");
    process.exit(1);
  }

  if (!fs.existsSync(filePath)) {
    console.error(`ERROR: Encrypted file not found: ${filePath}`);
    process.exit(1);
  }
  if (!fs.existsSync(keyPath)) {
    console.error(`ERROR: Private key not found: ${keyPath}`);
    process.exit(1);
  }

  try {
    const rawEnvelope = JSON.parse(fs.readFileSync(filePath, "utf8"));
    const privateKeyPem = fs.readFileSync(keyPath, "utf8");
    const decrypted = decryptEnvelope(rawEnvelope, privateKeyPem, passphrase);

    if (rawJson) {
      console.log(JSON.stringify(decrypted, null, 2));
    } else {
      console.log("\n=====================================================================");
      console.log(`DECRYPTED APPLICATION — ${decrypted.referenceId}`);
      console.log(`Form Type:    ${decrypted.formType}`);
      console.log(`Submitted At: ${decrypted.submittedAt}`);
      console.log("=====================================================================");
      console.log(JSON.stringify(decrypted.payload, null, 2));
      console.log("=====================================================================\n");
    }
  } catch (err) {
    console.error("DECRYPTION FAILED:", err instanceof Error ? err.message : String(err));
    process.exit(1);
  }
}
