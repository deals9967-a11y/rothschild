/* ==========================================================================
   ANALYTICS — GA4 loading with Consent Mode v2 + conversion events.
   app/lib/analytics.ts

   Measurement ID comes from NEXT_PUBLIC_GA_MEASUREMENT_ID (unset on
   preview builds → nothing loads, zero requests). A Google Tag Manager
   container id can additionally be enabled from the dashboard; when it
   is, the event layer below runs in GTM-only mode too, so the
   advertising specialist can fire conversion tags off the same events.

   Consent flow (Nordic + EU audience):
   1. Every Google tag boots with all consent types DENIED — the default
      is pushed by an inline script in the document <head> (app/components/
      ConsentDefaultsScript.tsx), before gtag.js or GTM can load.
   2. The cookie banner's decision is applied — "analytics" grants
      analytics_storage, "marketing" grants ad_storage / ad_user_data /
      ad_personalization. Everything stays denied until the visitor says
      otherwise.
   3. CONSENT_CHANGED_EVENT (app/lib/consent.ts) updates the consent
      state live — withdrawing is as easy as giving.

   Conversion events — which content leads to conversations:
   - whatsapp_click  { link_url (carries the pre-filled section context),
                      link_text, location: float | mobile-bar | inline }
   - contact_form_submit { topic, origin }
   - article_read_75 { slug }

   GTM compatibility: events are pushed as gtag() commands on the shared
   dataLayer. gtag.js and Google Tag Manager are built on the same
   infrastructure, so a GTM container on the page sees every gtag() event
   — the specialist creates a Custom Event trigger with the same name
   (e.g. whatsapp_click) and no website change is needed.
   ========================================================================== */

import { CONSENT_CHANGED_EVENT, readConsent, type ConsentValue } from "./consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** The GA4 Measurement ID (G-…), or null when analytics is not configured. */
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? null;

/* True once the event layer is live (set by initAnalytics). Events are
   user-interaction driven (clicks, scrolls, submits), so they always fire
   after the loader component has booted GA4 and/or GTM. */
let trackingActive = false;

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
  if (typeof window === "undefined" || !trackingActive) return;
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

/** Translate the banner decision into Consent Mode v2 signals. */
function consentSignals(value: ConsentValue) {
  return {
    analytics_storage: value.analytics ? "granted" : "denied",
    ad_storage: value.marketing ? "granted" : "denied",
    ad_user_data: value.marketing ? "granted" : "denied",
    ad_personalization: value.marketing ? "granted" : "denied",
  };
}

/**
 * Boot GA4 and wire the consent listeners. Called once from the GA4
 * component (app/components/GA4.tsx). Runs in three modes:
 * - GA4 + GTM: GA4 boots site-side; GTM (loaded separately) sees the
 *   same events and consent state on the shared dataLayer.
 * - GA4 only: today's default.
 * - GTM only: the event layer below keeps working so GTM triggers fire;
 *   no GA4 config is pushed (the specialist manages their own tags).
 */
export function initAnalytics(gtmId?: string | null): () => void {
  const gaId = GA_MEASUREMENT_ID;
  if (typeof window === "undefined") return () => {};
  if (!gaId && !gtmId) return () => {};
  trackingActive = true; /* the event layer serves GA4 and GTM alike */

  /* GA4 configuration (skipped in GTM-only mode). Consent defaults are
     already in place — the inline <head> script ran before this. */
  if (gaId) {
    /* Idempotent: React StrictMode (dev) runs effects twice — push the
       config and load the library only once. */
    const configured = (window.dataLayer ?? []).some(
      (item) => typeof item === "object" && item !== null && (item as unknown[])[0] === "config",
    );
    if (!configured) {
      push("js", new Date());
      push("config", gaId, { anonymize_ip: true });

      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
      document.head.appendChild(script);
    }
  }

  const applyConsent = () => {
    const decision = readConsent() ?? { analytics: false, marketing: false };
    push("consent", "update", consentSignals(decision));
  };
  applyConsent(); // stored decision (first visit: all denied)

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
