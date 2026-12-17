/* ==========================================================================
   Cookie consent — shared client-side storage helpers.
   app/lib/consent.ts

   The visitor's banner decision is stored here; the analytics loader
   (app/lib/analytics.ts) reads it to gate GA4 via Consent Mode v2, and
   listens for CONSENT_CHANGED_EVENT so a changed decision takes effect
   immediately — no reload needed.
   ========================================================================== */

export const CONSENT_STORAGE_KEY = "rb-cookie-consent";

/** Fired by the banner whenever the visitor accepts or rejects. */
export const CONSENT_CHANGED_EVENT = "rb:consent-changed";

export type ConsentValue = "accepted" | "rejected";

export function readConsent(): ConsentValue | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return value === "accepted" || value === "rejected" ? value : null;
  } catch {
    return null;
  }
}

export function writeConsent(value: ConsentValue): void {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
    window.dispatchEvent(new CustomEvent(CONSENT_CHANGED_EVENT, { detail: value }));
  } catch {
    /* storage unavailable (private mode) — banner simply re-appears */
  }
}

/** Event fired by the footer "Cookie Settings" button. */
export const OPEN_COOKIE_SETTINGS_EVENT = "rb:open-cookie-settings";
