"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  OPEN_COOKIE_SETTINGS_EVENT,
  readConsent,
  writeConsent,
} from "@/app/lib/consent";

/**
 * Cookie consent banner — shown ~600 ms after load until the visitor
 * decides; the decision persists in localStorage. "Cookie Settings" in
 * the footer re-opens it via a custom event.
 */
export function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (readConsent() !== null) return;
    const timer = window.setTimeout(() => setOpen(true), 600);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("cookie-open", open);
    return () => document.body.classList.remove("cookie-open");
  }, [open]);

  useEffect(() => {
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, reopen);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, reopen);
  }, []);

  const decide = useCallback((value: "accepted" | "rejected") => {
    /* writeConsent stores the choice and fires CONSENT_CHANGED_EVENT —
       the analytics loader (app/lib/analytics.ts) updates GA4 Consent
       Mode v2 immediately, no reload needed. */
    writeConsent(value);
    setOpen(false);
  }, []);

  if (!open) return null;

  return (
    <div
      className="cookie-banner is-open"
      role="dialog"
      aria-modal="false"
      aria-label="Cookie preferences"
    >
      <p>
        <strong>Cookies on this site.</strong> We use essential cookies to run
        the site and, only with your consent, analytics cookies. You can change
        your choice at any time.{" "}
        <Link className="link-inline" href="/cookies">
          Cookie Policy
        </Link>
        .
      </p>
      <div className="cookie-actions">
        <button
          type="button"
          className="btn btn--sm btn--cookie-accept"
          onClick={() => decide("accepted")}
        >
          Accept all cookies
        </button>
        <button
          type="button"
          className="btn btn--sm btn--cookie-reject"
          onClick={() => decide("rejected")}
        >
          Reject non-essential
        </button>
      </div>
    </div>
  );
}
