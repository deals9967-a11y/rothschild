"use client";

import { OPEN_COOKIE_SETTINGS_EVENT } from "@/app/lib/consent";

/**
 * Footer "Cookie Settings" button — re-opens the consent banner
 * (mockup: data-cookie-open; production: custom event).
 */
export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() =>
        window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT))
      }
    >
      Cookie Settings
    </button>
  );
}
