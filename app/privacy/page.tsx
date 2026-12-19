import Link from "next/link";
import { Breadcrumb } from "@/app/components/Breadcrumb";
import { buildMetadata } from "@/app/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How we handle personal information on Rothschild Brotherhood, in plain language.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <main id="main">
      {/* ================= PAGE HERO ================= */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
          <p className="kicker">Legal</p>
          <h1>Privacy Policy</h1>
          <p
            className="legal-meta"
            style={{
              color: "rgba(247,243,232,.7)",
              fontSize: ".85rem",
              marginTop: "6px",
            }}
          >
            Last updated: December 2026 · Written in plain language on purpose
          </p>
        </div>
      </section>

      {/* ================= BODY ================= */}
      <section className="section bridge-from-dark" aria-label="Policy text">
        <div className="container">
          <div className="legal-grid">
            <aside>
              <nav className="legal-toc" aria-label="Contents">
                <p className="side-nav-title">Contents</p>
                <a href="#pp-1">
                  <span className="legal-toc-num">1</span>Who we are
                </a>
                <a href="#pp-2">
                  <span className="legal-toc-num">2</span>What we collect
                </a>
                <a href="#pp-3">
                  <span className="legal-toc-num">3</span>Why we use it (the
                  legal basis)
                </a>
                <a href="#pp-4">
                  <span className="legal-toc-num">4</span>How long we keep it
                </a>
                <a href="#pp-5">
                  <span className="legal-toc-num">5</span>Your rights
                </a>
                <a href="#pp-6">
                  <span className="legal-toc-num">6</span>Where data lives &
                  who sees it
                </a>
                <a href="#pp-7">
                  <span className="legal-toc-num">7</span>Children
                </a>
                <a href="#pp-8">
                  <span className="legal-toc-num">8</span>Changes to this policy
                </a>
              </nav>
            </aside>
            <div className="legal-body">
              <h2 id="pp-1">1. Who we are</h2>

              <p>
                This Privacy Policy explains how Rothschild Brotherhood
                (“we”, “us”) handles personal information when you use our
                website, submit an enquiry, or contact us through WhatsApp. We
                keep this page in plain language; where the law requires exact
                terms, we say so plainly too.
              </p>
              <h2 id="pp-2">2. What we collect</h2>

              <ul>
                <li>
                  <strong>Enquiry form data</strong> — the name, email address,
                  topic and message you choose to send us. We use it only to
                  answer you.
                </li>
                <li>
                  <strong>WhatsApp message data</strong> — when you contact us
                  on WhatsApp, we see what you send us there, handled under
                  this policy alongside WhatsApp’s own terms.
                </li>
                <li>
                  <strong>Technical basics</strong> — essential cookies that
                  make the site work, and (only if you consent) anonymised
                  analytics that help us understand which articles are read,
                  plus — separately and only if you consent — advertising
                  cookies used to measure campaigns we run (see the{" "}
                  <Link className="link-inline" href="/cookies">Cookie
                  Policy</Link>).
                </li>
              </ul>
              <p>
                We do not collect sensitive categories of personal data and we
                do not sell data. Advertising cookies load only with your
                separate marketing consent and only to measure our own
                campaigns.
              </p>
              <h2 id="pp-3">3. Why we use it (the legal basis)</h2>

              <p>
                We use your enquiry details to respond to you — because you
                asked us to (GDPR: performance of a request; where applicable
                under US state laws: the business purpose of responding to your
                inquiry). Analytics and advertising cookies both run only with
                your consent, which you can give or refuse — independently —
                in the cookie banner without affecting your access to the
                site.
              </p>
              <h2 id="pp-4">4. How long we keep it</h2>

              <p>
                Enquiry correspondence is kept only as long as needed to
                handle your question, and then deleted on a regular schedule.
                Aggregated, anonymised statistics may be kept longer — they
                contain no personal identifiers.
              </p>
              <h2 id="pp-5">5. Your rights</h2>

              <p>
                Depending on where you live (including under the EU GDPR and
                the California Consumer Privacy Act), you may have the right to
                know what personal data we hold about you, to receive a copy,
                to have it corrected or deleted, and to object to or restrict
                processing. To exercise any of these rights, <Link className="link-inline" href="/contact">contact us</Link> —
                we will confirm your identity and respond within the statutory
                deadlines.
              </p>
              <h2 id="pp-6">6. Where data lives & who sees it</h2>

              <p>
                Our systems and communication tools may be operated by service
                providers (for as email and hosting platforms) under contract
                to process data only on our instructions. We do not transfer
                your enquiry data for marketing, profiling or sale — to
                anyone.
              </p>
              <h2 id="pp-7">7. Children</h2>

              <p>
                The site is written for a general audience and not directed at
                children under 13 (16 in the EEA). We do not knowingly collect
                data from children. If you believe a child has sent us an
                enquiry, write to us and we will delete it.
              </p>
              <h2 id="pp-8">8. Changes to this policy</h2>

              <p>
                If this policy changes, the new version appears on this page
                with a new “last updated” date. Material changes that affect
                your rights will be described in the text — we do not change
                the deal in the dark.
              </p>
              <p
                style={{
                  marginTop: "2.4rem",
                  paddingTop: "1.4em",
                  borderTop: "1px solid var(--line)",
                  fontSize: ".88rem",
                  color: "var(--grey)",
                }}
              >
                Questions about this policy? <Link className="link-inline" href="/contact">Contact us</Link> — or read
                our <Link className="link-inline" href="/transparency">Transparency page</Link> for the wider picture.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
