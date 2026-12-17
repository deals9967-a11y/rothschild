/* ==========================================================================
   ADMIN LOGOUT — POST /api/admin/logout
   app/api/admin/logout/route.ts

   Clears the session cookie and returns to the sign-in page. Always
   succeeds — signing out with an expired session should still land on
   the login screen, not on an error.
   ========================================================================== */

import { NextResponse } from "next/server";
import { SESSION_COOKIE } from "@/app/lib/admin-session";

export async function POST(request: Request): Promise<Response> {
  const loginUrl = new URL("/admin/login", request.url);
  const response = NextResponse.redirect(loginUrl, 303);
  response.cookies.set(SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
