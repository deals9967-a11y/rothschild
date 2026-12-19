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
 * Choices:
 * - Accept all  → analytics + marketing
 * - Reject all  → nothing optional
 * - Choose      → independent Analytics and Marketing switches
 */
export function CookieBanner() {
  const [open, setOpen] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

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
    const reopen = () => {
      const current = readConsent();
      if (current) {
        setAnalytics(current.analytics);
        setMarketing(current.marketing);
      }
      setCustomizing(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, reopen);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, reopen);
  }, []);

  const decide = useCallback((value: ConsentValue) => {
    /* writeConsent stores the choice and fires CONSENT_CHANGED_EVENT —
       the analytics loader (app/lib/analytics.ts) updates Google
       Consent Mode v2 immediately, no reload needed. */
    writeConsent(value);
    setOpen(false);
    setCustomizing(false);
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

        {customizing && (
          <div className="cookie-choices" role="group" aria-label="Cookie categories">
            <label className="cookie-choice">
              <input
                type="checkbox"
                checked={analytics}
                onChange={(event) => setAnalytics(event.target.checked)}
              />
              <span>
                <strong>Analytics</strong>
                Aggregated statistics (Google Analytics) — which pages are
                read and what leads to conversations. IP addresses are
                anonymised.
              </span>
            </label>
            <label className="cookie-choice">
              <input
                type="checkbox"
                checked={marketing}
                onChange={(event) => setMarketing(event.target.checked)}
              />
              <span>
                <strong>Marketing</strong>
                Advertising cookies (Google Ads) — used only to measure and
                improve our own campaigns, never to follow you elsewhere.
              </span>
            </label>
            <p className="cookie-choice-note">
              Essential cookies keep running — the site cannot work without them.
            </p>
          </div>
        )}
      </div>

      <div className="cookie-actions">
        {customizing ? (
          <>
            <button
              type="button"
              className="btn btn--sm btn--cookie-accept"
              onClick={() => decide({ analytics, marketing })}
            >
              Save my choices
            </button>
            <button
              type="button"
              className="btn btn--sm btn--cookie-accept"
              onClick={() => decide(ACCEPT_ALL)}
            >
              Accept all
            </button>
          </>
        ) : (
          <>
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
            <button
              type="button"
              className="btn btn--sm btn--cookie-choose"
              onClick={() => setCustomizing(true)}
            >
              Choose…
            </button>
          </>
        )}
      </div>
    </div>
  );
}
