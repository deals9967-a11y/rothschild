/* ==========================================================================
   ADMIN ANALYTICS API
   app/api/admin/analytics/route.ts

   GET /api/admin/analytics?days=7|28|90 — the dashboard's single data
   endpoint. Session is verified twice (proxy + here, including the
   password-generation check so a changed password signs stale sessions
   out), the request is assembled against the GA4 Data API and cached in
   memory for ten minutes to protect Google's quota.
   ========================================================================== */

import { NextResponse } from "next/server";
import { requireValidSession } from "@/app/lib/admin-guard";
import { getDashboardData } from "@/app/lib/admin-analytics";

const ALLOWED_PERIODS = new Set([7, 28, 90]);

export async function GET(request: Request): Promise<Response> {
  /* The proxy already checked the cookie — but the API never trusts a
     front door it did not lock itself. */
  const guard = await requireValidSession();
  if (!guard.ok) {
    if (guard.reason === "unauthorized") {
      return NextResponse.json({ ok: false, reason: "unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ ok: false, reason: "store-unavailable", message: guard.message }, { status: 503 });
  }

  const params = new URL(request.url).searchParams;
  const requested = Number(params.get("days") ?? 7);
  const days = ALLOWED_PERIODS.has(requested) ? requested : 7;

  const data = await getDashboardData(days);
  const status = data.ok ? 200 : data.reason === "not-configured" ? 503 : 502;
  return NextResponse.json(data, { status });
}
