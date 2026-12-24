#!/usr/bin/env node
/**
 * Automated Cryptographic & Interoperability Verification for Secure Application Forms.
 * Verifies that Web Crypto (browser-side RSA-OAEP-SHA256 + AES-256-GCM) interoperates
 * with the Node.js offline decryption utility and rejects tampered envelopes.
 */

import assert from "node:assert/strict";
import crypto from "node:crypto";
import { decryptEnvelope } from "./decrypt-application.mjs";

const { webcrypto } = crypto;

function bytesToBase64(bytes) {
  return Buffer.from(bytes).toString("base64");
}

function bytesToHex(bytes) {
  return Buffer.from(bytes).toString("hex");
}

async function simulateBrowserEncrypt(formType, payload, publicKeyPem) {
  const base64Body = publicKeyPem
    .replace(/-----BEGIN PUBLIC KEY-----/g, "")
    .replace(/-----END PUBLIC KEY-----/g, "")
    .replace(/\s+/g, "");
  const spkiBytes = Buffer.from(base64Body, "base64");

  const rsaPublicKey = await webcrypto.subtle.importKey(
    "spki",
    spkiBytes,
    { name: "RSA-OAEP", hash: "SHA-256" },
    false,
    ["encrypt"]
  );

  const digest = await webcrypto.subtle.digest("SHA-256", spkiBytes);
  const kid = bytesToHex(new Uint8Array(digest)).slice(0, 16).toUpperCase();
  const prefix = formType === "medicare" ? "MED" : formType === "ifp" ? "IFP" : "GRP";
  const ref = `UPO-${prefix}-20261223-AABBCCDD`;
  const submittedAt = new Date().toISOString();

  const aesKey = await webcrypto.subtle.generateKey(
    { name: "AES-GCM", length: 256 },
    true,
    ["encrypt"]
  );
  const iv = new Uint8Array(12);
  webcrypto.getRandomValues(iv);

  const innerDoc = {
    schemaVersion: 1,
    referenceId: ref,
    formType,
    submittedAt,
    payload,
  };
  const plaintextBytes = new TextEncoder().encode(JSON.stringify(innerDoc));
  const aad = new TextEncoder().encode(`UPO-ENC-V1:${ref}:${formType}:${kid}`);

  const ctBuf = await webcrypto.subtle.encrypt(
    { name: "AES-GCM", iv, additionalData: aad, tagLength: 128 },
    aesKey,
    plaintextBytes
  );
  const rawAesKey = await webcrypto.subtle.exportKey("raw", aesKey);
  const ekBuf = await webcrypto.subtle.encrypt({ name: "RSA-OAEP" }, rsaPublicKey, rawAesKey);

  return {
    v: 1,
    alg: "RSA-OAEP-SHA256+AES-256-GCM",
    kid,
    ref,
    formType,
    submittedAt,
    ek: bytesToBase64(new Uint8Array(ekBuf)),
    iv: bytesToBase64(iv),
    ct: bytesToBase64(new Uint8Array(ctBuf)),
  };
}

async function runTests() {
  console.log("Generating ephemeral 4096-bit RSA test key pair...");
  const { publicKey, privateKey } = crypto.generateKeyPairSync("rsa", {
    modulusLength: 4096,
    publicKeyEncoding: { type: "spki", format: "pem" },
    privateKeyEncoding: { type: "pkcs8", format: "pem" },
  });

  const testCases = [
    {
      formType: "medicare",
      payload: {
        applicant: { firstName: "Jane", lastName: "Sample", ssn: "123-45-6789" },
        medicareInfo: { mbi: "1EG4-TE5-MK72" },
      },
      secrets: ["123-45-6789", "1EG4-TE5-MK72", "Jane", "Sample"],
    },
    {
      formType: "ifp",
      payload: {
        primaryApplicant: { firstName: "Minho", lastName: "Park", ssn: "234-56-7890" },
        householdMembers: [{ fullName: "Sora Park", ssn: "345-67-8901" }],
      },
      secrets: ["234-56-7890", "345-67-8901", "Minho", "Sora"],
    },
    {
      formType: "group-health",
      payload: {
        companyInfo: { legalBusinessName: "Pacific Tech LLC", ein: "12-3456789" },
        employeeCensus: [{ fullName: "Alex Rivera", ssn: "456-78-9012" }],
      },
      secrets: ["12-3456789", "456-78-9012", "Pacific Tech", "Alex Rivera"],
    },
  ];

  for (const tc of testCases) {
    const envelope = await simulateBrowserEncrypt(tc.formType, tc.payload, publicKey);
    const serialized = JSON.stringify(envelope);

    // 1. Ensure ZERO plaintext confidential strings appear anywhere in the encrypted envelope
    for (const secret of tc.secrets) {
      assert.equal(
        serialized.includes(secret),
        false,
        `Confidential value "${secret}" leaked in envelope for ${tc.formType}!`
      );
    }

    // 2. Decrypt via offline decryptEnvelope and verify exact match
    const decrypted = decryptEnvelope(envelope, privateKey);
    assert.deepEqual(decrypted.payload, tc.payload, `Round-trip mismatch for ${tc.formType}`);
    assert.equal(decrypted.referenceId, envelope.ref);
    assert.equal(decrypted.formType, tc.formType);

    // 3. Verify tamper detection on ciphertext
    const tamperedCt = Buffer.from(envelope.ct, "base64");
    tamperedCt[0] ^= 0xff;
    assert.throws(
      () => decryptEnvelope({ ...envelope, ct: tamperedCt.toString("base64") }, privateKey),
      /Unsupported state|unable to authenticate/i,
      "Tampered ciphertext must fail GCM authentication"
    );

    // 4. Verify tamper detection on bound AAD metadata (formType)
    const tamperedMeta = { ...envelope, formType: tc.formType === "medicare" ? "ifp" : "medicare" };
    assert.throws(
      () => decryptEnvelope(tamperedMeta, privateKey),
      /Unsupported state|unable to authenticate/i,
      "Tampered AAD metadata must fail GCM authentication"
    );

    console.log(`PASS: ${tc.formType} — E2EE round-trip, zero-leak check, and GCM tamper detection`);
  }

  console.log("\nAll cryptographic security tests PASSED.");
}

runTests().catch((err) => {
  console.error("SECURITY TEST FAILED:", err);
  process.exit(1);
});
