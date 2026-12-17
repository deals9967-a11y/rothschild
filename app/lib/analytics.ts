/* ==========================================================================
   ANALYTICS — GA4 loading with Consent Mode v2 + conversion events.
   app/lib/analytics.ts

   Measurement ID comes from NEXT_PUBLIC_GA_MEASUREMENT_ID (unset on
   preview builds → nothing loads, zero requests).

   Consent flow (Nordic + EU audience):
   1. gtag.js boots with every consent type DENIED (cookieless pings only).
   2. The cookie banner's decision is applied — "accepted" grants
      analytics_storage (no ads run on this site, so ad_* stays denied).
   3. CONSENT_CHANGED_EVENT (app/lib/consent.ts) updates the consent
      state live — withdrawing is as easy as giving.

   Conversion events — which content leads to conversations:
   - whatsapp_click  { link_url (carries the pre-filled section context),
                      link_text, location: float | mobile-bar | inline }
   - contact_form_submit { topic, origin }
   - article_read_75 { slug }
   ========================================================================== */

import { CONSENT_CHANGED_EVENT, readConsent } from "./consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** The GA4 Measurement ID (G-…), or null when analytics is not configured. */
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? null;

function push(...args: unknown[]): void {
  window.dataLayer = window.dataLayer ?? [];
  if (args.length === 0) return; /* nothing to queue */
  /* gtag.js only honors items pushed as `arguments`-objects — the exact
     shape Google's official `function gtag(){ dataLayer.push(arguments) }`
     produces. Plain arrays are silently ignored (verified against the live
     site: array pushes never sent a single hit; arguments-style did), which
     is why no visit ever reached GA4. `arguments` here IS the arguments
     object of this call, carrying the same values as `args`. */
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

/** Send a GA4 event — a safe no-op while gtag is not installed. */
export function trackEvent(name: string, params: Record<string, unknown> = {}): void {
  if (typeof window === "undefined" || !GA_MEASUREMENT_ID) return;
  try {
    push("event", name, params);
  } catch {
    /* analytics must never break the page */
  }
}

/** Which page a WhatsApp conversation started from (pre-filled message). */
export function trackWhatsAppClick(link: {
  url: string;
  text: string;
  location: "float" | "mobile-bar" | "inline";
}): void {
  trackEvent("whatsapp_click", {
    link_url: link.url, // contains the encoded per-section message
    link_text: link.text,
    location: link.location,
  });
}

/** A contact form submission that passed validation. */
export function trackFormSubmit(detail: { topic: string; origin: string }): void {
  trackEvent("contact_form_submit", detail);
}

/** A visitor read three quarters of an article. */
export function trackArticleRead(slug: string): void {
  trackEvent("article_read_75", { slug });
}

/**
 * Boot GA4 behind Consent Mode v2 and wire the consent listeners.
 * Called once from the GA4 component (app/components/GA4.tsx).
 */
export function initAnalytics(): () => void {
  if (!GA_MEASUREMENT_ID || typeof window === "undefined") return () => {};

  /* Defaults first — everything denied until the visitor says otherwise. */
  push("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
    wait_for_update: 500,
  });
  push("js", new Date());
  push("config", GA_MEASUREMENT_ID, { anonymize_ip: true });

  /* The library loads after the consent defaults are in place. */
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);

  const applyConsent = () => {
    const granted = readConsent() === "accepted";
    push("consent", "update", {
      analytics_storage: granted ? "granted" : "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
  };
  applyConsent(); // stored decision (first visit: denied)

  /* Live updates from the banner. */
  window.addEventListener(CONSENT_CHANGED_EVENT, applyConsent);

  /* Track every WhatsApp CTA site-wide, however it is rendered. */
  const onClick = (event: MouseEvent) => {
    const anchor = (event.target as Element | null)?.closest?.(
      'a[href^="https://wa.me/"]',
    ) as HTMLAnchorElement | null;
    if (!anchor) return;
    const location = anchor.closest(".wa-float")
      ? "float"
      : anchor.closest(".mobile-bar")
        ? "mobile-bar"
        : "inline";
    trackWhatsAppClick({
      url: anchor.href,
      text: anchor.textContent?.trim() ?? "",
      location,
    });
  };
  document.addEventListener("click", onClick);

  return () => {
    window.removeEventListener(CONSENT_CHANGED_EVENT, applyConsent);
    document.removeEventListener("click", onClick);
  };
}
