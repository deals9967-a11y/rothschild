import Image from "next/image";
import { Breadcrumb } from "@/app/components/Breadcrumb";
import { buildMetadata } from "@/app/lib/seo";
import Link from "next/link";
import { ContinueBand } from "@/app/components/ContinueBand";
import { WhatsAppIcon } from "@/app/components/icons";
import { waLink, waMessages } from "@/content/site";

export const metadata = buildMetadata({
  title: "Personal Development",
  description: "Cultivate discipline, integrity, critical thinking and leadership — the habits that outlast circumstances.",
  path: "/personal-development",
});

export default function PersonalDevelopmentPage() {
  return (
    <main id="main">
      {/* ================= PAGE HERO ================= */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Knowledge Centre", href: "/knowledge-centre" }, { label: "Personal Development" }]} />
          <p className="kicker">Knowledge Centre — A Field of Study</p>
          <h1>Personal Development</h1>
          <p className="lede">
            Cultivate discipline, integrity, critical thinking and leadership —
            the habits that outlast circumstances.
          </p>
          <div className="page-hero-actions">
            <a className="btn btn--primary btn--lg" href="#path">
              Start the Learning Path
            </a>
            <a
              className="btn btn--outline-light btn--lg"
              href={waLink(waMessages.personal)}
              target="_blank"
              rel="noopener"
            >
              <WhatsAppIcon />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ================= LEARNING PATH ================= */}
      <section
        className="section bridge-from-dark"
        id="path"
        aria-labelledby="path-title"
      >
        <div className="container content-grid">
          <aside>
            <nav className="side-nav" aria-label="On this page">
              <p className="side-nav-title">On this page</p>
              <a href="#path">
                <span className="side-num">01</span>The Foundations
              </a>
              <a href="#path-modules">
                <span className="side-num">02</span>The Learning Path
              </a>
              <a href="#from-category">
                <span className="side-num">03</span>Latest in This Field
              </a>
              <a href="#principles">
                <span className="side-num">04</span>How We Teach It
              </a>
              <a href="#faq">
                <span className="side-num">05</span>Questions
              </a>
            </nav>
            <p className="side-note">
              <strong>Editorial note.</strong> We write about habits, thinking
              and character — practical self-education. We are not therapists
              or medical professionals.
            </p>
          </aside>
          <div>
            <div className="section-head">
              <p className="kicker">Start Here</p>
              <h2 id="path-title" style={{ marginBottom: ".4em" }}>
                The Foundations of Personal Development
              </h2>
            </div>
            <div className="prose" style={{ marginTop: "1.2em" }}>
              <p className="prose-lead">
                Personal development, as this field teaches it, is not
                motivational theatre. It is the patient training of attention,
                habits, judgement and character — the assets no one can tax,
                seize or inflate away. Everything in the modules below rests on
                three of those foundations.
              </p>
              <h3>Attention is the base currency</h3>
              <p>
                Every skill you will ever build is purchased with attention, and
                attention is finite. The practitioners we study — bankers who
                read the markets, scientists who read the data — protected their
                concentration the way they protected their capital:
                deliberately, and with rules. The first trainable skill is not a
                morning routine; it is deciding what deserves your focus and
                defending the answer.
              </p>
              <h3>Habits beat intensity</h3>
              <p>
                A heroic week followed by a lost month builds nothing. Small
                repeated actions compound exactly like interest does: a modest
                daily practice, sustained, outperforms bursts of motivation every
                time the arithmetic is actually done. That is why our first
                module is a ledger — a way of making consistency visible, and
                therefore improvable.
              </p>
              <h3>Character is a craft</h3>
              <p>
                The family this community studies put{" "}
                <em>Concordia, Integritas, Industria</em> — harmony, integrity,
                industry — on its crest, and treated those words as working
                tools, not decoration. Kept promises, honest accounts and steady
                work are trainable behaviours with compounding returns. They
                are also, historically, the only form of leverage that never
                collapses.
              </p>
              <p>
                How to use this field: take one module at a time, give its
                practice two weeks before judging it, and expect the gains to
                be quiet. That is what real ones look like.
              </p>
            </div>
            <div
              className="section-head"
              id="path-modules"
              style={{ marginTop: "clamp(2.8rem, 5vw, 4rem)" }}
            >
              <p className="kicker">The Learning Path</p>
              <h2 style={{ marginBottom: ".4em" }}>Six Modules, One Foundation</h2>
              <p className="lede">
                Six modules on the inner game — attention, habits, judgement,
                reading, speaking and leading. No hacks, no hype; just
                documented practice.
              </p>
            </div>
            <ol className="module-list">
              <li className="module-item">
                <span className="module-num" aria-hidden="true" />
                <div className="module-body">
                  <h3>
                    <Link href="/knowledge-centre/the-discipline-ledger-small-habits-compounded">
                      The Discipline Ledger: Small Habits, Compounded
                    </Link>
                  </h3>
                  <p>
                    A one-page system for tracking the habits that matter — and
                    why consistency beats intensity every time.
                  </p>
                  <div className="module-meta">
                    <span className="badge badge--gold">6 min read</span>
                    <span>Module 01</span>
                  </div>
                </div>
                <Link
                  className="link-arrow module-cta"
                  href="/knowledge-centre/the-discipline-ledger-small-habits-compounded"
                >
                  Read the article
                </Link>
              </li>
              <li className="module-item">
                <span className="module-num" aria-hidden="true" />
                <div className="module-body">
                  <h3>
                    <Link href="/knowledge-centre/deep-attention-in-a-loud-world">
                      Deep Attention in a Loud World
                    </Link>
                  </h3>
                  <p>
                    The skill every other skill depends on. Practical routines
                    for protecting focus — drawn from history’s great workers.
                  </p>
                  <div className="module-meta">
                    <span className="badge badge--gold">7 min read</span>
                    <span>Module 02</span>
                  </div>
                </div>
                <Link
                  className="link-arrow module-cta"
                  href="/knowledge-centre/deep-attention-in-a-loud-world"
                >
                  Read the article
                </Link>
              </li>
              <li className="module-item">
                <span className="module-num" aria-hidden="true" />
                <div className="module-body">
                  <h3>
                    <Link href="/knowledge-centre/thinking-in-second-order">
                      Thinking in Second Order
                    </Link>
                  </h3>
                  <p>
                    The habit of asking “and then what?” — how to see one move
                    ahead of your own decisions.
                  </p>
                  <div className="module-meta">
                    <span className="badge badge--gold">6 min read</span>
                    <span>Module 03</span>
                  </div>
                </div>
                <Link
                  className="link-arrow module-cta"
                  href="/knowledge-centre/thinking-in-second-order"
                >
                  Read the article
                </Link>
              </li>
              <li className="module-item">
                <span className="module-num" aria-hidden="true" />
                <div className="module-body">
                  <h3>
                    <Link href="/knowledge-centre/reading-like-an-investor-in-history">
                      Reading Like an Investor in History
                    </Link>
                  </h3>
                  <p>
                    How to read primary sources and serious books with a pencil
                    — a lost skill with outsized returns.
                  </p>
                  <div className="module-meta">
                    <span className="badge badge--gold">7 min read</span>
                    <span>Module 04</span>
                  </div>
                </div>
                <Link
                  className="link-arrow module-cta"
                  href="/knowledge-centre/reading-like-an-investor-in-history"
                >
                  Read the article
                </Link>
              </li>
              <li className="module-item">
                <span className="module-num" aria-hidden="true" />
                <div className="module-body">
                  <h3>
                    <Link href="/knowledge-centre/writing-to-think-not-to-perform">
                      Writing to Think, Not to Perform
                    </Link>
                  </h3>
                  <p>
                    The notebook habit of history’s great decision-makers, and
                    how to make it yours in ten minutes a day.
                  </p>
                  <div className="module-meta">
                    <span className="badge badge--gold">6 min read</span>
                    <span>Module 05</span>
                  </div>
                </div>
                <Link
                  className="link-arrow module-cta"
                  href="/knowledge-centre/writing-to-think-not-to-perform"
                >
                  Read the article
                </Link>
              </li>
              <li className="module-item">
                <span className="module-num" aria-hidden="true" />
                <div className="module-body">
                  <h3>
                    <Link href="/knowledge-centre/leading-without-a-title">
                      Leading Without a Title
                    </Link>
                  </h3>
                  <p>
                    Influence before authority — how to lead a room you do not
                    own, with integrity intact.
                  </p>
                  <div className="module-meta">
                    <span className="badge badge--gold">7 min read</span>
                    <span>Module 06</span>
                  </div>
                </div>
                <Link
                  className="link-arrow module-cta"
                  href="/knowledge-centre/leading-without-a-title"
                >
                  Read the article
                </Link>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* ================= LATEST IN CATEGORY ================= */}
      <section
        className="section section--tint"
        id="from-category"
        aria-labelledby="latest-title"
      >
        <div className="container">
          <div className="articles-head">
            <div className="section-head">
              <p className="kicker">Latest in This Field</p>
              <h2 id="latest-title">Fresh from the Knowledge Centre</h2>
            </div>
            <Link className="link-arrow" href="/knowledge-centre">
              Browse all articles
            </Link>
          </div>
          <div className="articles-grid">
            <article className="card article-card">
              <figure>
                <Image
                  className="article-media"
                  src="/images/unsplash-1495474472287-4d71bcdd2085.jpg"
                  alt="A quiet study corner with coffee and an open book"
                  width={1200}
                  height={800}
                  loading="lazy"
                />
              </figure>
              <div className="article-body">
                <span className="badge badge--gold">Personal Development</span>
                <h3>
                  <Link href="/knowledge-centre/the-discipline-ledger-small-habits-compounded">
                    The Discipline Ledger: Small Habits, Compounded
                  </Link>
                </h3>
                <p className="article-excerpt">
                  A one-page system for tracking the habits that matter — and
                  why consistency beats intensity every time.
                </p>
                <p className="article-meta">
                  Editorial Team <span className="sep">·</span> 6 Dec 2026{" "}
                  <span className="sep">·</span> 6 min read
                </p>
              </div>
            </article>
            <article className="card article-card">
              <figure>
                <Image
                  className="article-media"
                  src="/images/unsplash-1450101499163-c8848c66ca85.jpg"
                  alt="A notebook and pen for journaling"
                  width={1200}
                  height={800}
                  loading="lazy"
                />
              </figure>
              <div className="article-body">
                <span className="badge badge--gold">Personal Development</span>
                <h3>
                  <Link href="/knowledge-centre/reading-like-an-investor-in-history">
                    Reading Like an Investor in History
                  </Link>
                </h3>
                <p className="article-excerpt">
                  How to read primary sources and serious books with a pencil —
                  a lost skill with outsized returns.
                </p>
                <p className="article-meta">
                  Editorial Team <span className="sep">·</span> 28 Nov 2026{" "}
                  <span className="sep">·</span> 7 min read
                </p>
              </div>
            </article>
            <article className="card article-card">
              <figure>
                <Image
                  className="article-media"
                  src="/images/unsplash-1529156069898-49953e39b3ac.jpg"
                  alt="A group in animated discussion"
                  width={1200}
                  height={800}
                  loading="lazy"
                />
              </figure>
              <div className="article-body">
                <span className="badge badge--gold">Personal Development</span>
                <h3>
                  <Link href="/knowledge-centre/the-first-hour-how-historys-great-minds-started-the-day">
                    The First Hour: How History’s Great Minds Started the Day
                  </Link>
                </h3>
                <p className="article-excerpt">
                  From bankers to scientists, the morning routines that actually
                  appear in the record — separated from the Instagram version.
                </p>
                <p className="article-meta">
                  Editorial Team <span className="sep">·</span> 19 Nov 2026{" "}
                  <span className="sep">·</span> 5 min read
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ================= PRINCIPLES ================= */}
      <section className="section" id="principles" aria-labelledby="how-title">
        <div className="container">
          <div className="section-head">
            <p className="kicker">How We Teach It</p>
            <h2 id="how-title">Quiet Skills, Loud Results</h2>
            <p className="lede">
              What we promise — and refuse to promise — in this field of study.
            </p>
          </div>
          <ul className="check-list" style={{ maxWidth: "760px" }}>
            <li>
              <span style={{ maxWidth: "62ch" }}>
                We favour documented routines of real practitioners over
                invented systems sold with urgency.
              </span>
            </li>
            <li>
              <span style={{ maxWidth: "62ch" }}>
                Character is treated as a skill: practised, reviewed, improved —
                never as a personality you either have or lack.
              </span>
            </li>
            <li>
              <span style={{ maxWidth: "62ch" }}>
                No hustle-culture preaching. Sustainable effort beats heroic
                burnout in every case study we have found.
              </span>
            </li>
            <li>
              <span style={{ maxWidth: "62ch" }}>
                Mental health is health: where a topic touches it, we point to
                qualified professionals, not to habits.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section
        className="section section--tint"
        id="faq"
        aria-labelledby="faq-title"
      >
        <div className="container">
          <div className="section-head">
            <p className="kicker">Questions</p>
            <h2 id="faq-title">Before You Begin</h2>
          </div>
          <div className="faq">
            <details open>
              <summary>Is this life coaching?</summary>
              <div className="faq-answer">
                <p>
                  No — it is structured self-education. We publish frameworks,
                  historical examples and reading paths. We do not offer
                  individual coaching, therapy or medical guidance.
                </p>
              </div>
            </details>
            <details>
              <summary>How much time does it need each week?</summary>
              <div className="faq-answer">
                <p>
                  The modules take about an hour to read in total; the
                  practices they describe are designed for ten to twenty minutes
                  a day, which is the point.
                </p>
              </div>
            </details>
            <details>
              <summary>Who are these ‘great minds’ you cite?</summary>
              <div className="faq-answer">
                <p>
                  Figures whose working habits are documented in biographies,
                  letters or archives — from scientists and bankers to
                  statesmen. Where a popular story is unverifiable, we say so.
                </p>
              </div>
            </details>
            <details>
              <summary>Can I suggest a habit or topic to cover?</summary>
              <div className="faq-answer">
                <p>
                  Please do. Personal development pieces are the ones most
                  often requested by readers — tell us what you want next
                  through the enquiry form or WhatsApp.
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* ================= CONTINUE ================= */}
      <ContinueBand current="/personal-development" tint />

      {/* ================= CTA ================= */}
      <section
        className="cta cta--from-tint on-dark"
        aria-labelledby="cta-title"
      >
        <div className="container cta-inner">
          <p className="kicker kicker--center">Start the Conversation</p>
          <h2 id="cta-title">Growth Is Better Shared.</h2>
          <p className="lede">
            Tell us which habit you are building — or struggling with. The
            community discussion of these modules is often the best part.
          </p>
          <div className="cta-actions">
            <Link className="btn btn--primary btn--lg" href="/contact">
              Make an Enquiry
            </Link>
            <a
              className="btn btn--outline-light btn--lg"
              href={waLink(waMessages.personal)}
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
