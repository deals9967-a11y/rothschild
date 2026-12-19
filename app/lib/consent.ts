/* ==========================================================================
   Cookie consent — shared client-side storage helpers.
   app/lib/consent.ts

   The visitor's banner decision is stored here in two independent
   categories:
   - analytics → Google Analytics measurement (analytics_storage)
   - marketing → advertising cookies (ad_storage / ad_user_data /
     ad_personalization), used only while the site runs ad campaigns

   The analytics loader (app/lib/analytics.ts) reads the stored choice to
   gate GA4 and Google Tag Manager through Consent Mode v2, and listens
   for CONSENT_CHANGED_EVENT so a changed decision takes effect
   immediately — no reload needed.

   Storage format: localStorage["rb-cookie-consent"] holds a compact
   JSON object {"v":1,"a":…,"m":…}. Visitors who decided before this
   format existed keep working: their legacy "accepted"/"rejected" value
   is read as {analytics: …, marketing: false} — marketing consent is
   never granted retroactively.
   ========================================================================== */

export const CONSENT_STORAGE_KEY = "rb-cookie-consent";

/** Fired by the banner whenever the visitor saves a decision. */
export const CONSENT_CHANGED_EVENT = "rb:consent-changed";

export type ConsentValue = {
  analytics: boolean;
  marketing: boolean;
};

/** The decision that grants everything — "Accept all". */
export const ACCEPT_ALL: ConsentValue = { analytics: true, marketing: true };

/** The decision that grants nothing — "Reject all". */
export const REJECT_ALL: ConsentValue = { analytics: false, marketing: false };

export function readConsent(): ConsentValue | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (value === null) return null;
    if (value === "accepted") return { analytics: true, marketing: false };
    if (value === "rejected") return { analytics: false, marketing: false };
    const parsed = JSON.parse(value) as Record<string, unknown>;
    /* The stored format is compact ({"v":1,"a":…,"m":…}); the verbose
       keys are accepted too, so nothing ever silently reads as null. */
    const analytics =
      typeof parsed.a === "boolean" ? parsed.a
      : typeof parsed.analytics === "boolean" ? parsed.analytics
      : null;
    const marketing =
      typeof parsed.m === "boolean" ? parsed.m
      : typeof parsed.marketing === "boolean" ? parsed.marketing
      : null;
    if (analytics === null || marketing === null) return null;
    return { analytics, marketing };
  } catch {
    return null;
  }
}

/** True once the visitor has made any explicit decision. */
export function consentDecided(): boolean {
  return readConsent() !== null;
}

export function writeConsent(value: ConsentValue): void {
  try {
    window.localStorage.setItem(
      CONSENT_STORAGE_KEY,
      JSON.stringify({ v: 1, a: value.analytics, m: value.marketing }),
    );
    window.dispatchEvent(new CustomEvent(CONSENT_CHANGED_EVENT, { detail: value }));
  } catch {
    /* storage unavailable (private mode) — banner simply re-appears */
  }
}

/** Event fired by the footer "Cookie Settings" button. */
export const OPEN_COOKIE_SETTINGS_EVENT = "rb:open-cookie-settings";
