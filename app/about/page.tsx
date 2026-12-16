import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContinueBand } from "@/app/components/ContinueBand";
import { WhatsAppIcon } from "@/app/components/icons";
import { waLink } from "@/content/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "An independent educational community for historical research, financial literacy, entrepreneurship, leadership and personal development.",
};

/* ---------------------------------------------------------------------------
   About content (typed, inline — Phase 1 CMS)
   --------------------------------------------------------------------------- */

const values = [
  {
    num: "No. 1",
    title: "History Before Hearsay",
    text: "Every historical claim is anchored to a source we can name. When a story is legend rather than record, we label it — clearly and in plain words.",
  },
  {
    num: "No. 2",
    title: "Education, Never Advice",
    text: "We explain how money and business work. We never tell you what to buy, sell or sign. That is what licensed advisers are for.",
  },
  {
    num: "No. 3",
    title: "Open to Everyone",
    text: "No tests to pass, no fees to pay, no pedigree required. Curiosity is the only entry requirement — and it always will be.",
  },
];

const commitments = [
  "Every historical article names its sources, and we correct errors openly when we find them.",
  "No paid endorsements, no sponsored lessons, no hidden advertising inside our content.",
  "Participation in the community is voluntary — you can read everything without ever joining anything.",
  "If we ever introduce paid membership, every price and term will be published before a single payment is taken.",
];

const methods = [
  {
    title: "Research First",
    text: "Articles begin with the published record — the Rothschild Archive, scholarly histories and contemporary accounts — before a single sentence is written.",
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
        <path d="M4.5 4.5h15v15h-15z" />
        <path d="M4.5 9h15" />
        <path d="M9 9v10.5" />
        <path d="M13.5 12.5h4M13.5 15.5h4" />
      </svg>
    ),
  },
  {
    title: "Written Plainly",
    text: "Bonds, inflation and balance sheets explained the way a good teacher would: short sentences, honest examples, no jargon left undefined.",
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
        <path d="M12 7.4v4.8l3 2.2" />
      </svg>
    ),
  },
  {
    title: "Reviewed Openly",
    text: "Readers challenge us through the enquiry form and community discussions. Corrections are published, not buried — that is the whole point.",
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
        <path d="M12 3.5l6.8 2.6v5.2c0 4.1-2.8 7.3-6.8 9.4-4-2.1-6.8-5.3-6.8-9.4V6.1z" />
        <path d="m9.2 11.8 2 2 3.6-3.8" />
      </svg>
    ),
  },
];

/* ---------------------------------------------------------------------------
   Page
   --------------------------------------------------------------------------- */

export default function AboutPage() {
  return (
    <main id="main">
      {/* ================= PAGE HERO ================= */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="crumb-sep">/</span>
            <span aria-current="page">About Us</span>
          </nav>
          <p className="kicker">About Us</p>
          <h1>An Independent Home for Curious Minds</h1>
          <p className="lede">
            Rothschild Brotherhood is an educational community for people who
            want to understand money, business and history — clearly, honestly
            and without pressure.
          </p>
          <div className="page-hero-actions">
            <Link className="btn btn--primary btn--lg" href="/contact">
              Make an Enquiry
            </Link>
            <a
              className="btn btn--outline-light btn--lg"
              href={waLink()}
              target="_blank"
              rel="noopener"
            >
              <WhatsAppIcon /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ================= WHY WE EXIST ================= */}
      <section className="section bridge-from-dark" aria-labelledby="why-title">
        <div className="container content-grid">
          <div className="prose">
            <div className="section-head" style={{ marginBottom: "1.5rem" }}>
              <p className="kicker">Why We Exist</p>
              <h2 id="why-title">History, Taught Honestly</h2>
            </div>
            <p className="prose-lead">
              Great fortunes are usually studied in one of two ways — with
              flattery or with suspicion. We think there is a third way: the way
              of the record.
            </p>
            <p>
              The Rothschild family is one of the most documented dynasties in
              modern history, and one of the most mythologised. Their story
              holds real lessons — about budgets and bonds, risk and reward,
              family governance and long-term thinking. But the story only
              teaches if you separate what the sources say from what the
              rumours claim.
            </p>
            <p>
              That is what Rothschild Brotherhood does. We publish historical
              research alongside plain-language education in financial
              literacy, entrepreneurship, leadership and personal development —
              for readers in the United States, Scandinavia and anywhere else
              curiosity leads.
            </p>
            <blockquote className="pull-quote">
              We study the name to understand finance and history — not to
              praise it, and not to blame it.
              <cite>— The Editorial Team</cite>
            </blockquote>
            <p>
              Everything on the site is open to read. No account, no fees, no
              commitment. When you are ready to go deeper — into the community
              or our programmes — the door is open, and you choose when to walk
              through it.
            </p>
          </div>
          <figure className="figure side-sticky-figure">
            <Image
              src="/images/waddesdon-red-drawing-room.jpg"
              alt="The Red Drawing Room at Waddesdon Manor, with gilded panelling and fine art"
              width={250}
              height={316}
              loading="lazy"
            />
            <figcaption>
              The Red Drawing Room at Waddesdon Manor, Buckinghamshire — the
              kind of place our archive pages explore.{" "}
              <span className="credit">Image: Wikimedia Commons.</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ================= WHAT WE BELIEVE ================= */}
      <section className="section section--tint" aria-labelledby="values-title">
        <div className="container">
          <div className="section-head">
            <p className="kicker">What We Believe</p>
            <h2 id="values-title">Three Principles Behind Every Page</h2>
          </div>
          <div className="value-grid">
            {values.map((value) => (
              <article key={value.num} className="card value-card">
                <span className="value-num">{value.num}</span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
          <div
            className="section section--flush"
            style={{
              paddingBlock: 0,
              marginTop: "clamp(2.5rem,5vw,3.5rem)",
            }}
          >
            <h3 style={{ fontSize: "1.15rem", marginBottom: "18px" }}>
              Our commitments to you
            </h3>
            <ul className="check-list">
              {commitments.map((commitment) => (
                <li key={commitment}>
                  <span style={{ maxWidth: "64ch" }}>{commitment}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ================= HOW WE WORK ================= */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <div className="section-head">
            <p className="kicker">How We Work</p>
            <h2 id="how-title">Small Team, Open Method</h2>
            <p className="lede">
              We are an independent editorial team working with historians’
              published research, primary sources and a strict myth-labelling
              policy.
            </p>
          </div>
          <div className="format-grid">
            {methods.map((method) => (
              <article key={method.title} className="card format-card">
                {method.icon}
                <h3>{method.title}</h3>
                <p>{method.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CONTINUE ================= */}
      <ContinueBand
        prev={{
          href: "/",
          label: "Home",
          description: "The starting point — who we are and how to take part.",
        }}
        next={{
          href: "/knowledge-centre",
          label: "Knowledge Centre",
          description: "The library: every article, four fields of study.",
        }}
      />

      {/* ================= CTA ================= */}
      <section className="cta on-dark" aria-labelledby="cta-title">
        <div className="container cta-inner">
          <p className="kicker kicker--center">Start the Conversation</p>
          <h2 id="cta-title">Curious? Come and Ask.</h2>
          <p className="lede">
            Whether your interest is history, money, business or personal
            growth, our team is here to help — clearly, honestly and without
            pressure.
          </p>
          <div className="cta-actions">
            <Link className="btn btn--primary btn--lg" href="/contact">
              Make an Enquiry
            </Link>
            <a
              className="btn btn--outline-light btn--lg"
              href={waLink()}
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
