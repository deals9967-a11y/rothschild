import Image from "next/image";
import { Breadcrumb } from "@/app/components/Breadcrumb";
import { buildMetadata } from "@/app/lib/seo";
import Link from "next/link";
import { ContinueBand } from "@/app/components/ContinueBand";
import { WhatsAppIcon } from "@/app/components/icons";
import { waLink, waMessages } from "@/content/site";

export const metadata = buildMetadata({
  title: "Entrepreneurship",
  description: "Study business planning, management, ethics and strategy — practical lessons for building sustainable ventures.",
  path: "/entrepreneurship",
});

export default function EntrepreneurshipPage() {
  return (
    <main id="main">
      {/* ================= PAGE HERO ================= */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Knowledge Centre", href: "/knowledge-centre" }, { label: "Entrepreneurship" }]} />
          <p className="kicker">Knowledge Centre — A Field of Study</p>
          <h1>Entrepreneurship</h1>
          <p className="lede">
            Study business planning, management, ethics and strategy — practical
            lessons for building something that lasts.
          </p>
          <div className="page-hero-actions">
            <a className="btn btn--primary btn--lg" href="#path">
              Start the Learning Path
            </a>
            <a
              className="btn btn--outline-light btn--lg"
              href={waLink(waMessages.entrepreneurship)}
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
              <strong>Editorial note.</strong> We teach the discipline of
              building a business — planning, numbers, ethics. We do not provide
              legal, tax or investment services.
            </p>
          </aside>
          <div>
            <div className="section-head">
              <p className="kicker">Start Here</p>
              <h2 id="path-title" style={{ marginBottom: ".4em" }}>
                The Foundations of Entrepreneurship
              </h2>
            </div>
            <div className="prose" style={{ marginTop: "1.2em" }}>
              <p className="prose-lead">
                A business is a promise kept at a price that works: a real
                problem, solved for someone else, at a cost that lets you keep
                solving it. Anything that fails one of those three tests is a
                hobby, a scheme or a subsidy case. The modules below are built on
                that definition.
              </p>
              <h3>Solve a real problem</h3>
              <p>
                Revenue is other people voting that their problem matters to
                them. Before spreadsheets, before names and logos, comes the
                question no founder can skip: whose life gets easier, and by
                exactly how much? The court factors who became Europe’s bankers
                succeeded by answering a king’s actual problem — moving money
                across a continent safely — not by having clever ideas about it.
              </p>
              <h3>Unit economics before growth</h3>
              <p>
                What does one sale cost to win, and what does it earn? Until
                those two numbers are healthy, growth is just a faster way to
                lose money — expensive noise, as one of our articles puts it.
                The sequence that works has not changed in two centuries: get
                one sale profitable, then repeat it, and only then spend on
                scale.
              </p>
              <h3>Trust is the oldest capital</h3>
              <p>
                Long before venture capital, the merchant bankers of Europe
                lived and died by reputation — because in their world, as in
                every market since, the cheapest financing available is being
                known for paying exactly when you said you would. Trust
                compounds, defaults destroy it, and no term sheet can fully
                replace it.
              </p>
              <p>
                How to use this field: the six modules follow the life of an
                idea, from first page to working company. Read them in order for
                the full course — or start with whichever problem is in front of
                you today.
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
                Six modules that follow the life of an idea — from first page to
                working company. Read in order for a full course, or dip into
                what you need.
              </p>
            </div>
            <ol className="module-list">
              <li className="module-item">
                <span className="module-num" aria-hidden="true" />
                <div className="module-body">
                  <h3>
                    <Link href="/knowledge-centre/the-one-page-business-plan">
                      The One-Page Business Plan
                    </Link>
                  </h3>
                  <p>
                    Before the spreadsheets and the pitch decks, there is a
                    single page. A step-by-step guide to writing your first
                    business plan.
                  </p>
                  <div className="module-meta">
                    <span className="badge badge--gold">6 min read</span>
                    <span>Module 01</span>
                  </div>
                </div>
                <Link
                  className="link-arrow module-cta"
                  href="/knowledge-centre/the-one-page-business-plan"
                >
                  Read the article
                </Link>
              </li>
              <li className="module-item">
                <span className="module-num" aria-hidden="true" />
                <div className="module-body">
                  <h3>
                    <Link href="/knowledge-centre/who-exactly-buys-this-finding-your-customer">
                      Who Exactly Buys This? Finding Your Customer
                    </Link>
                  </h3>
                  <p>
                    The discipline of defining a customer narrowly enough to
                    serve them extraordinarily — with exercises to sharpen your
                    answer.
                  </p>
                  <div className="module-meta">
                    <span className="badge badge--gold">7 min read</span>
                    <span>Module 02</span>
                  </div>
                </div>
                                <Link
                  className="link-arrow module-cta"
                  href="/knowledge-centre/who-exactly-buys-this-finding-your-customer"
                >
                  Read the article
                </Link>
              </li>
              <li className="module-item">
                <span className="module-num" aria-hidden="true" />
                <div className="module-body">
                  <h3>
                    <Link href="/knowledge-centre/unit-economics-before-growth">
                      Unit Economics Before Growth
                    </Link>
                  </h3>
                  <p>
                    What one sale costs, what one sale earns, and why growth
                    without unit economics is just expensive noise.
                  </p>
                  <div className="module-meta">
                    <span className="badge badge--gold">7 min read</span>
                    <span>Module 03</span>
                  </div>
                </div>
                <Link
                  className="link-arrow module-cta"
                  href="/knowledge-centre/unit-economics-before-growth"
                >
                  Read the article
                </Link>
              </li>
              <li className="module-item">
                <span className="module-num" aria-hidden="true" />
                <div className="module-body">
                  <h3>
                    <Link href="/knowledge-centre/cash-is-oxygen-the-basics-of-flow">
                      Cash Is Oxygen: The Basics of Flow
                    </Link>
                  </h3>
                  <p>
                    Profitable companies die of thirst every year. Learn to read
                    the rhythm of money in and money out.
                  </p>
                  <div className="module-meta">
                    <span className="badge badge--gold">8 min read</span>
                    <span>Module 04</span>
                  </div>
                </div>
                                <Link
                  className="link-arrow module-cta"
                  href="/knowledge-centre/cash-is-oxygen-the-basics-of-flow"
                >
                  Read the article
                </Link>
              </li>
              <li className="module-item">
                <span className="module-num" aria-hidden="true" />
                <div className="module-body">
                  <h3>
                    <Link href="/knowledge-centre/hiring-and-leading-the-first-five">
                      Hiring and Leading the First Five
                    </Link>
                  </h3>
                  <p>
                    The jump from doing to organising — recruiting, delegating
                    and setting standards when everyone wears every hat.
                  </p>
                  <div className="module-meta">
                    <span className="badge badge--gold">8 min read</span>
                    <span>Module 05</span>
                  </div>
                </div>
                                <Link
                  className="link-arrow module-cta"
                  href="/knowledge-centre/hiring-and-leading-the-first-five"
                >
                  Read the article
                </Link>
              </li>
              <li className="module-item">
                <span className="module-num" aria-hidden="true" />
                <div className="module-body">
                  <h3>
                    <Link href="/knowledge-centre/founder-ethics-the-long-game">
                      Founder Ethics: The Long Game
                    </Link>
                  </h3>
                  <p>
                    Reputation compounds like capital. How the family dynasties
                    of history treated counterparties — and what it cost or
                    earned them.
                  </p>
                  <div className="module-meta">
                    <span className="badge badge--gold">6 min read</span>
                    <span>Module 06</span>
                  </div>
                </div>
                                <Link
                  className="link-arrow module-cta"
                  href="/knowledge-centre/founder-ethics-the-long-game"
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
                  src="/images/unsplash-1522071820081-009f0129c71c.jpg"
                  alt="A small team planning together around a wooden table"
                  width={1200}
                  height={800}
                  loading="lazy"
                />
              </figure>
              <div className="article-body">
                <span className="badge badge--gold">Entrepreneurship</span>
                <h3>
                  <Link href="/knowledge-centre/the-one-page-business-plan">
                    The One-Page Business Plan: A Practical Starting Point
                  </Link>
                </h3>
                <p className="article-excerpt">
                  Before the spreadsheets and the pitch decks, there is a single
                  page. A step-by-step guide to writing your first business
                  plan.
                </p>
                <p className="article-meta">
                  Editorial Team <span className="sep">·</span> 8 Dec 2026{" "}
                  <span className="sep">·</span> 6 min read
                </p>
              </div>
            </article>
            <article className="card article-card">
              <figure>
                <Image
                  className="article-media"
                  src="/images/unsplash-1454165804606-c3d57bc86b40.jpg"
                  alt="A strategy meeting with notes and charts"
                  width={1200}
                  height={800}
                  loading="lazy"
                />
              </figure>
              <div className="article-body">
                <span className="badge badge--gold">Entrepreneurship</span>
                <h3>
                  <Link href="/knowledge-centre/unit-economics-before-growth">
                    Unit Economics Before Growth
                  </Link>
                </h3>
                <p className="article-excerpt">
                  What one sale costs, what one sale earns, and why growth
                  without unit economics is just expensive noise.
                </p>
                <p className="article-meta">
                  Editorial Team <span className="sep">·</span> 29 Nov 2026{" "}
                  <span className="sep">·</span> 7 min read
                </p>
              </div>
            </article>
            <article className="card article-card">
              <figure>
                <Image
                  className="article-media"
                  src="/images/unsplash-1517048676732-d65bc937f952.jpg"
                  alt="Colleagues in a trust-building business meeting"
                  width={1200}
                  height={800}
                  loading="lazy"
                />
              </figure>
              <div className="article-body">
                <span className="badge badge--gold">Entrepreneurship</span>
                <h3>
                  <Link href="/knowledge-centre/what-the-court-factors-teach-about-trust">
                    What the Court Factors Teach About Trust
                  </Link>
                </h3>
                <p className="article-excerpt">
                  Long before startups, bankers to princes lived and died by
                  reputation. The lessons translate better than you would
                  think.
                </p>
                <p className="article-meta">
                  Editorial Team <span className="sep">·</span> 20 Nov 2026{" "}
                  <span className="sep">·</span> 6 min read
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
            <h2 id="how-title">Theory Loaded with Practice</h2>
            <p className="lede">
              How the entrepreneurship field keeps itself useful rather than
              merely interesting.
            </p>
          </div>
          <ul className="check-list" style={{ maxWidth: "760px" }}>
            <li>
              <span style={{ maxWidth: "62ch" }}>
                Every module ends with a one-page exercise you can complete the
                same evening.
              </span>
            </li>
            <li>
              <span style={{ maxWidth: "62ch" }}>
                Historical case studies come from documented business history —
                myths are labelled as myths.
              </span>
            </li>
            <li>
              <span style={{ maxWidth: "62ch" }}>
                We teach thinking frameworks, not get-rich formulas; anything
                promising quick riches gets quoted only to be examined.
              </span>
            </li>
            <li>
              <span style={{ maxWidth: "62ch" }}>
                Legal, tax and regulatory questions always end with the same
                advice: consult a licensed professional in your jurisdiction.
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
              <summary>Is this only for tech startups?</summary>
              <div className="faq-answer">
                <p>
                  No. The modules are written for any venture — a bakery, a
                  workshop, an agency, an app. The mechanics of customers, cash
                  and people are the same across trades.
                </p>
              </div>
            </details>
            <details>
              <summary>Do you offer funding or introductions?</summary>
              <div className="faq-answer">
                <p>
                  We do not. Rothschild Brotherhood is an educational community —
                  we provide knowledge and discussion, not capital or
                  connections.
                </p>
              </div>
            </details>
            <details>
              <summary>Can I discuss my business idea with the community?</summary>
              <div className="faq-answer">
                <p>
                  Yes, in general terms. Community discussions are great for
                  frameworks and feedback on how you are thinking. Keep
                  sensitive details private — and see our community principles.
                </p>
              </div>
            </details>
            <details>
              <summary>How is this connected to the Rothschild family?</summary>
              <div className="faq-answer">
                <p>
                  It is not. We study documented business history — including
                  the family’s — as teaching material. We are an independent
                  educational initiative with no affiliation.
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* ================= CONTINUE ================= */}
      <ContinueBand current="/entrepreneurship" tint />

      {/* ================= CTA ================= */}
      <section
        className="cta cta--from-tint on-dark"
        aria-labelledby="cta-title"
      >
        <div className="container cta-inner">
          <p className="kicker kicker--center">Start the Conversation</p>
          <h2 id="cta-title">Building Something? Tell Us.</h2>
          <p className="lede">
            Share where you are stuck — planning, pricing or people — and we
            will point you to the right module or discuss it with you.
          </p>
          <div className="cta-actions">
            <Link className="btn btn--primary btn--lg" href="/contact">
              Make an Enquiry
            </Link>
            <a
              className="btn btn--outline-light btn--lg"
              href={waLink(waMessages.entrepreneurship)}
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
