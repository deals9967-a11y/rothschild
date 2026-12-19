/* ==========================================================================
   PROXY — route protection for the admin dashboard
   proxy.ts (project root)

   Next.js 16 renamed middleware to proxy — this file is the project's
   single entry point that runs before every request.

   Job here is deliberately small (see the Next.js auth guide's "optimistic
   checks"): verify the signed session cookie on /admin pages and on the
   admin APIs, keep the whole area out of search engines, and reject
   sessions whose password generation no longer matches the live one
   (a changed password signs every other device out). The definitive
   permission check also happens inside each API route itself.

   The generation check reads the settings store through the same HTTP
   endpoint the SDK uses — safe in the Edge runtime (no Node APIs). When
   the store is configured but unreachable the request fails closed.
   ========================================================================== */

import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/app/lib/admin-session";
import { httpStoreConfigured, readSettingsViaHttp } from "@/app/lib/site-settings";

export const config = {
  /* Everything admin; the login page is allowed through in code below. */
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  /* The login page must stay reachable — it is the door, not the room. */
  if (pathname.startsWith("/admin/login")) {
    return NextResponse.next();
  }

  /* Logging out only clears the cookie — always allowed through. */
  if (pathname === "/api/admin/logout") {
    return NextResponse.next();
  }

  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const session = await verifySessionToken(token);
  if (session.valid) {
    /* Password generation check — only when a store is connected; a
       missing store means no client-set password was ever saved. */
    if (httpStoreConfigured()) {
      const store = await readSettingsViaHttp();
      if (!store.ok) {
        /* Store unreachable → fail securely (pages redirect, APIs 401). */
        session.valid = false;
      } else {
        const liveGen = store.settings.adminPassword?.gen ?? 0;
        if (session.gen !== liveGen) {
          session.valid = false; /* stale session from an older password */
        }
      }
    }
  }

  if (session.valid) {
    const response = NextResponse.next();
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    return response;
  }

  /* API calls get a plain 401; pages are redirected to the login. */
  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ ok: false, reason: "unauthorized" }, { status: 401 });
  }

  const loginUrl = new URL("/admin/login", request.url);
  loginUrl.searchParams.set("from", pathname);
  return NextResponse.redirect(loginUrl);
}

export default proxy;
