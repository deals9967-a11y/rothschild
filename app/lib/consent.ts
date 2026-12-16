/* ==========================================================================
   Cookie consent — shared client-side storage helpers.
   app/lib/consent.ts

   Phase 1 (implementation): stores the visitor's banner decision so the
   banner is shown once. Phase 2 (connection): the same value gates
   GA4 loading via Consent Mode v2 — gtag() consent defaults will read
   from here, so no component changes are needed later.
   ========================================================================== */

export const CONSENT_STORAGE_KEY = "rb-cookie-consent";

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
  } catch {
    /* storage unavailable (private mode) — banner simply re-appears */
  }
}

/** Event fired by the footer "Cookie Settings" button. */
export const OPEN_COOKIE_SETTINGS_EVENT = "rb:open-cookie-settings";
