"use server";

/* ==========================================================================
   ADMIN LOGIN — server action
   app/admin/login/actions.ts

   Verifies the dashboard password (timing-safe compare against
   ADMIN_PASSWORD), enforces a per-IP attempt limit (5 tries / 15 minutes,
   in-memory — enough to blunt credential stuffing on a single-tenant
   dashboard), then issues the signed session cookie and redirects to
   /admin. The proxy verifies the same cookie on every admin request.
   ========================================================================== */

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  SESSION_COOKIE,
  createSessionToken,
  sessionConfigured,
  sessionCookieOptions,
} from "@/app/lib/admin-session";
import type { LoginState } from "./state";

/* ---- attempt throttling (per server instance) ------------------------------ */

type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;

function clientKey(requestHeaders: Headers): string {
  const forwarded = requestHeaders.get("x-forwarded-for");
  return (forwarded?.split(",")[0] ?? requestHeaders.get("x-real-ip") ?? "unknown").trim();
}

function checkThrottle(key: string): number {
  const bucket = buckets.get(key);
  if (!bucket || Date.now() > bucket.resetAt) return 0;
  return bucket.count;
}

function registerFailure(key: string): void {
  const now = Date.now();
  const bucket = buckets.get(key);
  if (!bucket || now > bucket.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return;
  }
  bucket.count += 1;
}

/* ---- timing-safe string compare -------------------------------------------- */

async function sha256Hex(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/* ---- the action -------------------------------------------------------------- */

export async function adminLogin(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const password = String(formData.get("password") ?? "");

  if (!process.env.ADMIN_PASSWORD) {
    return {
      status: "error",
      message:
        "The dashboard is not configured yet — set ADMIN_PASSWORD and ADMIN_SESSION_SECRET " +
        "in the environment variables (see GO-LIVE-GUIDE.md).",
    };
  }
  if (!sessionConfigured()) {
    return {
      status: "error",
      message:
        "ADMIN_SESSION_SECRET is missing — set a long random string (32+ characters) " +
        "so sessions can be signed.",
    };
  }

  const requestHeaders = await headers();
  const key = clientKey(requestHeaders);
  const attempts = checkThrottle(key);
  if (attempts >= MAX_ATTEMPTS) {
    const bucket = buckets.get(key);
    const minutes = bucket ? Math.ceil((bucket.resetAt - Date.now()) / 60000) : 1;
    return {
      status: "error",
      message: `Too many attempts. Please wait ${Math.max(minutes, 1)} minute${Math.max(minutes, 1) === 1 ? "" : "s"} and try again.`,
    };
  }

  const [given, expected] = await Promise.all([
    sha256Hex(password),
    sha256Hex(process.env.ADMIN_PASSWORD),
  ]);
  const valid = safeEqual(given, expected);

  if (!valid) {
    registerFailure(key);
    const left = Math.max(MAX_ATTEMPTS - attempts - 1, 0);
    return {
      status: "error",
      message:
        left > 0
          ? `Incorrect password. ${left} attempt${left === 1 ? "" : "s"} left before a temporary lock.`
          : "Incorrect password. The dashboard is locked for 15 minutes.",
    };
  }

  buckets.delete(key);
  const token = await createSessionToken();
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, sessionCookieOptions());
  redirect("/admin");
}
