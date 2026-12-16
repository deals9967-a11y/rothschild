import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Educational Disclaimer",
  description:
    "Independence from the Rothschild family, the limits of educational content, and how we treat myths and sources.",
};

export default function DisclaimerPage() {
  return (
    <main id="main">
      {/* ================= PAGE HERO ================= */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="crumb-sep">/</span>
            <span aria-current="page">Educational Disclaimer</span>
          </nav>
          <p className="kicker">Legal</p>
          <h1>Educational Disclaimer</h1>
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
                <a href="#ds-1">
                  <span className="legal-toc-num">1</span>Independence
                </a>
                <a href="#ds-2">
                  <span className="legal-toc-num">2</span>Education, not advice
                </a>
                <a href="#ds-3">
                  <span className="legal-toc-num">3</span>History & sources
                </a>
                <a href="#ds-4">
                  <span className="legal-toc-num">4</span>Conspiracy theories &
                  sensitive subjects
                </a>
                <a href="#ds-5">
                  <span className="legal-toc-num">5</span>External links &
                  images
                </a>
              </nav>
            </aside>
            <div className="legal-body">
              <h2 id="ds-1">1. Independence</h2>

              <p>
                Rothschild Brotherhood is an independent educational
                initiative. We are not affiliated with, endorsed by, sponsored
                by or connected to the Rothschild family, Rothschild & Co, or
                any family business, foundation or estate. Nothing on this
                site represents or speaks for them. See our <Link className="link-inline" href="/transparency">Transparency page</Link>.
              </p>
              <h2 id="ds-2">2. Education, not advice</h2>

              <p>
                All content — including financial literacy, entrepreneurship
                and personal development material — is published for general
                educational purposes only. It is not financial, investment,
                legal, accounting, tax or professional advice, and it does not
                consider your circumstances. Always consult an appropriately
                licensed professional before acting.
              </p>
              <h2 id="ds-3">3. History & sources</h2>

              <p>
                Historical articles are anchored to published scholarship and
                archival records, and we label legends as legends. But history
                is a living discipline: sources can be reinterpreted, and errors
                can survive for years. We correct confirmed errors openly —
                please <Link className="link-inline" href="/contact">send corrections</Link>.
              </p>
              <h2 id="ds-4">4. Conspiracy theories & sensitive subjects</h2>

              <p>
                Our archive necessarily discusses antisemitic conspiracy
                theories — to document and dismantle them. Their appearance on
                this site is analysis and condemnation, never endorsement.
                Hatred has no home here.
              </p>
              <h2 id="ds-5">5. External links & images</h2>

              <p>
                Links lead to third-party sites we do not control. Historical
                images come from public-domain and freely licensed collections
                and are credited; their use does not imply any relationship
                with the people or institutions depicted.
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
