/* ==========================================================================
   ADMIN API GUARD — session validity + password generation, in one check
   app/lib/admin-guard.ts

   Every /api/admin route locks its own door (the proxy is only the first
   line of defence). The guard verifies the signed cookie AND — once the
   client has set their own password — that the session was issued for
   the CURRENT password generation, so a changed password signs every
   other device out. When the settings store is configured but can't be
   reached, the guard fails securely.

   Node-runtime only (route handlers / server actions). proxy.ts keeps
   its own edge-safe variant (app/lib/site-settings.ts over HTTP).
   ========================================================================== */

import { cookies } from "next/headers";
import { SESSION_COOKIE, verifySessionToken } from "./admin-session";
import { readAdminSettings } from "./site-settings-node";

export type Guard =
  | { ok: true }
  | { ok: false; reason: "unauthorized" }
  | { ok: false; reason: "store-unavailable"; message: string };

export async function requireValidSession(): Promise<Guard> {
  const cookieStore = await cookies();
  const session = await verifySessionToken(cookieStore.get(SESSION_COOKIE)?.value);
  if (!session.valid) {
    return { ok: false, reason: "unauthorized" };
  }

  const store = await readAdminSettings();
  if (!store.ok) {
    if (store.reason === "unreachable") {
      return { ok: false, reason: "store-unavailable", message: store.message };
    }
    /* No store configured → no client-set password → generation is 0. */
    return { ok: true };
  }

  const liveGen = store.settings.adminPassword?.gen ?? 0;
  if (session.gen !== liveGen) {
    return { ok: false, reason: "unauthorized" };
  }
  return { ok: true };
}
