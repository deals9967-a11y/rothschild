import Link from "next/link";
import { WhatsAppIcon } from "@/app/components/icons";
import { waLink, waMessages } from "@/content/site";

/** Branded 404 — keeps lost visitors inside the site (design language,
 *  main destinations, WhatsApp fallback). Renders in the root layout. */
export default function NotFound() {
  return (
    <main id="main">
      {/* ================= 404 HERO ================= */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <p className="kicker">404 — Page Not Found</p>
          <h1>This page has moved on.</h1>
          <p className="lede">
            The address you followed no longer exists — but every part of the
            library is still open. Here are the doors most readers use.
          </p>
        </div>
      </section>

      {/* ================= WHERE TO GO ================= */}
      <section className="section bridge-from-dark" aria-labelledby="notfound-title">
        <div className="container">
          <div className="section-head section-head--center">
            <p className="kicker">Continue</p>
            <h2 id="notfound-title">Pick up where you meant to be</h2>
            <p className="lede lede--center">
              Or write to us — a person answers, whatever the question.
            </p>
          </div>
          <div className="cta-actions">
            <Link className="btn btn--primary btn--lg" href="/">
              Back to the home page
            </Link>
            <Link className="btn btn--outline btn--lg" href="/knowledge-centre">
              Browse the Knowledge Centre
            </Link>
            <a
              className="btn btn--outline btn--lg"
              href={waLink(waMessages.contact)}
              target="_blank"
              rel="noopener"
            >
              <WhatsAppIcon />
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
