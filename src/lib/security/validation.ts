/**
 * Formatting and validation utilities for sensitive health insurance form fields.
 */

export function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

export function formatSsn(value: string): string {
  const digits = digitsOnly(value).slice(0, 9);
  if (digits.length <= 3) return digits;
  if (digits.length <= 5) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 5)}-${digits.slice(5)}`;
}

export function maskSsn(value: string): string {
  const digits = digitsOnly(value);
  if (digits.length === 0) return "";
  if (digits.length <= 4) return "•".repeat(digits.length);
  const last4 = digits.slice(-4);
  return `•••-••-${last4}`;
}

export function isValidSsn(value: string): boolean {
  const digits = digitsOnly(value);
  if (digits.length !== 9) return false;
  const area = digits.slice(0, 3);
  const group = digits.slice(3, 5);
  const serial = digits.slice(5, 9);
  // Reject SSA-disallowed numbers (000, 666, 900-999 area; 00 group; 0000 serial)
  if (area === "000" || area === "666" || area.startsWith("9")) return false;
  if (group === "00" || serial === "0000") return false;
  return true;
}

export function formatEin(value: string): string {
  const digits = digitsOnly(value).slice(0, 9);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}-${digits.slice(2)}`;
}

export function isValidEin(value: string): boolean {
  const digits = digitsOnly(value);
  if (digits.length !== 9) return false;
  return digits !== "000000000";
}

export function formatPhone(value: string): string {
  const digits = digitsOnly(value).slice(0, 10);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

export function isValidPhone(value: string): boolean {
  return digitsOnly(value).length === 10;
}

export function formatMbi(value: string): string {
  const clean = value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 11);
  if (clean.length <= 4) return clean;
  if (clean.length <= 7) return `${clean.slice(0, 4)}-${clean.slice(4)}`;
  return `${clean.slice(0, 4)}-${clean.slice(4, 7)}-${clean.slice(7)}`;
}

export function isValidMbi(value: string): boolean {
  const clean = value.toUpperCase().replace(/[^A-Z0-9]/g, "");
  // CMS MBI is 11 alphanumeric characters excluding S, L, O, I, B, Z
  if (clean.length !== 11) return false;
  return /^[1-9][AC-HJKMNP-RT-Y][0-9AC-HJKMNP-RT-Y][0-9][AC-HJKMNP-RT-Y][0-9AC-HJKMNP-RT-Y][0-9][AC-HJKMNP-RT-Y]{2}[0-9]{2}$/.test(
    clean
  );
}

export function isValidZip(value: string): boolean {
  return /^\d{5}(-\d{4})?$/.test(value.trim());
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}
