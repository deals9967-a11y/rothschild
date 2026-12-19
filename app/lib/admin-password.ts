/* ==========================================================================
   ADMIN PASSWORD — PBKDF2 hashing and verification (Web Crypto only)
   app/lib/admin-password.ts

   The client-editable dashboard password is stored as a PBKDF2-SHA256
   digest with a random per-password salt (OWASP-recommended work factor
   for the SHA-256 flavour). Verification is constant-time. The plaintext
   password is never stored or logged.

   Works in every runtime (Web Crypto is available in Node 18+, the Edge
   runtime and browsers), so the same module serves the login action and
   the /api/admin/password route.
   ========================================================================== */

import type { StoredAdminPassword } from "./site-settings";

const KEY_LENGTH_BITS = 256;
const SALT_BYTES = 16;
const DEFAULT_ITERATIONS = 390_000;
const encoder = new TextEncoder();

/* ---- base64 helpers ------------------------------------------------------- */

function toBase64(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function fromBase64(value: string): Uint8Array {
  const binary = atob(value);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

/* ---- constant-time compare ------------------------------------------------- */

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/* ---- derive -------------------------------------------------------------- */

async function deriveBits(password: string, salt: Uint8Array, iterations: number): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: salt as BufferSource, iterations },
    key,
    KEY_LENGTH_BITS,
  );
  return toBase64(new Uint8Array(bits));
}

/** Hash a new password into the persisted record shape. */
export async function hashAdminPassword(
  password: string,
  gen: number,
): Promise<StoredAdminPassword> {
  const salt = crypto.getRandomValues(new Uint8Array(SALT_BYTES));
  const hash = await deriveBits(password, salt, DEFAULT_ITERATIONS);
  return {
    alg: "PBKDF2-SHA256",
    salt: toBase64(salt),
    hash,
    iterations: DEFAULT_ITERATIONS,
    gen,
    updatedAt: new Date().toISOString(),
  };
}

/** True when `password` matches the stored record. */
export async function verifyAdminPassword(
  password: string,
  record: StoredAdminPassword,
): Promise<boolean> {
  if (record.alg !== "PBKDF2-SHA256" || !record.salt || !record.hash) return false;
  try {
    const given = await deriveBits(password, fromBase64(record.salt), record.iterations);
    return safeEqual(given, record.hash);
  } catch {
    return false;
  }
}

/* ---- environment password (bootstrap / no store) ---------------------------- */

async function sha256Hex(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

/**
 * Compare a candidate against ADMIN_PASSWORD without leaking the stored
 * value by timing. Used when no client password has been stored yet.
 */
export async function matchesEnvironmentPassword(
  candidate: string,
): Promise<{ configured: boolean; valid: boolean }> {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return { configured: false, valid: false };
  const [given, target] = await Promise.all([sha256Hex(candidate), sha256Hex(expected)]);
  return { configured: true, valid: safeEqual(given, target) };
}
