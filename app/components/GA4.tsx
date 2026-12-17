"use client";

import { useEffect } from "react";
import { initAnalytics } from "@/app/lib/analytics";

/**
 * Analytics loader — renders nothing. Boots GA4 with Consent Mode v2
 * defaults denied and applies the visitor's cookie-banner decision
 * (app/lib/analytics.ts does the wiring). With no Measurement ID set,
 * nothing loads and zero tracking requests are made.
 */
export function GA4() {
  useEffect(() => {
    /* The private admin dashboard is never tracked — the owner's own
       visits must not pollute the reports. */
    if (typeof window !== "undefined" && window.location.pathname.startsWith("/admin")) {
      return;
    }
    return initAnalytics();
  }, []);
  return null;
}
