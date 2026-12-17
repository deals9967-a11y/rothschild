import Image from "next/image";
import Link from "next/link";
import "./styles/home.css";
import { WhatsAppIcon } from "./components/icons";
import { buildMetadata } from "./lib/seo";
import { site, waLink } from "@/content/site";

export const metadata = buildMetadata({
  title: site.name, // the layout title default (no suffix on the home page)
  description: site.description,
  path: "/",
});

/* ---------------------------------------------------------------------------
   Home content (typed, inline — Phase 1 CMS)
   --------------------------------------------------------------------------- */

const heroImage = {
  src: "/images/wiblingen-library-hall.jpg",
  alt: "The baroque library hall of Wiblingen Abbey, Germany, with gilded galleries, marble columns and book-lined walls",
};

const pillars = [
  {
    title: "Historical Archive",
    text: "Trace the documented history of European banking and the financial families that shaped it — with sources, context and care.",
    href: "/historical-archive",
    cta: "Explore the archive",
    icon: (
      <svg
        className="pillar-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3.5 9.5 12 4l8.5 5.5" />
        <path d="M5.6 9.5v8" />
        <path d="M10.2 9.5v8" />
        <path d="M13.8 9.5v8" />
        <path d="M18.4 9.5v8" />
        <path d="M4.6 17.5h14.8" />
        <path d="M3.5 20.2h17" />
      </svg>
    ),
  },
  {
    title: "Financial Literacy",
    text: "Understand money plainly: budgeting, saving, assets, risk and long-term planning — education, never financial advice.",
    href: "/financial-literacy",
    cta: "Learn the fundamentals",
    icon: (
      <svg
        className="pillar-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 5v15" />
        <path d="M8.5 20h7" />
        <path d="M5 7.5h14" />
        <circle cx="12" cy="4.6" r="1" fill="currentColor" stroke="none" />
        <path d="M5 7.5 3.4 12.2" />
        <path d="m5 7.5 1.6 4.7" />
        <path d="M2.4 12.2a2.6 2.6 0 0 0 5.2 0" />
        <path d="M19 7.5 17.4 12.2" />
        <path d="m19 7.5 1.6 4.7" />
        <path d="M16.4 12.2a2.6 2.6 0 0 0 5.2 0" />
      </svg>
    ),
  },
  {
    title: "Entrepreneurship",
    text: "Study business planning, management, ethics and strategy with practical lessons for building sustainable ventures.",
    href: "/entrepreneurship",
    cta: "Build business skills",
    icon: (
      <svg
        className="pillar-icon"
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
  {
    title: "Personal Development",
    text: "Cultivate discipline, integrity, critical thinking and leadership — the habits that outlast circumstances.",
    href: "/personal-development",
    cta: "Develop the individual",
    icon: (
      <svg
        className="pillar-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 6.3C10.1 4.9 7.5 4.4 4.3 4.9v12.9c3.2-.5 5.8 0 7.7 1.4 1.9-1.4 4.5-1.9 7.7-1.4V4.9c-3.2-.5-5.8 0-7.7 1.4z" />
        <path d="M12 6.3v12.9" />
      </svg>
    ),
  },
];

const eras = [
  {
    range: "1744 – 1812",
    title: "The Founder",
    text: "Born in Frankfurt’s Judengasse, Mayer Amschel Rothschild turns a coin-dealing counter into a court bank.",
    src: "/images/mayer-amschel-rothschild.jpg",
    alt: "Portrait of Mayer Amschel Rothschild, founder of the family banking business",
    width: 250,
    height: 360,
    plate: false,
  },
  {
    range: "1812 – 1868",
    title: "The Five Arrows",
    text: "Five sons found five banking houses — London, Paris, Vienna, Frankfurt and Naples — under one motto: unity, integrity, industry.",
    src: "/images/rothschild-coat-of-arms.png",
    alt: "The great coat of arms of the Rothschild family, with the clenched fist holding five arrows",
    width: 500,
    height: 447,
    plate: true,
  },
  {
    range: "1840 – 1901",
    title: "The Industrial Age",
    text: "Railways, mines, the Suez Canal financing and great estates — the family helps underwrite industrial Europe.",
    src: "/images/frankfurt-taunusbahnhof-1850.jpg",
    alt: "The Taunus railway terminus at Frankfurt in 1850, financed by the Rothschilds",
    width: 500,
    height: 335,
    plate: false,
  },
  {
    range: "1901 – Today",
    title: "The Modern Era",
    text: "Wars, rebuilding and renewal: philanthropy, wine estates and a family bank that still trades today.",
    src: "/images/waddesdon-manor.jpg",
    alt: "Waddesdon Manor in Buckinghamshire, England, built by Ferdinand de Rothschild and today in the care of the National Trust",
    width: 500,
    height: 234,
    plate: false,
  },
];

const featuredArticles = [
  {
    badge: "Historical Archive",
    title:
      "From the Judengasse to Five Capitals: The Rise of the Rothschild Banking Houses",
    href: "/knowledge-centre/from-the-judengasse-to-five-capitals",
    excerpt:
      "How a coin-dealing business in one Frankfurt lane grew into a network spanning London, Paris, Vienna and Naples — a documented history.",
    meta: "Editorial Team · 14 Dec 2026 · 9 min read",
    src: "/images/judengasse-house.jpg",
    alt: "The Rothschild family's house in Frankfurt's Judengasse, from an early engraving",
    width: 500,
    height: 778,
  },
  {
    badge: "Financial Literacy",
    title: "Assets and Liabilities, Explained Without Jargon",
    href: "/financial-literacy",
    excerpt:
      "The two words at the heart of every balance sheet — and what they mean for everyday financial decisions.",
    meta: "Editorial Team · 11 Dec 2026 · 7 min read",
    src: "/images/unsplash-1460925895917-afdab827c52f.jpg",
    alt: "A laptop showing analytics charts beside a notebook and coffee, on a clean desk",
    width: 1200,
    height: 800,
  },
  {
    badge: "Entrepreneurship",
    title: "The One-Page Business Plan: A Practical Starting Point",
    href: "/entrepreneurship",
    excerpt:
      "Before the spreadsheets and the pitch decks, there is a single page. A step-by-step guide to writing your first business plan.",
    meta: "Editorial Team · 8 Dec 2026 · 6 min read",
    src: "/images/unsplash-1522071820081-009f0129c71c.jpg",
    alt: "A small team planning together around a wooden table in a bright workspace",
    width: 1200,
    height: 800,
  },
];

const steps = [
  {
    num: "01",
    title: "Explore Freely",
    text: "Read articles and research across history, finance, business and personal growth. Everything is open — no account needed.",
  },
  {
    num: "02",
    title: "Join the Discussion",
    text: "Take part in community discussions, learning events and Q&A sessions — always voluntarily, and always at your own pace.",
  },
  {
    num: "03",
    title: "Make an Enquiry",
    text: "Questions about our content or programmes? Reach the team through the enquiry form or WhatsApp — no commitment required.",
  },
];

/* ---------------------------------------------------------------------------
   Page
   --------------------------------------------------------------------------- */

export default function HomePage() {
  return (
    <main id="main">
      {/* ================= HERO ================= */}
      <section className="hero on-dark">
        <Image
          className="hero-media"
          src={heroImage.src}
          alt={heroImage.alt}
          fill
          priority
          sizes="100vw"
        />
        <div className="container hero-inner">
          <p className="kicker">Welcome to Rothschild Brotherhood</p>
          <h1>
            Knowledge Is the Foundation of a <em>Lasting Legacy</em>.
          </h1>
          <p className="hero-lede">
            An independent educational community for historical research,
            financial literacy, entrepreneurship, leadership and personal
            development — open to curious minds in the United States,
            Scandinavia and beyond.
          </p>
          <div className="hero-actions">
            <Link className="btn btn--primary btn--lg" href="/contact">
              Make an Enquiry
            </Link>
            <a
              className="btn btn--outline-light btn--lg"
              href={waLink()}
              target="_blank"
              rel="noopener"
            >
              <WhatsAppIcon />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ================= WHO WE ARE ================= */}
      <section className="section bridge-from-dark" aria-labelledby="intro-title">
        <div className="container intro-grid">
          <div className="intro-side">
            <p className="kicker">Who We Are</p>
            <ul className="intro-meta">
              <li>Open educational community</li>
              <li>Every background welcome</li>
              <li>United States &amp; Scandinavia</li>
            </ul>
          </div>
          <div className="intro-body">
            <h2 id="intro-title" className="sr-only">
              Who we are
            </h2>
            <p>
              Rothschild Brotherhood exists to encourage individuals to explore
              the principles of financial responsibility, business development,
              intellectual growth and generational planning — through
              historical research, educational resources and open discussion.
            </p>
            <p>
              Whether your interest is history, entrepreneurship, financial
              education or personal growth, you are welcome to explore our
              learning resources freely, and at your own pace.
            </p>
            <Link className="link-arrow" href="/historical-archive">
              Discover Our History
            </Link>
          </div>
        </div>
      </section>

      {/* ================= FOUR PILLARS ================= */}
      <section
        className="section"
        aria-labelledby="pillars-title"
        style={{ paddingTop: 0 }}
      >
        <div className="container">
          <div className="section-head">
            <p className="kicker">Our Four Pillars</p>
            <h2 id="pillars-title">One Community. Four Disciplines.</h2>
            <p className="lede">
              Every article, research piece and discussion in the Knowledge
              Centre belongs to one of four fields of study.
            </p>
          </div>

          <div className="pillars-grid">
            {pillars.map((pillar) => (
              <article key={pillar.title} className="card pillar-card">
                <div className="pillar-top">{pillar.icon}</div>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
                <Link className="link-arrow" href={pillar.href}>
                  {pillar.cta}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= THE FAMILY: THREE CENTURIES (preview) ================= */}
      <section className="section timeline on-dark" aria-labelledby="timeline-title">
        <div className="container">
          <div className="section-head section-head--center">
            <p className="kicker kicker--center">The Name We Study</p>
            <h2 id="timeline-title">One Family, Three Centuries</h2>
            <p className="lede lede--center">
              From a single lane in Frankfurt to banking houses across Europe —
              the documented story behind the name, in four chapters.
            </p>
          </div>

          <div className="timeline-rail">
            {eras.map((era) => (
              <article key={era.title} className="era">
                <figure className={`era-media${era.plate ? " era-media--plate" : ""}`}>
                  <Image
                    src={era.src}
                    alt={era.alt}
                    width={era.width}
                    height={era.height}
                    loading="lazy"
                  />
                </figure>
                <p className="era-range">{era.range}</p>
                <h3>{era.title}</h3>
                <p className="era-text">{era.text}</p>
              </article>
            ))}
          </div>

          <div className="timeline-cta">
            <Link className="link-arrow" href="/historical-archive">
              Explore the full Historical Archive
            </Link>
            <p className="timeline-note">
              Portraits &amp; places via Wikimedia Commons — full credits on
              the archive page.
            </p>
          </div>
        </div>
      </section>

      {/* ================= LATEST ARTICLES ================= */}
      <section className="section articles-band" aria-labelledby="articles-title">
        <div className="container">
          <div className="articles-head">
            <div className="section-head">
              <p className="kicker">From the Knowledge Centre</p>
              <h2 id="articles-title">Latest Articles &amp; Research</h2>
            </div>
            <Link className="link-arrow" href="/knowledge-centre">
              Browse all articles
            </Link>
          </div>

          <div className="articles-grid">
            {featuredArticles.map((article) => (
              <article key={article.title} className="card article-card">
                <figure>
                  <Image
                    className="article-media"
                    src={article.src}
                    alt={article.alt}
                    width={article.width}
                    height={article.height}
                    loading="lazy"
                  />
                </figure>
                <div className="article-body">
                  <span className="badge badge--gold">{article.badge}</span>
                  <h3>
                    <Link href={article.href}>{article.title}</Link>
                  </h3>
                  <p className="article-excerpt">{article.excerpt}</p>
                  <p className="article-meta">{article.meta}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= HOW TO TAKE PART ================= */}
      <section className="section" aria-labelledby="steps-title">
        <div className="container">
          <div className="section-head">
            <p className="kicker">How to Take Part</p>
            <h2 id="steps-title">Learning Without Pressure</h2>
            <p className="lede">
              Three steps — none of which requires an account, a payment, or a
              commitment.
            </p>
          </div>

          <div className="steps-grid">
            {steps.map((step) => (
              <div key={step.num} className="step">
                <p className="step-num">{step.num}</p>
                <div className="step-rule" />
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>

          <div className="steps-note">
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
              <strong>Participation is always voluntary.</strong> If paid
              membership is introduced later, all prices, conditions,
              cancellation and refund terms will be published in full before
              any payment is taken.
            </p>
          </div>
        </div>
      </section>

      {/* ================= CLOSING CTA ================= */}
      <section className="cta on-dark" aria-labelledby="cta-title">
        <div className="container cta-inner">
          <p className="kicker kicker--center">Start the Conversation</p>
          <h2 id="cta-title">Have a Question? Let’s Talk.</h2>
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
              <WhatsAppIcon />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
