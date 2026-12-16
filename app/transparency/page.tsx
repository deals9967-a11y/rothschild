import type { Metadata } from "next";
import Link from "next/link";
import { WhatsAppIcon } from "@/app/components/icons";
import { waLink, waMessages } from "@/content/site";

export const metadata: Metadata = {
  title: "Transparency",
  description:
    "Our independence, sources, editorial method, funding and corrections policy — stated plainly.",
};

export default function TransparencyPage() {
  return (
    <main id="main">
      {/* ================= PAGE HERO ================= */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="crumb-sep">/</span>
            <span aria-current="page">Transparency</span>
          </nav>
          <p className="kicker">Transparency</p>
          <h1>Who We Are — and Who We Are Not</h1>
          <p className="lede">
            Clear answers about our independence, our sources, our funding and
            our limits. A site that teaches critical thinking should practise
            it publicly.
          </p>
        </div>
      </section>

      {/* ================= BODY ================= */}
      <section
        className="section bridge-from-dark"
        aria-label="Transparency statements"
      >
        <div className="container content-grid">
          <aside>
            <nav className="side-nav" aria-label="On this page">
              <p className="side-nav-title">On this page</p>
              <a href="#tr-1">
                <span className="side-num">01</span>Our independence
              </a>
              <a href="#tr-2">
                <span className="side-num">02</span>Why the Rothschild name
              </a>
              <a href="#tr-3">
                <span className="side-num">03</span>Sources & editorial method
              </a>
              <a href="#tr-4">
                <span className="side-num">04</span>What we do not do
              </a>
              <a href="#tr-5">
                <span className="side-num">05</span>Corrections & funding
              </a>
            </nav>
            <p className="side-note">
              <strong>Short version.</strong> Rothschild Brotherhood is an
              independent educational initiative. We are not affiliated with,
              endorsed by or connected to the Rothschild family or any of its
              businesses.
            </p>
          </aside>

          <article className="prose">
            <h2 id="tr-1">Our independence</h2>
            <p>
              Rothschild Brotherhood is an <strong>independent educational initiative</strong>. We are not
              affiliated with, endorsed by, sponsored by or connected to the
              Rothschild family, Rothschild & Co, or any of the family’s
              businesses, foundations or estates — past or present.
            </p>
            <p>
              We chose the name because the family’s documented history is one
              of the clearest lenses through which to teach finance, business
              and critical thinking. It is a subject of study for us, exactly
              as the Medici, the Fuggers or the House of Morgan might be.
            </p>

            <h2 id="tr-2">Why the Rothschild name</h2>
            <p>
              Few families in modern history are as thoroughly documented — or
              as thoroughly mythologised. That combination is precisely what
              makes them useful to teach:
            </p>
            <ul>
              <li>
                The real record demonstrates durable lessons: trust,
                information networks, long-term thinking, family governance.
              </li>
              <li>
                The legends demonstrate something else entirely: how myths
                form, why they persist, and how to dismantle them with sources.
              </li>
            </ul>
            <p>
              Teaching both, clearly separated, is our method. You can read it
              in action in the Historical Archive’s <Link className="link-inline" href="/historical-archive">Record vs Legend</Link> section.
            </p>

            <h2 id="tr-3">Sources & editorial method</h2>
            <p>
              Historical claims in our articles are anchored to named sources —
              primarily the published record (scholarly histories such as Niall
              Ferguson’s two-volume <em>The House of Rothschild</em>, the
              Rothschild Archive’s published materials, and standard reference
              works). When we retell a popular story that the record does not
              support, we label it as a legend and say where it came from.
            </p>
            <p>
              Educational articles in financial literacy, entrepreneurship and
              personal development are general education only. They do not
              constitute financial, legal, tax or professional advice, and
              they never consider any reader’s personal circumstances.
            </p>

            <h2 id="tr-4">What we do not do</h2>
            <ul>
              <li>
                <strong>We do not sell investments or advice.</strong> Nothing
                on this site is a recommendation to buy, sell or hold anything.
              </li>
              <li>
                <strong>We do not act for the family.</strong> No statements
                here represent the Rothschild family or its businesses.
              </li>
              <li>
                <strong>We do not run paid endorsements.</strong> No sponsored
                lessons, no advertising disguised as articles, no affiliate
                links inside content.
              </li>
              <li>
                <strong>We do not promote conspiracy theories.</strong> We
                examine them as historical and social phenomena — labelled,
                sourced and dissected.
              </li>
            </ul>

            <h2 id="tr-5">Corrections & funding</h2>
            <p>
              <strong>Corrections.</strong> Errors of fact, once confirmed, are
              corrected openly — the corrected text stays up, with a note. If
              you believe something here is wrong, <Link className="link-inline" href="/contact">write to us</Link>; that is
              a contribution, not a complaint.
            </p>
            <p>
              <strong>Funding.</strong> Rothschild Brotherhood currently runs
              without membership fees: reading is free, the community is free,
              and our programmes are free during the founding phase. If paid
              membership is ever introduced, every price, condition,
              cancellation and refund term will be published in full before
              any payment is taken.
            </p>
            <p>
              <strong>Images.</strong> Historical images used across the site
              are drawn from public-domain and freely licensed collections
              (notably Wikimedia Commons), with credits maintained in the
              repository’s image credits record.
            </p>

            <blockquote className="pull-quote">
              Demand receipts. From us, from anyone, always.
              <cite>— Our editorial promise</cite>
            </blockquote>
          </article>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="cta on-dark" aria-labelledby="cta-title">
        <div className="container cta-inner">
          <p className="kicker kicker--center">Hold Us to It</p>
          <h2 id="cta-title">See Something? Say Something.</h2>
          <p className="lede">
            Corrections, questions and challenges make this site better. Send
            yours — we publish what we fix.
          </p>
          <div className="cta-actions">
            <Link className="btn btn--primary btn--lg" href="/contact">
              Make an Enquiry
            </Link>
            <a
              className="btn btn--outline-light btn--lg"
              href={waLink(waMessages.transparency)}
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
