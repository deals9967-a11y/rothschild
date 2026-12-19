"use server";

/* ==========================================================================
   ADMIN LOGIN — server action
   app/admin/login/actions.ts

   Verifies the dashboard password, enforces the per-IP attempt limit
   (app/lib/admin-throttle.ts), then issues the signed session cookie
   bound to the current password generation and redirects to /admin. The
   proxy verifies the same cookie on every admin request.

   Password resolution order:
   1. A stored client-set password (dashboard "Security" card) always
      wins once it exists.
   2. Otherwise the environment ADMIN_PASSWORD is the login — the
      bootstrap/default password.
   3. If a settings store is configured but cannot be reached, the login
      fails securely instead of falling back to the environment password.
   ========================================================================== */

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  SESSION_COOKIE,
  createSessionToken,
  sessionConfigured,
  sessionCookieOptions,
} from "@/app/lib/admin-session";
import { matchesEnvironmentPassword, verifyAdminPassword } from "@/app/lib/admin-password";
import { readAdminSettings } from "@/app/lib/site-settings-node";
import {
  attemptsLeft,
  clearKey,
  clientKey,
  isLocked,
  lockoutMessage,
  registerFailure,
} from "@/app/lib/admin-throttle";
import type { LoginState } from "./state";

const NOT_CONFIGURED =
  "The dashboard is not configured yet — set ADMIN_PASSWORD and ADMIN_SESSION_SECRET " +
  "in the environment variables. After the first sign-in the password can be changed " +
  "from inside the dashboard.";

export async function adminLogin(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const password = String(formData.get("password") ?? "");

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
  if (isLocked(key)) {
    return { status: "error", message: lockoutMessage(key) };
  }

  /* ---- verify: stored client password first, environment default next -- */
  const store = await readAdminSettings();
  let verifiedGen: number | null = null;

  if (store.ok) {
    const stored = store.settings.adminPassword;
    if (stored) {
      /* A client-set password exists: it is the only valid password. */
      if (await verifyAdminPassword(password, stored)) {
        verifiedGen = stored.gen;
      }
    } else {
      /* Bootstrap: the environment password is still the login. */
      const env = await matchesEnvironmentPassword(password);
      if (!env.configured) return { status: "error", message: NOT_CONFIGURED };
      if (env.valid) verifiedGen = 0;
    }
  } else if (store.reason === "not-configured") {
    /* No settings store at all — the environment password is the login. */
    const env = await matchesEnvironmentPassword(password);
    if (!env.configured) return { status: "error", message: NOT_CONFIGURED };
    if (env.valid) verifiedGen = 0;
  } else {
    /* Store configured but unreachable: fail securely. */
    return {
      status: "error",
      message:
        "The settings store is temporarily unavailable, so sign-in is paused for safety. " +
        "Please try again in a moment.",
    };
  }

  if (verifiedGen === null) {
    registerFailure(key);
    const left = attemptsLeft(key);
    return {
      status: "error",
      message:
        left > 0
          ? `Incorrect password. ${left} attempt${left === 1 ? "" : "s"} left before a temporary lock.`
          : "Incorrect password. The dashboard is locked for 15 minutes.",
    };
  }

  clearKey(key);
  const token = await createSessionToken(verifiedGen);
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, sessionCookieOptions());
  redirect("/admin");
}
