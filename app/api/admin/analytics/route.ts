/* ==========================================================================
   ADMIN ANALYTICS API
   app/api/admin/analytics/route.ts

   GET /api/admin/analytics?days=7|28|90 — the dashboard's single data
   endpoint. Session is verified twice (proxy + here), the request is
   assembled against the GA4 Data API and cached in memory for ten
   minutes to protect Google's quota.
   ========================================================================== */

import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/app/lib/admin-session";
import { getDashboardData } from "@/app/lib/admin-analytics";

const ALLOWED_PERIODS = new Set([7, 28, 90]);

export async function GET(request: Request): Promise<Response> {
  /* The proxy already checked the cookie — but the API never trusts a
     front door it did not lock itself. */
  const cookieStore = await cookies();
  const authed = await verifySessionToken(cookieStore.get(SESSION_COOKIE)?.value);
  if (!authed) {
    return NextResponse.json({ ok: false, reason: "unauthorized" }, { status: 401 });
  }

  const params = new URL(request.url).searchParams;
  const requested = Number(params.get("days") ?? 7);
  const days = ALLOWED_PERIODS.has(requested) ? requested : 7;

  const data = await getDashboardData(days);
  const status = data.ok ? 200 : data.reason === "not-configured" ? 503 : 502;
  return NextResponse.json(data, { status });
}
