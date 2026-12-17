"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { submitEnquiry } from "./actions";
import { initialContactState } from "./state";
import { trackFormSubmit } from "@/app/lib/analytics";
import { waLink, waMessages } from "@/content/site";

/* Honeypot — hidden by CSS (./ContactForm.css); bots fill it, humans
   never see it. */
import "./ContactForm.css";

/** The page/section the enquiry started from (?from= or the referrer path). */
function readOrigin(): string {
  const params = new URLSearchParams(window.location.search);
  const from = params.get("from");
  if (from) return from;
  if (document.referrer) {
    try {
      const referrer = new URL(document.referrer);
      if (referrer.origin === window.location.origin) return referrer.pathname;
    } catch {
      /* external or odd referrer — fall through */
    }
  }
  return "direct";
}

/**
 * Enquiry form — posts to the server action (app/contact/actions.ts).
 * Shows inline field errors, a pending state on the submit button, and a
 * general error box with the WhatsApp fallback when the email service is
 * unavailable. Works without JavaScript: the action redirects to the
 * thank-you page on its own.
 *
 * origin: the section the visitor came from (referrer path, or ?from=).
 * It reaches the owner in the email subject and the GA4 event, so every
 * enquiry carries its context — same principle as the WhatsApp messages.
 */
export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitEnquiry, initialContactState);
  const mountedAtRef = useRef<HTMLInputElement>(null);
  const originRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    /* Sync browser-only values into the hidden fields (external system,
       not React state). The time stamp powers the server-side time trap. */
    if (mountedAtRef.current) mountedAtRef.current.value = String(Date.now());
    if (originRef.current) originRef.current.value = readOrigin();
  }, []);

  return (
    <form
      className="form-grid"
      action={formAction}
      aria-label="Enquiry form"
      onSubmit={(event) => {
        /* Fires only when browser validation passed (the submit event is
           blocked otherwise). topic + origin land in GA4 for reporting. */
        const form = event.currentTarget;
        const topic = (form.elements.namedItem("topic") as HTMLSelectElement).value;
        const origin = (form.elements.namedItem("origin") as HTMLInputElement).value;
        trackFormSubmit({ topic, origin });
      }}
    >
      {/* Honeypot + time trap + origin — filled by the client, read by the action */}
      <input type="text" name="website" className="hp-field" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <input ref={mountedAtRef} type="hidden" name="t" defaultValue="" />
      <input ref={originRef} type="hidden" name="origin" defaultValue="direct" />

      <div className="form-field">
        <label className="form-label" htmlFor="cf-name">
          Your name <span className="req">*</span>
        </label>
        <input
          className="form-input"
          id="cf-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          minLength={2}
          maxLength={80}
          placeholder="e.g. Maria Larsen"
          aria-invalid={Boolean(state.errors.name)}
          aria-describedby={state.errors.name ? "cf-name-error" : undefined}
        />
        {state.errors.name && (
          <p className="form-error" id="cf-name-error" role="alert">
            {state.errors.name}
          </p>
        )}
      </div>

      <div className="form-field">
        <label className="form-label" htmlFor="cf-email">
          Email address <span className="req">*</span>
        </label>
        <input
          className="form-input"
          id="cf-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          placeholder="you@example.com"
          aria-invalid={Boolean(state.errors.email)}
          aria-describedby={state.errors.email ? "cf-email-error" : undefined}
        />
        {state.errors.email && (
          <p className="form-error" id="cf-email-error" role="alert">
            {state.errors.email}
          </p>
        )}
      </div>

      <div className="form-field form-field--full">
        <label className="form-label" htmlFor="cf-topic">
          What is your enquiry about?
        </label>
        <select className="form-select" id="cf-topic" name="topic" defaultValue="general">
          <option value="general">General question</option>
          <option value="programmes">Educational programmes</option>
          <option value="community">Joining the community</option>
          <option value="content">Feedback on an article</option>
          <option value="correction">A correction or source question</option>
          <option value="other">Something else</option>
        </select>
      </div>

      <div className="form-field form-field--full">
        <label className="form-label" htmlFor="cf-message">
          Your message <span className="req">*</span>
        </label>
        <textarea
          className="form-textarea"
          id="cf-message"
          name="message"
          required
          minLength={10}
          maxLength={5000}
          placeholder="Tell us what you are curious about — or what you would like to see next on the site."
          aria-invalid={Boolean(state.errors.message)}
          aria-describedby={state.errors.message ? "cf-message-error" : undefined}
        />
        {state.errors.message && (
          <p className="form-error" id="cf-message-error" role="alert">
            {state.errors.message}
          </p>
        )}
      </div>

      <div className="form-field form-field--full">
        <div className="form-check">
          <input id="cf-consent" type="checkbox" name="consent" required />
          <label htmlFor="cf-consent">
            I agree that my details are used only to answer this enquiry, as
            described in the{" "}
            <Link className="link-inline" href="/privacy">
              Privacy Policy
            </Link>
            . <span className="req">*</span>
          </label>
        </div>
        {state.errors.consent && (
          <p className="form-error" role="alert">
            {state.errors.consent}
          </p>
        )}
      </div>

      {state.status === "error" && state.message && (
        <div className="form-alert" role="alert">
          <p>{state.message}</p>
          {state.message.includes("WhatsApp") && (
            <a className="btn btn--wa btn--sm" href={waLink(waMessages.contact)} target="_blank" rel="noopener">
              Message us on WhatsApp
            </a>
          )}
        </div>
      )}

      <div className="form-actions">
        <button className="btn btn--primary btn--lg" type="submit" disabled={pending}>
          {pending ? "Sending…" : "Send Enquiry"}
        </button>
        <p className="form-note">
          No mailing lists, no spam — one reply from a person, then your
          details rest until you write again.
        </p>
      </div>
    </form>
  );
}
