import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContinueBand } from "@/app/components/ContinueBand";
import { WhatsAppIcon } from "@/app/components/icons";
import { waLink, waMessages } from "@/content/site";

export const metadata: Metadata = {
  title: "Educational Programmes",
  description:
    "Four guided programmes — financial literacy, entrepreneurship, a history reading circle and young leadership. Self-paced and free during the founding phase.",
};

/* ---------------------------------------------------------------------------
   Programmes content (typed, inline — Phase 1 CMS)
   --------------------------------------------------------------------------- */

const programmes = [
  {
    title: "Foundations of Financial Literacy",
    meta: ["8 modules", "·", "Self-paced", "·", "No prerequisites"],
    text: "Budgets, saving, assets, debt, inflation and compounding — the full learning path, in order, with worked examples and a weekly exercise.",
    cta: "View the syllabus",
    href: "/financial-literacy",
    src: "/images/unsplash-1554224155-6726b3ff858f.jpg",
    alt: "Calculator and financial worksheets on a desk",
    width: 1200,
    height: 800,
  },
  {
    title: "The Entrepreneur’s Notebook",
    meta: ["6 modules", "·", "Self-paced", "·", "Weekly exercises"],
    text: "From the one-page plan to unit economics, cash flow and your first hires — a practical path for building something that lasts.",
    cta: "View the syllabus",
    href: "/entrepreneurship",
    src: "/images/unsplash-1454165804606-c3d57bc86b40.jpg",
    alt: "A planning meeting with notes and charts",
    width: 1200,
    height: 800,
  },
  {
    title: "The History Reading Circle",
    meta: ["Quarterly cohorts", "·", "Community-led", "·", "Documented sources"],
    text: "One serious history each quarter, read together — with the archive’s myth-versus-record method applied to every chapter.",
    cta: "See the reading list",
    href: "/historical-archive",
    src: "/images/unsplash-1434030216411-0b793f4b4173.jpg",
    alt: "A quiet study desk with an open book and notes",
    width: 1200,
    height: 800,
  },
  {
    title: "The Young Leaders Colloquium",
    meta: ["6 sessions", "·", "Discussion-based", "·", "Ages 16–25"],
    text: "Attention, reading, writing and leading without a title — the personal development path, practised in a moderated group.",
    cta: "View the syllabus",
    href: "/personal-development",
    src: "/images/unsplash-1516534775068-ba3e7458af70.jpg",
    alt: "A team collaborating at a whiteboard",
    width: 1200,
    height: 800,
  },
];

const faqs = [
  {
    q: "What does a programme cost?",
    a: "Nothing today. All four programmes are free during our founding phase. If we introduce paid membership later, all prices, conditions, cancellation and refund terms will be published in full before any payment is taken.",
    open: true,
  },
  {
    q: "Do I get a certificate?",
    a: "Our programmes are built for understanding, not credentials — we award no certificates or titles. What you keep is the knowledge, the notes you make, and the discussions you joined.",
  },
  {
    q: "How much time per week?",
    a: "Between one and three hours, depending on the programme. Every path is self-paced: pause when life is loud, return when it settles.",
  },
  {
    q: "Who leads the programmes?",
    a: "The editorial team curates the reading and exercises, and community moderators guide the discussions. Guest contributors are named — and sourced — on every piece they touch.",
  },
  {
    q: "Can my school or organisation take part?",
    a: "Yes — write to us through the enquiry form or WhatsApp and tell us about your group. We adapt reading circles for classrooms and clubs.",
  },
];

/* ---------------------------------------------------------------------------
   Page
   --------------------------------------------------------------------------- */

export default function ProgrammesPage() {
  return (
    <main id="main">
      {/* ================= PAGE HERO ================= */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="crumb-sep">/</span>
            <span aria-current="page">Educational Programmes</span>
          </nav>
          <p className="kicker">Educational Programmes</p>
          <h1>Structured Learning, at Your Pace</h1>
          <p className="lede">
            Four guided programmes that turn the Knowledge Centre into a path —
            self-paced, community-supported, and free during our founding
            phase.
          </p>
          <div className="page-hero-actions">
            <a className="btn btn--primary btn--lg" href="#programmes">
              See the Programmes
            </a>
            <a
              className="btn btn--outline-light btn--lg"
              href={waLink(waMessages.programmes)}
              target="_blank"
              rel="noopener"
            >
              <WhatsAppIcon /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ================= PROGRAMMES ================= */}
      <section
        className="section bridge-from-dark"
        id="programmes"
        aria-labelledby="prog-title"
      >
        <div className="container">
          <div className="section-head">
            <p className="kicker">The Four Programmes</p>
            <h2 id="prog-title">Choose Your Path</h2>
            <p className="lede">
              Each programme is a guided sequence through one field — with a
              reading order, exercises and a discussion space behind it.
            </p>
          </div>
          <div className="prog-grid">
            {programmes.map((programme) => (
              <article key={programme.title} className="card prog-card">
                <figure>
                  <Image
                    className="article-media"
                    src={programme.src}
                    alt={programme.alt}
                    width={programme.width}
                    height={programme.height}
                    loading="lazy"
                  />
                </figure>
                <div className="prog-body">
                  <h3>{programme.title}</h3>
                  <p className="prog-meta">
                    {programme.meta.map((item, index) =>
                      item === "·" ? (
                        <span key={index} className="sep">
                          ·
                        </span>
                      ) : (
                        <span key={index}>{item}</span>
                      )
                    )}
                  </p>
                  <p>{programme.text}</p>
                  <Link className="link-arrow" href={programme.href}>
                    {programme.cta}
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div
            className="steps-note"
            style={{ marginTop: "clamp(2.5rem,5vw,3.5rem)" }}
          >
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
            <p>
              <strong>Free during the founding phase.</strong> Programmes are
              free to join today. If paid membership is introduced later, every
              price, condition, cancellation and refund term will be published
              in full before any payment is taken.
            </p>
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="section section--tint" aria-labelledby="faq-title">
        <div className="container">
          <div className="section-head">
            <p className="kicker">Questions</p>
            <h2 id="faq-title">Before You Enrol</h2>
          </div>
          <div className="faq">
            {faqs.map((faq) => (
              <details key={faq.q} open={faq.open}>
                <summary>{faq.q}</summary>
                <div className="faq-answer">
                  <p>{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CONTINUE ================= */}
      <ContinueBand current="/programmes" tint />

      {/* ================= CTA ================= */}
      <section className="cta cta--from-tint on-dark" aria-labelledby="cta-title">
        <div className="container cta-inner">
          <p className="kicker kicker--center">Pick a Path</p>
          <h2 id="cta-title">Not Sure Where to Start?</h2>
          <p className="lede">
            Tell us what you want to learn — or what you already know — and we
            will recommend the right programme in one message.
          </p>
          <div className="cta-actions">
            <Link className="btn btn--primary btn--lg" href="/contact">
              Make an Enquiry
            </Link>
            <a
              className="btn btn--outline-light btn--lg"
              href={waLink(waMessages.programmes)}
              target="_blank"
              rel="noopener"
            >
              <WhatsAppIcon /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
