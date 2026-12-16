import type { Metadata } from "next";
import Link from "next/link";
import { ContinueBand } from "@/app/components/ContinueBand";
import { WhatsAppIcon } from "@/app/components/icons";
import { waLink, waMessages } from "@/content/site";

export const metadata: Metadata = {
  title: "Community",
  description:
    "Discuss history, money and business in a moderated, respectful space. Voluntary, open and free to read.",
};

/* ---------------------------------------------------------------------------
   Community content (typed, inline — Phase 1 CMS)
   --------------------------------------------------------------------------- */

const houseRules = [
  {
    lead: "Voluntary, always.",
    text: "No obligation to post, attend or identify yourself beyond a first name.",
  },
  {
    lead: "Claims get sources.",
    text: "Historical assertions should name a source — and myths get labelled, not laughed at.",
  },
  {
    lead: "No advice, no selling.",
    text: "No investment tips, promotions or recruiting — moderators remove them.",
  },
  {
    lead: "Respect first.",
    text: "Disagree with arguments, not people. Antisemitic or hateful content is removed on sight.",
  },
];

const formats = [
  {
    title: "Guided Discussions",
    text: "A monthly topic — a figure, an era, a principle — opened with a short reading list and guided by a moderator through the week.",
    icon: (
      <svg
        className="format-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.8-.9L3 20.5l1.5-4.9A8.4 8.4 0 0 1 12 3.1a8.4 8.4 0 0 1 9 8.4z" />
        <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" />
      </svg>
    ),
  },
  {
    title: "Reading Circles",
    text: "One serious book or set of primary sources each quarter, read together at a gentle pace — with the historical record, not the mythology, as our guide.",
    icon: (
      <svg
        className="format-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" />
        <path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20" />
        <path d="M9 8h7M9 11.5h5" />
      </svg>
    ),
  },
  {
    title: "Open Q&A Sessions",
    text: "Bring a question about an article, a source or a concept — the editorial team answers live, and the best exchanges become new pieces.",
    icon: (
      <svg
        className="format-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="8.6" />
        <path d="m12 7.2 2.3 4.8-2.3 4.8-2.3-4.8z" />
        <circle cx="12" cy="12" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

const schedule = [
  {
    when: "Every Monday",
    title: "Reading Circle — check-in",
    text: "One chapter of the current quarterly reading, with two questions to carry through the week.",
  },
  {
    when: "Wednesdays",
    title: "Open discussion — “Money & Family”",
    text: "The standing thread for financial literacy questions and teaching the next generation.",
  },
  {
    when: "Monthly, last Friday",
    title: "Live Q&A with the editors",
    text: "Anything from the archive or the Knowledge Centre, asked and answered in the open.",
  },
];

/* ---------------------------------------------------------------------------
   Page
   --------------------------------------------------------------------------- */

export default function CommunityPage() {
  return (
    <main id="main">
      {/* ================= PAGE HERO ================= */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="crumb-sep">/</span>
            <span aria-current="page">Community</span>
          </nav>
          <p className="kicker">Community</p>
          <h1>Learn Together, Voluntarily</h1>
          <p className="lede">
            Reading is only half of learning. Our community discusses history,
            money and business in a moderated, respectful space — you take part
            when you want, how you want.
          </p>
          <div className="page-hero-actions">
            <Link className="btn btn--primary btn--lg" href="/contact">
              Make an Enquiry
            </Link>
            <a
              className="btn btn--outline-light btn--lg"
              href={waLink(waMessages.community)}
              target="_blank"
              rel="noopener"
            >
              <WhatsAppIcon /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ================= PRINCIPLES ================= */}
      <section className="section bridge-from-dark" aria-labelledby="principles-title">
        <div className="container">
          <div className="section-head">
            <p className="kicker">House Rules</p>
            <h2 id="principles-title">
              How We Keep the Conversation Worth Having
            </h2>
          </div>
          <div className="content-grid">
            <div className="prose">
              <p className="prose-lead">
                A community is a product, and we design ours deliberately:
                calm, sourced and voluntary.
              </p>
              <p>
                Every discussion is moderated against a short, public set of
                rules. They are not complicated — respect the person,
                question the claim, cite the source when you can. Financial
                advice is out of scope everywhere on the site, including the
                community; we discuss how things work, never what you should
                buy.
              </p>
              <p>
                Participation is free during our founding phase, and always
                voluntary: you can read everything the community produces
                without joining a single discussion. If we ever introduce paid
                membership, the terms will be published in full before any
                payment is taken.
              </p>
            </div>
            <ul className="check-list">
              {houseRules.map((rule) => (
                <li key={rule.lead}>
                  <span>
                    <strong>{rule.lead}</strong> {rule.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ================= FORMATS ================= */}
      <section className="section section--tint" aria-labelledby="formats-title">
        <div className="container">
          <div className="section-head">
            <p className="kicker">Three Ways In</p>
            <h2 id="formats-title">How the Community Meets</h2>
            <p className="lede">
              Pick the format that suits your week — or simply read what others
              asked.
            </p>
          </div>
          <div className="format-grid">
            {formats.map((format) => (
              <article key={format.title} className="card format-card">
                {format.icon}
                <h3>{format.title}</h3>
                <p>{format.text}</p>
              </article>
            ))}
          </div>

          <div className="schedule" style={{ marginTop: "clamp(2.5rem,5vw,3.5rem)" }}>
            {schedule.map((row) => (
              <div key={row.when} className="schedule-row">
                <span className="schedule-when">{row.when}</span>
                <div>
                  <h3>{row.title}</h3>
                  <p>{row.text}</p>
                </div>
                <Link className="link-arrow" href="/contact">
                  Join
                </Link>
              </div>
            ))}
            <p className="schedule-hint">
              A sample week. Joining a discussion, or receiving the calendar,
              starts with a message — through WhatsApp or the enquiry form.
              Times are shared for both CET and EST so members across our four
              countries can take part.
            </p>
          </div>
        </div>
      </section>

      {/* ================= CONTINUE ================= */}
      <ContinueBand current="/community" tint />

      {/* ================= CTA ================= */}
      <section className="cta cta--from-tint on-dark" aria-labelledby="cta-title">
        <div className="container cta-inner">
          <p className="kicker kicker--center">Take a Seat</p>
          <h2 id="cta-title">The Best Question Is the One You Ask.</h2>
          <p className="lede">
            Say hello, tell us what you are curious about, and we will point
            you to the right discussion — no commitment attached.
          </p>
          <div className="cta-actions">
            <Link className="btn btn--primary btn--lg" href="/contact">
              Make an Enquiry
            </Link>
            <a
              className="btn btn--outline-light btn--lg"
              href={waLink(waMessages.community)}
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
