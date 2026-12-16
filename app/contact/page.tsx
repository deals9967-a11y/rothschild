import type { Metadata } from "next";
import Link from "next/link";
import { WhatsAppIcon } from "@/app/components/icons";
import { waLink, waMessages } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Make an enquiry — questions about content, programmes or the community, answered by a person.",
};

export default function ContactPage() {
  return (
    <main id="main">
      {/* ================= PAGE HERO ================= */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="crumb-sep">/</span>
            <span aria-current="page">Contact</span>
          </nav>
          <p className="kicker">Contact</p>
          <h1>Make an Enquiry</h1>
          <p className="lede">
            Questions about our content, programmes or community — write to us
            here, or chat on WhatsApp. Whichever you prefer, a person reads it.
          </p>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section className="section bridge-from-dark" aria-label="Contact form">
        <div className="container contact-grid">
          {/* Connection phase: replace action with the live enquiry endpoint
              (server action or form service). Until then the form navigates
              to the thank-you page, exactly as the approved mockup does. */}
          <form
            className="form-grid"
            action="/thank-you"
            method="get"
            aria-label="Enquiry form"
          >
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
                placeholder="e.g. Maria Larsen"
              />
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
                placeholder="you@example.com"
              />
            </div>
            <div className="form-field form-field--full">
              <label className="form-label" htmlFor="cf-topic">
                What is your enquiry about?
              </label>
              <select className="form-select" id="cf-topic" name="topic">
                <option value="general">General question</option>
                <option value="programmes">Educational programmes</option>
                <option value="community">Joining the community</option>
                <option value="content">Feedback on an article</option>
                <option value="correction">
                  A correction or source question
                </option>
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
                placeholder="Tell us what you are curious about — or what you would like to see next on the site."
              />
            </div>
            <div className="form-check">
              <input id="cf-consent" type="checkbox" name="consent" required />
              <label htmlFor="cf-consent">
                I agree that my details are used only to answer this enquiry,
                as described in the{" "}
                <Link className="link-inline" href="/privacy">
                  Privacy Policy
                </Link>
                . <span className="req">*</span>
              </label>
            </div>
            <div className="form-actions">
              <button className="btn btn--primary btn--lg" type="submit">
                Send Enquiry
              </button>
              <p className="form-note">
                No mailing lists, no spam — one reply from a person, then your
                details rest until you write again.
              </p>
            </div>
          </form>

          <aside className="contact-aside">
            <div className="wa-card">
              <h3>
                <WhatsAppIcon /> Prefer WhatsApp?
              </h3>
              <p>
                The fastest way to reach us — and the easiest way to keep the
                conversation going. Tap below and your message arrives
                pre-written.
              </p>
              <a
                className="btn btn--wa btn--lg"
                href={waLink(waMessages.contact)}
                target="_blank"
                rel="noopener"
              >
                <WhatsAppIcon />
                Chat on WhatsApp
              </a>
            </div>
            <ul className="expect-list">
              <li>
                <svg
                  className="icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6.5 9.5 17 4 11.5" />
                </svg>
                <span>
                  <strong>A human reply.</strong> Messages are read and
                  answered by the editorial team — not a bot, not a sales
                  script.
                </span>
              </li>
              <li>
                <svg
                  className="icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3.5l6.8 2.6v5.2c0 4.1-2.8 7.3-6.8 9.4-4-2.1-6.8-5.3-6.8-9.4V6.1z" />
                  <path d="m9.2 11.8 2 2 3.6-3.8" />
                </svg>
                <span>
                  <strong>Your data respected.</strong> We use your details to
                  answer you, nothing more — see the{" "}
                  <Link className="link-inline" href="/privacy">
                    Privacy Policy
                  </Link>
                  .
                </span>
              </li>
              <li>
                <svg
                  className="icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4.5 4.5h15v15h-15z" />
                  <path d="M4.5 9h15" />
                  <path d="M9 9v10.5" />
                </svg>
                <span>
                  <strong>No follow-up pressure.</strong> Ask one question or
                  fifty; enrol in nothing; leave whenever you like.
                </span>
              </li>
            </ul>
          </aside>
        </div>
      </section>
    </main>
  );
}
