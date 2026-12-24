#!/usr/bin/env node
/**
 * Generate an RSA-4096 key pair for End-to-End Encrypted Health Insurance Applications.
 *
 * Usage:
 *   npm run security:keygen
 *   node scripts/security/generate-keys.mjs [--force] [--passphrase "your-strong-passphrase"]
 *
 * Outputs (stored in gitignored ./private-keys/):
 *   - private-keys/application-private.pem  (KEEP OFFLINE & SECRET — NEVER COMMIT!)
 *   - private-keys/application-public.pem   (Safe to configure in NEXT_PUBLIC_APPLICATION_PUBLIC_KEY)
 */

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const force = args.includes("--force");
const passIdx = args.indexOf("--passphrase");
const passphrase = passIdx !== -1 ? args[passIdx + 1] : undefined;

const projectRoot = process.cwd();
const keysDir = path.join(projectRoot, "private-keys");
const privateKeyPath = path.join(keysDir, "application-private.pem");
const publicKeyPath = path.join(keysDir, "application-public.pem");

if ((fs.existsSync(privateKeyPath) || fs.existsSync(publicKeyPath)) && !force) {
  console.error("ERROR: Key files already exist in ./private-keys/.");
  console.error("Re-run with --force ONLY if you intend to rotate keys (keep your old private key to decrypt past submissions).");
  process.exit(1);
}

fs.mkdirSync(keysDir, { recursive: true });

const privateKeyEncoding = passphrase
  ? {
      type: "pkcs8",
      format: "pem",
      cipher: "aes-256-cbc",
      passphrase,
    }
  : {
      type: "pkcs8",
      format: "pem",
    };

console.log("Generating 4096-bit RSA key pair (this may take a moment)...");
const { publicKey, privateKey } = crypto.generateKeyPairSync("rsa", {
  modulusLength: 4096,
  publicKeyEncoding: {
    type: "spki",
    format: "pem",
  },
  privateKeyEncoding,
});

fs.writeFileSync(privateKeyPath, privateKey, { encoding: "utf8", mode: 0o600 });
fs.writeFileSync(publicKeyPath, publicKey, { encoding: "utf8", mode: 0o644 });

// Compute key fingerprint (first 16 hex chars of SHA-256 of SPKI DER)
const spkiDer = crypto.createPublicKey(publicKey).export({ type: "spki", format: "der" });
const kid = crypto.createHash("sha256").update(spkiDer).digest("hex").slice(0, 16).toUpperCase();

// Base64-encoded single-line PEM (easiest for Netlify/Vercel/.env)
const base64PublicKey = Buffer.from(publicKey, "utf8").toString("base64");

console.log("\n=====================================================================");
console.log("RSA-4096 Key Pair Generated Successfully");
console.log("=====================================================================");
console.log(`Key Fingerprint (kid): ${kid}`);
console.log(`Private Key (SECRET):  ${privateKeyPath}`);
console.log(`Public Key:            ${publicKeyPath}`);
console.log(`Private Key Encrypted: ${passphrase ? "YES (AES-256-CBC passphrase)" : "NO (consider using --passphrase in production)"}`);
console.log("\nAdd this to your .env.local AND Netlify Environment Variables:\n");
console.log(`NEXT_PUBLIC_APPLICATION_PUBLIC_KEY=${base64PublicKey}`);
console.log("\nSECURITY REMINDER:");
console.log("1. NEVER commit private-keys/ or application-private.pem to Git.");
console.log("2. Back up application-private.pem to an encrypted password manager or offline vault.");
console.log("3. Use `npm run security:decrypt -- --file <envelope.json>` to decrypt submissions locally.");
console.log("=====================================================================\n");
