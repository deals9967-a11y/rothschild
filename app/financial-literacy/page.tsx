import Image from "next/image";
import { Breadcrumb } from "@/app/components/Breadcrumb";
import { buildMetadata } from "@/app/lib/seo";
import Link from "next/link";
import { ContinueBand } from "@/app/components/ContinueBand";
import { WhatsAppIcon } from "@/app/components/icons";
import { waLink, waMessages } from "@/content/site";

export const metadata = buildMetadata({
  title: "Financial Literacy",
  description: "Money explained plainly — budgeting, saving, assets, risk and long-term planning. Education, never financial advice.",
  path: "/financial-literacy",
});

export default function FinancialLiteracyPage() {
  return (
    <main id="main">
      {/* ================= PAGE HERO ================= */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Knowledge Centre", href: "/knowledge-centre" }, { label: "Financial Literacy" }]} />
          <p className="kicker">Knowledge Centre — A Field of Study</p>
          <h1>Financial Literacy</h1>
          <p className="lede">
            Money explained plainly — budgeting, saving, assets, risk and
            long-term planning. Education for life, never financial advice.
          </p>
          <div className="page-hero-actions">
            <a className="btn btn--primary btn--lg" href="#path">
              Start the Learning Path
            </a>
            <a
              className="btn btn--outline-light btn--lg"
              href={waLink(waMessages.financial)}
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
              <strong>Editorial note.</strong> We explain how money works — we
              never recommend specific investments. Anything that affects your
              wallet deserves a licensed adviser who knows your situation.
            </p>
          </aside>
          <div>
            <div className="section-head">
              <p className="kicker">Start Here</p>
              <h2 id="path-title" style={{ marginBottom: ".4em" }}>
                The Foundations of Financial Literacy
              </h2>
            </div>
            <div className="prose" style={{ marginTop: "1.2em" }}>
              <p className="prose-lead">
                Financial literacy is a vocabulary and an arithmetic — a working
                command of the words on a bank statement, a payslip, a loan
                agreement and a budget. It is learnable, unglamorous, and
                quietly decisive. Four questions organise everything in this
                field.
              </p>
              <h3>The four questions</h3>
              <p>
                Where does money come from — income, and what actually lands
                after tax. Where does it go — expenses, tracked rather than
                guessed. What do I own and what do I owe — assets against
                liabilities, the two sides of every balance sheet since banking
                began. And what does time do to it — interest, compounding and
                inflation, working either for you or against you, every single
                year.
              </p>
              <h3>Why it matters</h3>
              <p>
                The same arithmetic that grows savings also grows debt; the
                mechanism never rests and never takes sides. Knowing how it
                works is the difference between using it and being used by it.
                This is why our modules start with plain explanation — a
                budget, a balance sheet, a compounding calculation — before
                anything else.
              </p>
              <h3>How to use it</h3>
              <p>
                Read the modules in order if you are new to the subject; each
                one builds on the last. And keep the boundary in mind: we teach
                how financial tools work. We never tell you what to do with
                your own money — that is the job of regulated, qualified
                advisers, and our{" "}
                <Link className="link-inline" href="/disclaimer">
                  educational disclaimer
                </Link>{" "}
                draws the line clearly.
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
                Read in order or jump to what you need. Each module stands
                alone, uses everyday language, and takes about ten minutes.
              </p>
            </div>
            <ol className="module-list">
              <li className="module-item">
                <span className="module-num" aria-hidden="true" />
                <div className="module-body">
                  <h3>
                    <Link href="/knowledge-centre/where-money-goes-a-first-budget">
                      Where Money Goes: A First Budget
                    </Link>
                  </h3>
                  <p>
                    Build a simple picture of what you earn, what you spend, and
                    where the two disagree — the foundation every other skill
                    sits on.
                  </p>
                  <div className="module-meta">
                    <span className="badge badge--gold">6 min read</span>
                    <span>Module 01</span>
                  </div>
                </div>
                <Link
                  className="link-arrow module-cta"
                  href="/knowledge-centre/where-money-goes-a-first-budget"
                >
                  Read the article
                </Link>
              </li>
              <li className="module-item">
                <span className="module-num" aria-hidden="true" />
                <div className="module-body">
                  <h3>
                    <Link href="/knowledge-centre/paying-yourself-first-saving-habits">
                      Paying Yourself First: Saving Habits
                    </Link>
                  </h3>
                  <p>
                    Why the order of your payday matters more than its size, and
                    how to build an emergency buffer without misery.
                  </p>
                  <div className="module-meta">
                    <span className="badge badge--gold">6 min read</span>
                    <span>Module 02</span>
                  </div>
                </div>
                                <Link
                  className="link-arrow module-cta"
                  href="/knowledge-centre/paying-yourself-first-saving-habits"
                >
                  Read the article
                </Link>
              </li>
              <li className="module-item">
                <span className="module-num" aria-hidden="true" />
                <div className="module-body">
                  <h3>
                    <Link href="/knowledge-centre/assets-and-liabilities-explained-without-jargon">
                      Assets and Liabilities, Explained Without Jargon
                    </Link>
                  </h3>
                  <p>
                    The two words at the heart of every balance sheet — and what
                    they mean for everyday financial decisions.
                  </p>
                  <div className="module-meta">
                    <span className="badge badge--gold">7 min read</span>
                    <span>Module 03</span>
                  </div>
                </div>
                <Link
                  className="link-arrow module-cta"
                  href="/knowledge-centre/assets-and-liabilities-explained-without-jargon"
                >
                  Read the article
                </Link>
              </li>
              <li className="module-item">
                <span className="module-num" aria-hidden="true" />
                <div className="module-body">
                  <h3>
                    <Link href="/knowledge-centre/debt-a-tool-not-a-sin">
                      Debt: A Tool, Not a Sin
                    </Link>
                  </h3>
                  <p>
                    Interest rates, good leverage and expensive traps — how to
                    tell a loan that builds from a loan that buries.
                  </p>
                  <div className="module-meta">
                    <span className="badge badge--gold">7 min read</span>
                    <span>Module 04</span>
                  </div>
                </div>
                                <Link
                  className="link-arrow module-cta"
                  href="/knowledge-centre/debt-a-tool-not-a-sin"
                >
                  Read the article
                </Link>
              </li>
              <li className="module-item">
                <span className="module-num" aria-hidden="true" />
                <div className="module-body">
                  <h3>
                    <Link href="/knowledge-centre/inflation-the-quiet-force">
                      Inflation: The Quiet Force
                    </Link>
                  </h3>
                  <p>
                    What purchasing power really means, why cash under the
                    mattress loses yearly, and what history teaches about
                    eroding currencies.
                  </p>
                  <div className="module-meta">
                    <span className="badge badge--gold">6 min read</span>
                    <span>Module 05</span>
                  </div>
                </div>
                                <Link
                  className="link-arrow module-cta"
                  href="/knowledge-centre/inflation-the-quiet-force"
                >
                  Read the article
                </Link>
              </li>
              <li className="module-item">
                <span className="module-num" aria-hidden="true" />
                <div className="module-body">
                  <h3>
                    <Link href="/knowledge-centre/time-in-the-market-compounding-basics">
                      Time in the Market: Compounding Basics
                    </Link>
                  </h3>
                  <p>
                    The mathematics of patience — how compound interest rewards
                    early starters, and why history’s great fortunes were built
                    on decades, not days.
                  </p>
                  <div className="module-meta">
                    <span className="badge badge--gold">8 min read</span>
                    <span>Module 06</span>
                  </div>
                </div>
                                <Link
                  className="link-arrow module-cta"
                  href="/knowledge-centre/time-in-the-market-compounding-basics"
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
                  src="/images/unsplash-1554224155-6726b3ff858f.jpg"
                  alt="Calculator and financial worksheets on a desk"
                  width={1200}
                  height={800}
                  loading="lazy"
                />
              </figure>
              <div className="article-body">
                <span className="badge badge--gold">Financial Literacy</span>
                <h3>
                  <Link href="/knowledge-centre/assets-and-liabilities-explained-without-jargon">
                    Assets and Liabilities, Explained Without Jargon
                  </Link>
                </h3>
                <p className="article-excerpt">
                  The two words at the heart of every balance sheet — and what
                  they mean for everyday financial decisions.
                </p>
                <p className="article-meta">
                  Editorial Team <span className="sep">·</span> 11 Dec 2026{" "}
                  <span className="sep">·</span> 7 min read
                </p>
              </div>
            </article>
            <article className="card article-card">
              <figure>
                <Image
                  className="article-media"
                  src="/images/unsplash-1579621970563-ebec7560ff3e.jpg"
                  alt="A jar of coins representing savings"
                  width={1200}
                  height={800}
                  loading="lazy"
                />
              </figure>
              <div className="article-body">
                <span className="badge badge--gold">Financial Literacy</span>
                <h3>
                  <Link href="/knowledge-centre/the-50-30-20-method-a-first-budget-that-sticks">
                    The 50/30/20 Method: A First Budget That Sticks
                  </Link>
                </h3>
                <p className="article-excerpt">
                  A one-evening budgeting framework that survives contact with
                  real life — with a worked example.
                </p>
                <p className="article-meta">
                  Editorial Team <span className="sep">·</span> 2 Dec 2026{" "}
                  <span className="sep">·</span> 6 min read
                </p>
              </div>
            </article>
            <article className="card article-card">
              <figure>
                <Image
                  className="article-media"
                  src="/images/unsplash-1460925895917-afdab827c52f.jpg"
                  alt="A laptop showing financial charts"
                  width={1200}
                  height={800}
                  loading="lazy"
                />
              </figure>
              <div className="article-body">
                <span className="badge badge--gold">Financial Literacy</span>
                <h3>
                  <Link href="/knowledge-centre/what-is-compound-interest-really">
                    What Is Compound Interest, Really?
                  </Link>
                </h3>
                <p className="article-excerpt">
                  Einstein is said to have called it the eighth wonder — the
                  real story of patience, and the arithmetic to prove it.
                </p>
                <p className="article-meta">
                  Editorial Team <span className="sep">·</span> 24 Nov 2026{" "}
                  <span className="sep">·</span> 8 min read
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
            <h2 id="how-title">Plain Words, Honest Numbers</h2>
            <p className="lede">
              Four rules we hold ourselves to in every financial literacy piece
              we publish.
            </p>
          </div>
          <ul className="check-list" style={{ maxWidth: "760px" }}>
            <li>
              <span style={{ maxWidth: "62ch" }}>
                Every concept is explained in everyday language first — jargon
                is translated on the page, never assumed.
              </span>
            </li>
            <li>
              <span style={{ maxWidth: "62ch" }}>
                We teach with worked examples and historical cases, not
                predictions or recommendations.
              </span>
            </li>
            <li>
              <span style={{ maxWidth: "62ch" }}>
                If a topic needs a licensed adviser (yours), we say so — and we
                say it early.
              </span>
            </li>
            <li>
              <span style={{ maxWidth: "62ch" }}>
                No course, tool or platform on this page is sponsored. We sell
                education, nothing else.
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
              <summary>Is this financial advice?</summary>
              <div className="faq-answer">
                <p>
                  No. Everything here is general education about how money
                  works. We never recommend specific investments, and nothing
                  on this site considers your personal circumstances. For
                  decisions, speak with a licensed adviser in your country.
                </p>
              </div>
            </details>
            <details>
              <summary>How long does the full path take?</summary>
              <div className="faq-answer">
                <p>
                  About one hour of reading in total. Many readers finish one
                  module with their morning coffee and come back for the next.
                </p>
              </div>
            </details>
            <details>
              <summary>Which country’s rules do you cover?</summary>
              <div className="faq-answer">
                <p>
                  The concepts are universal — budgets, interest and risk
                  behave the same everywhere. Specific products and tax rules
                  differ by country, so we keep examples general and flag where
                  local rules matter.
                </p>
              </div>
            </details>
            <details>
              <summary>Can I use this to teach my children?</summary>
              <div className="faq-answer">
                <p>
                  Yes — family learning is one of our pillars. The
                  family-and-money module is written to be read aloud and
                  discussed at the dinner table.
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* ================= CONTINUE ================= */}
      {/* prev description follows this page's mockup wording (not the
          canonical map) — see design/financial-literacy.html */}
      <ContinueBand
        current="/financial-literacy"
        tint
        prev={{
          href: "/historical-archive",
          label: "Historical Archive",
          description: "The documented history behind the name we study.",
        }}
      />

      {/* ================= CTA ================= */}
      <section
        className="cta cta--from-tint on-dark"
        aria-labelledby="cta-title"
      >
        <div className="container cta-inner">
          <p className="kicker kicker--center">Start the Conversation</p>
          <h2 id="cta-title">Money Questions? Just Ask.</h2>
          <p className="lede">
            If something in this field still feels unclear, tell us — your
            question often becomes our next article.
          </p>
          <div className="cta-actions">
            <Link className="btn btn--primary btn--lg" href="/contact">
              Make an Enquiry
            </Link>
            <a
              className="btn btn--outline-light btn--lg"
              href={waLink(waMessages.financial)}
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
