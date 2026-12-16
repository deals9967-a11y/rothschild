import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ContinueBand } from "@/app/components/ContinueBand";
import { ArticleCard } from "@/app/components/ArticleCard";
import { WhatsAppIcon } from "@/app/components/icons";
import {
  archiveCards,
  entrepreneurshipCards,
  featuredCard,
  fieldHrefs,
  financialCards,
  personalCards,
  type ArticleCard as ArticleCardData,
} from "@/content/articles";
import { waLink, waMessages } from "@/content/site";

export const metadata: Metadata = {
  title: "Knowledge Centre",
  description:
    "Articles and research across history, finance, business and personal growth — written plainly, sourced openly, free to read.",
};

type Field = {
  kicker: string;
  title: string;
  fieldHref: string;
  cta: string;
  intro: string;
  cards: ArticleCardData[];
};

const fields: Field[] = [
  {
    kicker: "Field I",
    title: "Historical Archive",
    fieldHref: fieldHrefs.archive,
    cta: "Visit the archive",
    intro: "History here is a documentary discipline. The archive asks three questions of every story it tells: What does the record actually show? Who wrote it, and when? And what can it teach someone building a life today? From the Judengasse to the family’s key figures century by century, the pieces below separate what happened from what merely got repeated.",
    cards: archiveCards,
  },
  {
    kicker: "Field II",
    title: "Financial Literacy",
    fieldHref: fieldHrefs.financial,
    cta: "Explore the field",
    intro: "Money is a language, and like any language it is easier to learn early. This field explains the working vocabulary — income and expenses, assets and liabilities, interest and risk — in plain words with worked examples. Nothing here is financial advice; it is financial education, the kind that lets you ask better questions of yourself and of any professional you ever hire.",
    cards: financialCards,
  },
  {
    kicker: "Field III",
    title: "Entrepreneurship",
    fieldHref: fieldHrefs.entrepreneurship,
    cta: "Explore the field",
    intro: "A business exists to solve a real problem for someone else, at a cost that lets it keep solving it. This field is about that discipline — planning before spending, unit economics before growth, trust before scale — illustrated with history’s best-documented case study: the court factors and merchant bankers who built enterprises that lasted generations.",
    cards: entrepreneurshipCards,
  },
  {
    kicker: "Field IV",
    title: "Personal Development",
    fieldHref: fieldHrefs.personal,
    cta: "Explore the field",
    intro: "Character is a practice, not a personality type. This field covers the trainable side of the inner life — attention, habits, judgement, reading, writing and leading — using documented routines of real practitioners instead of motivational noise. The premise is simple: discipline compounds exactly like capital does, and the earlier the deposits, the larger the estate.",
    cards: personalCards,
  },
];

