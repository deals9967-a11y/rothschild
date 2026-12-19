/* ==========================================================================
   ADMIN SESSION — signed cookie tokens with a password generation claim
   app/lib/admin-session.ts

   A dependency-free session token: base64url(payload).base64url(HMAC-
   SHA256(payload, secret)). Implemented with Web Crypto only, so the
   exact same code verifies in the Edge-runtime proxy and in Node route
   handlers / server actions.

   v2 payloads carry `gen` — the password generation the session was
   issued under. Changing the password bumps the generation and every
   older session is rejected (verifySessionToken reports the token's
   generation; callers compare it with the live one from the settings
   store). v1 tokens issued before the upgrade count as generation 0 and
   stay valid until the first password change.

   Environment:
   - ADMIN_SESSION_SECRET  — a long random string (32+ chars). Without it,
     sessions cannot be signed: the dashboard reports "not configured".
   ========================================================================== */

const encoder = new TextEncoder();

export const SESSION_COOKIE = "rb_admin_session";
/** Sessions last 12 hours; the client can simply log in again. */
export const SESSION_TTL_SECONDS = 12 * 60 * 60;

type SessionPayload = { v: 2; iat: number; exp: number; gen: number };

export type VerifiedSession = { valid: boolean; gen: number };

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(value: string): Uint8Array {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(normalized + "=".repeat((4 - (normalized.length % 4)) % 4));
  return Uint8Array.from(binary, (ch) => ch.charCodeAt(0));
}

/** Constant-time string compare — never leak the signature by timing. */
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function hmac(value: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(value));
  return toBase64Url(new Uint8Array(signature));
}

/** True when the session layer has its secret configured. */
export function sessionConfigured(): boolean {
  const secret = process.env.ADMIN_SESSION_SECRET;
  return typeof secret === "string" && secret.length >= 16;
}

/** Issue a session token for the admin user, bound to a password generation. */
export async function createSessionToken(gen: number): Promise<string> {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) throw new Error("ADMIN_SESSION_SECRET is not set");
  const now = Math.floor(Date.now() / 1000);
  const payload: SessionPayload = { v: 2, iat: now, exp: now + SESSION_TTL_SECONDS, gen };
  const body = toBase64Url(encoder.encode(JSON.stringify(payload)));
  const signature = await hmac(body, secret);
  return `${body}.${signature}`;
}

/**
 * Verify a session token: signature and expiry first, then report the
 * token's password generation so callers can compare it against the
 * live generation in the settings store.
 */
export async function verifySessionToken(
  token: string | undefined | null,
): Promise<VerifiedSession> {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!token || !secret) return { valid: false, gen: 0 };
  const dot = token.lastIndexOf(".");
  if (dot <= 0) return { valid: false, gen: 0 };
  const body = token.slice(0, dot);
  const signature = token.slice(dot + 1);
  try {
    const expected = await hmac(body, secret);
    if (!safeEqual(expected, signature)) return { valid: false, gen: 0 };
    const raw = JSON.parse(new TextDecoder().decode(fromBase64Url(body))) as Partial<SessionPayload>;
    const expiresAt = typeof raw.exp === "number" ? raw.exp : 0;
    if (expiresAt <= Math.floor(Date.now() / 1000)) return { valid: false, gen: 0 };
    /* v1 tokens (pre-generation sessions) count as generation 0. */
    const gen = typeof raw.gen === "number" ? raw.gen : 0;
    return { valid: true, gen };
  } catch {
    return { valid: false, gen: 0 };
  }
}

/** Cookie attributes shared by set and clear. */
export function sessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  };
}
