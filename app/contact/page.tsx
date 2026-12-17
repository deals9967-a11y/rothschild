import Link from "next/link";
import { Breadcrumb } from "@/app/components/Breadcrumb";
import { WhatsAppIcon } from "@/app/components/icons";
import { buildMetadata } from "@/app/lib/seo";
import { ContactForm } from "./ContactForm";
import { waLink, waMessages } from "@/content/site";

export const metadata = buildMetadata({
  title: "Contact",
  description:
    "Make an enquiry — questions about content, programmes or the community, answered by a person.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main id="main">
      {/* ================= PAGE HERO ================= */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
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
          {/* The enquiry posts to the server action (app/contact/actions.ts):
              validated, spam-checked, delivered by email to the owner with
              the section origin in the subject — see GO-LIVE-GUIDE.md. */}
          <ContactForm />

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
