"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/* ==========================================================================
   GOOGLE TAG MANAGER loader — renders nothing
   app/components/GTM.tsx

   Loads the GTM container configured from the dashboard (Tracking &
   Google Ads card → Vercel Global Config → root layout). The container
   id reaches this component as a prop from the server, so no settings
   or credentials are exposed to the browser beyond the public id.

   Invariants:
   - never loads on /admin pages (the owner's own visits stay untracked);
   - boots after the consent-default script (ConsentDefaultsScript runs
     during page parse; this runs after hydration), so the container
     always sees Consent Mode v2 with everything denied first;
   - renders the standard gtm.start event + gtm.js library load. The
     <noscript> iframe fallback is deliberately omitted: it cannot be
     excluded per-area on statically rendered pages, and the admin
     exclusion above would not hold for it.
   ========================================================================== */

export function GTM({ gtmId }: { gtmId: string }) {
  const pathname = usePathname();

  useEffect(() => {
    /* The private admin area is never tracked — same rule as GA4. */
    if (pathname?.startsWith("/admin")) return;

    /* Idempotent: React StrictMode (dev) mounts effects twice — never
       boot the container or append a second script tag for the same id. */
    const alreadyBooted = (window.dataLayer ?? []).some(
      (item) => typeof item === "object" && item !== null && "gtm.start" in item,
    );
    const alreadyLoaded = document.querySelector(
      `script[src*="googletagmanager.com/gtm.js?id="]`,
    );
    if (alreadyBooted || alreadyLoaded) return;

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
    document.head.appendChild(script);
  }, [gtmId, pathname]);

  return null;
}
