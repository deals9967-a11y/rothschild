"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  ACCEPT_ALL,
  OPEN_COOKIE_SETTINGS_EVENT,
  REJECT_ALL,
  readConsent,
  writeConsent,
  type ConsentValue,
} from "@/app/lib/consent";

/**
 * Cookie consent banner — shown ~600 ms after load until the visitor
 * decides; the decision persists in localStorage. "Cookie Settings" in
 * the footer re-opens it via a custom event.
 *
 * Two choices only — no granular picker:
 * - Accept all  → analytics + marketing cookies (everything)
 * - Reject all  → nothing optional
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

  const decide = useCallback((value: ConsentValue) => {
    /* writeConsent stores the choice and fires CONSENT_CHANGED_EVENT —
       the analytics loader (app/lib/analytics.ts) updates Google
       Consent Mode v2 immediately, no reload needed. */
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
      <div className="cookie-copy">
        <p>
          <strong>Cookies on this site.</strong> We use essential cookies to run
          the site. With your consent we also use analytics cookies to understand
          how the site is used, and — only while we run advertising — marketing
          cookies to measure whether our ads work. Your choice, any time.{" "}
          <Link className="link-inline" href="/cookies">
            Cookie Policy
          </Link>
          .
        </p>
      </div>

      <div className="cookie-actions">
        <button
          type="button"
          className="btn btn--sm btn--cookie-accept"
          onClick={() => decide(ACCEPT_ALL)}
        >
          Accept all
        </button>
        <button
          type="button"
          className="btn btn--sm btn--cookie-reject"
          onClick={() => decide(REJECT_ALL)}
        >
          Reject optional
        </button>
      </div>
    </div>
  );
}