export default function KnowledgeCentrePage() {
  return (
    <main id="main">
      {/* ================= PAGE HERO ================= */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="crumb-sep">/</span>
            <span aria-current="page">Knowledge Centre</span>
          </nav>
          <p className="kicker">Knowledge Centre</p>
          <h1>Articles &amp; Research</h1>
          <p className="lede">
            History, money, business and the habits of mind that tie them
            together — every piece written plainly, sourced openly, and free
            to read.
          </p>
          <div className="page-hero-actions">
            <Link className="btn btn--primary btn--lg" href="#fields">
              Browse by Field
            </Link>
            <a
              className="btn btn--outline-light btn--lg"
              href={waLink(waMessages.knowledge)}
              target="_blank"
              rel="noopener"
            >
              <WhatsAppIcon />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ================= FEATURED ================= */}
      <section className="section bridge-from-dark" aria-label="Featured article">
        <div className="container">
          <div className="feature-article card">
            <figure className="feature-media">
              <Image
                src={featuredCard.image.src}
                alt={featuredCard.image.alt}
                width={featuredCard.image.width}
                height={featuredCard.image.height}
                loading="lazy"
              />
              <figcaption>
                M. D. Oppenheim, <em>The Elector of Hesse Entrusting Mayer
                Amschel Rothschild with His Treasure</em> — via Wikimedia
                Commons.
              </figcaption>
            </figure>
            <div className="feature-body">
              <span className="badge badge--gold">
                Featured — Historical Archive
              </span>
              <h2>
                <Link href="/knowledge-centre/from-the-judengasse-to-five-capitals">
                  From the Judengasse to Five Capitals: The Rise of the
                  Rothschild Banking Houses
                </Link>
              </h2>
              <p>
                How a coin-dealing business in one Frankfurt lane grew into a
                network spanning London, Paris, Vienna and Naples — and what
                the five brothers’ system of trust, couriers and unity can
                still teach about organisation.
              </p>
              <p
                className="article-meta"
                style={{ borderTop: 0, paddingTop: 0 }}
              >
                Editorial Team <span className="sep">·</span> 14 Dec 2026{" "}
                <span className="sep">·</span> 9 min read
              </p>
              <Link
                className="link-arrow"
                href="/knowledge-centre/from-the-judengasse-to-five-capitals"
              >
                Read the featured article
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= HOW TO USE ================= */}
      <section
        className="section"
        style={{ paddingTop: 0 }}
        aria-labelledby="howto-title"
      >
        <div className="container">
          <div className="section-head">
            <p className="kicker">Before You Begin</p>
            <h2 id="howto-title">How to Use This Library</h2>
          </div>
          <div className="content-grid">
            <aside>
              <p className="side-note">
                <strong>Start in 10 minutes.</strong> Pick one field below,
                read its foundation piece, and you already know more than when
                you arrived. No account, no sequence, no pressure.
              </p>
            </aside>
            <div className="prose">
              <p className="prose-lead">
                Everything in the Knowledge Centre is free to read, in full,
                without an account. There is no hidden layer and no paywall —
                the articles you see are the articles there are.
              </p>
              <p>
                The library is organised into <strong>four fields</strong> —
                the Historical Archive, Financial Literacy, Entrepreneurship
                and Personal Development. Each field has its own page with a
                learning path: a short, ordered sequence that takes you from
                first principles to working knowledge. If you prefer to
                wander, every article also stands on its own and can be read
                in any order.
              </p>
              <p>
                Three reading habits will serve you well here. First,{" "}
                <strong>check the badge</strong> on each piece — it tells you
                the field and, in the archive, the topic. Second,{" "}
                <strong>trust the reading time</strong>: our estimates are
                honest, based on word count, not on looking impressive.
                Third, <strong>follow the sources</strong>: historical pieces
                name their evidence, and where the record is uncertain, we say
                so in the text rather than smoothing it over.
              </p>
              <p>
                New pieces are published regularly, and the four fields grow
                in step. If something you need is missing, ask us on WhatsApp —
                reader questions decide much of our publishing schedule.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FIELDS ================= */}
      <section
        id="fields"
        aria-labelledby="fields-title"
        style={{ paddingBottom: "var(--section-y)" }}
      >
        <div className="container">
          <div className="section-head">
            <p className="kicker">Browse by Field</p>
            <h2 id="fields-title">Four Disciplines, One Library</h2>
          </div>

          <div style={{ display: "grid", gap: "clamp(3rem, 6vw, 4.5rem)" }}>
            {fields.map((field) => (
              <div key={field.title}>
                <div className="articles-head">
                  <div className="section-head">
                    <p className="kicker">{field.kicker}</p>
                    <h3
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "1.45rem",
                      }}
                    >
                      {field.title}
                    </h3>
                  </div>
                  <Link className="link-arrow" href={field.fieldHref}>
                    {field.cta}
                  </Link>
                </div>
                <p
                  className="prose-lead"
                  style={{ maxWidth: "72ch", marginBottom: "1.4em" }}
                >
                  {field.intro}
                </p>
                <div className="articles-grid">
                  {field.cards.map((card) => (
                    <ArticleCard key={card.title} card={card} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= EDITORIAL STANDARDS ================= */}
      <section className="section section--tint" aria-labelledby="standards-title">
        <div className="container">
          <div className="section-head">
            <p className="kicker">Our Editorial Standards</p>
            <h2 id="standards-title">How We Write</h2>
          </div>
          <div className="content-grid">
            <aside>
              <p className="side-note">
                <strong>Spotted an error?</strong> Tell us through the{" "}
                <Link className="link-inline" href="/contact">
                  contact form
                </Link>{" "}
                or WhatsApp. Corrections are made openly, with a note
                explaining what changed.
              </p>
            </aside>
            <div className="prose">
              <p>
                <strong>Plain words first.</strong> Every technical term is
                explained the first time it appears. If a sentence only makes
                sense to a specialist, it is rewritten.
              </p>
              <p>
                <strong>Sources named.</strong> Historical pieces cite
                published scholarship — notably Niall Ferguson’s two-volume
                family history and the Rothschild Archive’s own records —
                alongside contemporary documents. Where sources disagree, we
                say so. Where the record is thin, we say that too.
              </p>
              <p>
                <strong>Education, never advice.</strong> Financial and
                business pieces explain how tools and concepts work. They
                never tell you what to do with your own money, and they are no
                substitute for regulated professional advice — our{" "}
                <Link className="link-inline" href="/disclaimer">
                  educational disclaimer
                </Link>{" "}
                explains the difference.
              </p>
              <p>
                <strong>No invented urgency.</strong> Nothing on this site
                expires at midnight. The library is open — read it today, next
                month, or whenever you are ready.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CONTINUE ================= */}
      <ContinueBand current="/knowledge-centre" />

      {/* ================= CTA ================= */}
      <section className="cta on-dark" aria-labelledby="cta-title">
        <div className="container cta-inner">
          <p className="kicker kicker--center">Never Miss a Piece</p>
          <h2 id="cta-title">New Articles, Straight from the Desk.</h2>
          <p className="lede">
            We publish new research and lessons regularly. Ask us on WhatsApp
            to hear about the next release — or suggest the topic you want
            next.
          </p>
          <div className="cta-actions">
            <Link className="btn btn--primary btn--lg" href="/contact">
              Make an Enquiry
            </Link>
            <a
              className="btn btn--outline-light btn--lg"
              href={waLink(waMessages.knowledgeNewsletter)}
              target="_blank"
              rel="noopener"
            >
              <WhatsAppIcon />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
