/* ==========================================================================
   ADMIN PASSWORD CHANGE — POST /api/admin/password
   app/api/admin/password/route.ts

   Changes the dashboard password from inside the dashboard:
   - requires a valid session (proxy + this route's own check),
   - verifies the current password (stored PBKDF2 record, or the
     environment ADMIN_PASSWORD during bootstrap),
   - applies the same 5-attempts / 15-minutes throttling as the login,
   - bumps the password generation so every other signed-in device is
     logged out, and re-issues the session for this browser.

   Requests / responses (JSON):
   { currentPassword, newPassword, confirmPassword }
   → 200 { ok: true,  message }
   → 400 { ok: false, reason: "invalid",    message }   (validation)
   → 401 { ok: false, reason: "unauthorized", message }  (bad session / wrong current)
   → 503 { ok: false, reason: "store",      message }    (store unreachable)
   ========================================================================== */

import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";
import { SESSION_COOKIE, createSessionToken, sessionCookieOptions } from "@/app/lib/admin-session";
import { hashAdminPassword, matchesEnvironmentPassword, verifyAdminPassword } from "@/app/lib/admin-password";
import { requireValidSession } from "@/app/lib/admin-guard";
import { readAdminSettings, writeAdminSettings } from "@/app/lib/site-settings-node";
import { attemptsLeft, clearKey, clientKey, isLocked, lockoutMessage, registerFailure } from "@/app/lib/admin-throttle";
import { PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from "@/app/lib/settings-policy";

const bodySchema = z
  .object({
    currentPassword: z.string().min(1).max(PASSWORD_MAX_LENGTH),
    newPassword: z.string().min(1).max(PASSWORD_MAX_LENGTH),
    confirmPassword: z.string().min(1).max(PASSWORD_MAX_LENGTH),
  })
  .refine((data) => data.newPassword.length >= PASSWORD_MIN_LENGTH, {
    message: `The new password must be at least ${PASSWORD_MIN_LENGTH} characters long.`,
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "The new password and its confirmation do not match.",
  })
  .refine((data) => data.newPassword !== data.currentPassword, {
    message: "The new password must be different from the current one.",
  });

export async function POST(request: Request): Promise<Response> {
  /* --- session + generation check (the proxy already verified) ----------- */
  const guard = await requireValidSession();
  if (!guard.ok) {
    if (guard.reason === "unauthorized") {
      return NextResponse.json(
        { ok: false, reason: "unauthorized", message: "Your session has expired. Please sign in again." },
        { status: 401 },
      );
    }
    return NextResponse.json(
      { ok: false, reason: "store", message: guard.message },
      { status: 503 },
    );
  }

  /* --- throttle ------------------------------------------------------------ */
  const requestHeaders = await headers();
  const key = clientKey(requestHeaders);
  if (isLocked(key)) {
    return NextResponse.json(
      { ok: false, reason: "throttled", message: lockoutMessage(key) },
      { status: 429 },
    );
  }

  /* --- input validation ------------------------------------------------------ */
  const parsed = await request.json().catch(() => null);
  const input = bodySchema.safeParse(parsed);
  if (!input.success) {
    return NextResponse.json(
      { ok: false, reason: "invalid", message: input.error.issues[0]?.message ?? "Invalid request." },
      { status: 400 },
    );
  }
  const { currentPassword, newPassword } = input.data;

  /* --- current store state --------------------------------------------------- */
  const store = await readAdminSettings();
  if (!store.ok) {
    if (store.reason === "not-configured") {
      return NextResponse.json(
        {
          ok: false,
          reason: "store",
          message:
            "A settings store has not been connected yet, so the password cannot be saved. " +
            "Connect a Vercel Global Config store (see the setup note under Tracking) and try again.",
        },
        { status: 503 },
      );
    }
    return NextResponse.json(
      { ok: false, reason: "store", message: store.message },
      { status: 503 },
    );
  }

  /* --- verify the current password ------------------------------------------- */
  const stored = store.settings.adminPassword;
  const currentValid = stored
    ? await verifyAdminPassword(currentPassword, stored)
    : (await matchesEnvironmentPassword(currentPassword)).valid;

  if (!currentValid) {
    registerFailure(key);
    const left = attemptsLeft(key);
    return NextResponse.json(
      {
        ok: false,
        reason: "unauthorized",
        message:
          left > 0
            ? `The current password is incorrect. ${left} attempt${left === 1 ? "" : "s"} left before a temporary lock.`
            : "The current password is incorrect. The dashboard is locked for 15 minutes.",
      },
      { status: 401 },
    );
  }

  /* --- save the new password (the guard already proved the session's
       generation matches the live one) ------------------------------------------ */
  const currentGen = stored?.gen ?? 0;
  const nextGen = currentGen + 1;
  const record = await hashAdminPassword(newPassword, nextGen);
  const write = await writeAdminSettings([{ key: "admin_password", value: record }]);
  if (!write.ok) {
    return NextResponse.json(
      { ok: false, reason: "store", message: write.message },
      { status: 503 },
    );
  }

  /* --- fresh session for this browser; other devices log in again ------------- */
  clearKey(key);
  const token = await createSessionToken(nextGen);
  const response = NextResponse.json({
    ok: true,
    message:
      "Password updated. This browser stays signed in; other devices will need to sign in again.",
  });
  response.cookies.set(SESSION_COOKIE, token, sessionCookieOptions());
  return response;
}
