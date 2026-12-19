"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { initAnalytics } from "@/app/lib/analytics";

/**
 * Analytics loader — renders nothing. Boots GA4 (and, when enabled from
 * the dashboard, the GTM event layer) with Consent Mode v2 defaults
 * denied and applies the visitor's cookie-banner decision
 * (app/lib/analytics.ts does the wiring). With no Measurement ID and no
 * Tag Manager id, nothing loads and zero tracking requests are made.
 */
export function GA4({ gtmId }: { gtmId?: string | null }) {
  const pathname = usePathname();

  useEffect(() => {
    /* The private admin dashboard is never tracked — the owner's own
       visits must not pollute the reports. */
    if (pathname?.startsWith("/admin")) {
      return;
    }
    return initAnalytics(gtmId);
  }, [gtmId, pathname]);

  return null;
}
