import Link from "next/link";
import { Breadcrumb } from "@/app/components/Breadcrumb";
import { buildMetadata } from "@/app/lib/seo";
import { WhatsAppIcon } from "@/app/components/icons";
import { waLink, waMessages } from "@/content/site";

export const metadata = buildMetadata({
  title: "Thank You",
  description: "Your enquiry is on its way — a person from the editorial team will read it and reply.",
  path: "/thank-you",
  // A confirmation page should never appear in search results.
  robots: { index: false, follow: false },
});

export default function ThankYouPage() {
  return (
    <main id="main">
      {/* ================= PAGE HERO ================= */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Contact", href: "/contact" }, { label: "Thank You" }]} />
          <p className="kicker">Enquiry Received</p>
          <h1>Thank You — Your Message Is on Its Way.</h1>
          <p className="lede">
            A person from the editorial team will read it and reply to the
            email address you gave. Curiosity, feedback and corrections all
            travel first class here.
          </p>
        </div>
      </section>

      {/* ================= WHAT HAPPENS NEXT ================= */}
      <section className="section bridge-from-dark" aria-labelledby="thanks-title">
        <div className="container">
          <div className="thanks">
            <div className="thanks-mark">
              <svg
                className="icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 6.5 9.5 17 4 11.5" />
              </svg>
            </div>
            <div
              className="section-head section-head--center"
              style={{ marginBottom: 0 }}
            >
              <h2
                id="thanks-title"
                style={{ fontSize: "clamp(1.6rem,1.2rem+1.8vw,2.1rem)" }}
              >
                Your enquiry has been received.
              </h2>
              <p className="lede lede--center">
                While you wait, here is where most readers go next.
              </p>
            </div>
            <div className="thanks-actions">
              <Link className="btn btn--primary btn--lg" href="/knowledge-centre">
                Keep Reading
              </Link>
              <a
                className="btn btn--outline btn--lg"
                href={waLink(waMessages.thankYou)}
                target="_blank"
                rel="noopener"
              >
                <WhatsAppIcon />
                Continue on WhatsApp
              </a>
            </div>
            <div className="thanks-next">
              <h3>What happens next</h3>
              <ul className="check-list">
                <li>
                  <span>
                    Your message lands with the editorial team — a person, not
                    an auto-responder.
                  </span>
                </li>
                <li>
                  <span>
                    If you asked about a programme or the community, the reply
                    will include where to start.
                  </span>
                </li>
                <li>
                  <span>
                    Spotted something to correct? Thank you — we publish
                    corrections openly.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
