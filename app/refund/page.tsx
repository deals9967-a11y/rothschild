import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "Everything is free today — and any future paid offering will publish its terms before charging anything.",
};

export default function RefundPage() {
  return (
    <main id="main">
      {/* ================= PAGE HERO ================= */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="crumb-sep">/</span>
            <span aria-current="page">Refund Policy</span>
          </nav>
          <p className="kicker">Legal</p>
          <h1>Refund Policy</h1>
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
                <a href="#rf-1">
                  <span className="legal-toc-num">1</span>Our current position:
                  no payments, no refunds needed
                </a>
                <a href="#rf-2">
                  <span className="legal-toc-num">2</span>If paid membership is
                  ever introduced
                </a>
                <a href="#rf-3">
                  <span className="legal-toc-num">3</span>Why publish a refund
                  policy with nothing to refund?
                </a>
              </nav>
            </aside>
            <div className="legal-body">
              <h2 id="rf-1">
                1. Our current position: no payments, no refunds needed
              </h2>

              <p>
                Today, everything on Rothschild Brotherhood is free: articles,
                the community and our educational programmes during the
                founding phase. There is nothing to refund because there is
                nothing to pay.
              </p>
              <h2 id="rf-2">2. If paid membership is ever introduced</h2>

              <p>
                We may introduce paid membership or paid programme features in
                the future. If and when that happens:
              </p>
              <ul>
                <li>
                  Every price, condition, renewal term, cancellation procedure
                  and refund rule will be published <strong>before</strong> any
                  payment is taken.
                </li>
                <li>
                  Any refund promise will meet or exceed your statutory
                  consumer rights in your country of residence.
                </li>
                <li>
                  Consumers in the EU/EEA and the United Kingdom will benefit
                  from the statutory 14-day withdrawal rights where applicable;
                  US and other customers will receive the published policy
                  terms, which will be no less favourable than applicable law.
                </li>
              </ul>
              <h2 id="rf-3">
                3. Why publish a refund policy with nothing to refund?
              </h2>

              <p>
                Because trust is our entire model. You should know how we will
                treat your money <em>before</em> we ever ask for any. This page
                will be updated — with real terms, published in advance — if
                and when anything on the site carries a price.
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
