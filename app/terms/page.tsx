import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The terms that apply when you use the Rothschild Brotherhood website.",
};

export default function TermsPage() {
  return (
    <main id="main">
      {/* ================= PAGE HERO ================= */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="crumb-sep">/</span>
            <span aria-current="page">Terms & Conditions</span>
          </nav>
          <p className="kicker">Legal</p>
          <h1>Terms & Conditions</h1>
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
                <a href="#tc-1">
                  <span className="legal-toc-num">1</span>Acceptance of these
                  terms
                </a>
                <a href="#tc-2">
                  <span className="legal-toc-num">2</span>Educational purpose —
                  and its limits
                </a>
                <a href="#tc-3">
                  <span className="legal-toc-num">3</span>Intellectual property
                </a>
                <a href="#tc-4">
                  <span className="legal-toc-num">4</span>Acceptable use
                </a>
                <a href="#tc-5">
                  <span className="legal-toc-num">5</span>No warranty &
                  limitation of liability
                </a>
                <a href="#tc-6">
                  <span className="legal-toc-num">6</span>Governing law note
                </a>
              </nav>
            </aside>
            <div className="legal-body">
              <h2 id="tc-1">1. Acceptance of these terms</h2>

              <p>
                By using this website you agree to these Terms & Conditions. If
                you do not agree, please stop using the site. These terms apply
                to the website content; community and programme participation
                may have additional, clearly published rules.
              </p>
              <h2 id="tc-2">2. Educational purpose — and its limits</h2>

              <p>
                Everything on this site is published for general education.
                Nothing on it is financial, investment, legal, accounting or
                tax advice, and it never takes your personal circumstances into
                account. Always consult a licensed professional before making
                financial or legal decisions. See our full <Link className="link-inline" href="/disclaimer">Educational Disclaimer</Link>.
              </p>
              <h2 id="tc-3">3. Intellectual property</h2>

              <p>
                Original articles, exercises and page designs are the property
                of Rothschild Brotherhood and may not be republished
                commercially without written permission. Quoting us with a link
                is welcome. Historical images remain subject to their own
                public-domain or free licences, credited in our image records;
                third-party names and marks belong to their owners and are used
                referentially, not as endorsement.
              </p>
              <h2 id="tc-4">4. Acceptable use</h2>

              <ul>
                <li>
                  Do not use the site or community to promote investments,
                  schemes or personal businesses.
                </li>
                <li>Do not scrape, mirror or resell the content.</li>
                <li>
                  Do not impersonate others or post unlawful, hateful or
                  harassing material.
                </li>
                <li>
                  Contributions you post in the community remain yours, but
                  you grant us a non-exclusive right to display them in the
                  community space.
                </li>
              </ul>
              <h2 id="tc-5">5. No warranty & limitation of liability</h2>

              <p>
                The site is provided “as is”. We work hard for accuracy — and
                correct errors openly — but we do not guarantee that content is
                complete, current or fit for any particular purpose. To the
                maximum extent permitted by law, our liability for any claim
                arising from use of the site is limited as permitted by
                applicable consumer-protection law, which these terms never
                override.
              </p>
              <h2 id="tc-6">6. Governing law note</h2>

              <p>
                Our readers are spread across the United States, Sweden,
                Norway, Denmark and beyond. These terms do not remove any
                protection your local consumer law gives you, and nothing here
                limits statutory rights that cannot be limited.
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
