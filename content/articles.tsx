/* ==========================================================================
   ARTICLES — typed content file (Phase 1 CMS)
   content/articles.tsx

   Article cards for the Knowledge Centre hub, plus the full body of every
   published article. The [slug] route renders from here; adding an article
   = add a card (with slug) + an entry in `articles`. Cards without a slug
   link to their field page until the article body exists.
   ========================================================================== */
import type { ReactNode } from "react";

export type ArticleImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type FieldKey =
  | "archive"
  | "financial"
  | "entrepreneurship"
  | "personal";

export const fieldHrefs: Record<FieldKey, string> = {
  archive: "/historical-archive",
  financial: "/financial-literacy",
  entrepreneurship: "/entrepreneurship",
  personal: "/personal-development",
};

export type ArticleCard = {
  /** Set when a full article page exists — the card then links to it. */
  slug?: string;
  field: FieldKey;
  fieldLabel: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  image: ArticleImage;
};

/** Where an article card points: the article route, or its field page. */
export function articleHref(card: Pick<ArticleCard, "slug" | "field">): string {
  return card.slug ? `/knowledge-centre/${card.slug}` : fieldHrefs[card.field];
}

/* --------------------------------------------------------------------------
   Article cards — Knowledge Centre hub, grouped by field.
   -------------------------------------------------------------------------- */

export const featuredCard: ArticleCard = {
  slug: "from-the-judengasse-to-five-capitals",
  field: "archive",
  fieldLabel: "Historical Archive",
  title:
    "From the Judengasse to Five Capitals: The Rise of the Rothschild Banking Houses",
  excerpt:
    "How a coin-dealing business in one Frankfurt lane grew into a network spanning London, Paris, Vienna and Naples — and what the five brothers’ system of trust, couriers and unity can still teach about organisation.",
  author: "Editorial Team",
  date: "14 Dec 2026",
  readTime: "9 min read",
  image: {
    src: "/images/elector-hesse-treasure.jpg",
    alt: "Moritz Daniel Oppenheim's painting of the Elector of Hesse entrusting Mayer Amschel Rothschild with his treasure",
    width: 500,
    height: 411,
  },
};

export const archiveCards: ArticleCard[] = [
  featuredCard,
  {
    field: "archive",
    fieldLabel: "Historical Archive",
    title: "Waterloo: The Legend vs The Record",
    excerpt:
      "Did Nathan Rothschild crash the market with secret news of victory? The documented answer is stranger — and more instructive — than the myth.",
    author: "Editorial Team",
    date: "13 Dec 2026",
    readTime: "7 min read",
    image: {
      src: "/images/nathan-mayer-rothschild-500.jpg",
      alt: "Portrait of Nathan Mayer Rothschild",
      width: 1200,
      height: 800,
    },
  },
  {
    field: "archive",
    fieldLabel: "Historical Archive",
    title: "Walter Rothschild and His Zebras",
    excerpt:
      "The 2nd Lord Rothschild drove to Buckingham Palace in a carriage pulled by zebras — and built one of history’s great natural history collections.",
    author: "Editorial Team",
    date: "15 Nov 2026",
    readTime: "4 min read",
    image: {
      src: "/images/walter-rothschild-zebras.jpg",
      alt: "Walter Rothschild in a carriage drawn by zebras",
      width: 1200,
      height: 800,
    },
  },
];

export const financialCards: ArticleCard[] = [
  {
    field: "financial",
    fieldLabel: "Financial Literacy",
    title: "Assets and Liabilities, Explained Without Jargon",
    excerpt:
      "The two words at the heart of every balance sheet — and what they mean for everyday financial decisions.",
    author: "Editorial Team",
    date: "11 Dec 2026",
    readTime: "7 min read",
    image: {
      src: "/images/unsplash-1554224155-6726b3ff858f.jpg",
      alt: "Calculator and financial worksheets on a desk",
      width: 1200,
      height: 800,
    },
  },
  {
    field: "financial",
    fieldLabel: "Financial Literacy",
    title: "The 50/30/20 Method: A First Budget That Sticks",
    excerpt:
      "A one-evening budgeting framework that survives contact with real life — with a worked example.",
    author: "Editorial Team",
    date: "2 Dec 2026",
    readTime: "6 min read",
    image: {
      src: "/images/unsplash-1579621970563-ebec7560ff3e.jpg",
      alt: "A jar of coins representing savings",
      width: 1200,
      height: 800,
    },
  },
  {
    field: "financial",
    fieldLabel: "Financial Literacy",
    title: "What Is Compound Interest, Really?",
    excerpt:
      "Einstein is said to have called it the eighth wonder — the real story of patience, and the arithmetic to prove it.",
    author: "Editorial Team",
    date: "24 Nov 2026",
    readTime: "8 min read",
    image: {
      src: "/images/unsplash-1460925895917-afdab827c52f.jpg",
      alt: "A laptop showing financial charts",
      width: 1200,
      height: 800,
    },
  },
];

export const entrepreneurshipCards: ArticleCard[] = [
  {
    field: "entrepreneurship",
    fieldLabel: "Entrepreneurship",
    title: "The One-Page Business Plan: A Practical Starting Point",
    excerpt:
      "Before the spreadsheets and the pitch decks, there is a single page. A step-by-step guide to writing your first business plan.",
    author: "Editorial Team",
    date: "8 Dec 2026",
    readTime: "6 min read",
    image: {
      src: "/images/unsplash-1522071820081-009f0129c71c.jpg",
      alt: "A small team planning together around a wooden table",
      width: 1200,
      height: 800,
    },
  },
  {
    field: "entrepreneurship",
    fieldLabel: "Entrepreneurship",
    title: "Unit Economics Before Growth",
    excerpt:
      "What one sale costs, what one sale earns, and why growth without unit economics is just expensive noise.",
    author: "Editorial Team",
    date: "29 Nov 2026",
    readTime: "7 min read",
    image: {
      src: "/images/unsplash-1454165804606-c3d57bc86b40.jpg",
      alt: "A strategy meeting with notes and charts",
      width: 1200,
      height: 800,
    },
  },
  {
    field: "entrepreneurship",
    fieldLabel: "Entrepreneurship",
    title: "What the Court Factors Teach About Trust",
    excerpt:
      "Long before startups, bankers to princes lived and died by reputation. The lessons translate better than you would think.",
    author: "Editorial Team",
    date: "20 Nov 2026",
    readTime: "6 min read",
    image: {
      src: "/images/unsplash-1461749280684-dccba630e2f6.jpg",
      alt: "A laptop showing code being written",
      width: 1200,
      height: 800,
    },
  },
];

export const personalCards: ArticleCard[] = [
  {
    field: "personal",
    fieldLabel: "Personal Development",
    title: "The Discipline Ledger: Small Habits, Compounded",
    excerpt:
      "A one-page system for tracking the habits that matter — and why consistency beats intensity every time.",
    author: "Editorial Team",
    date: "6 Dec 2026",
    readTime: "6 min read",
    image: {
      src: "/images/unsplash-1495474472287-4d71bcdd2085.jpg",
      alt: "A quiet study corner with coffee and an open book",
      width: 1200,
      height: 800,
    },
  },
  {
    field: "personal",
    fieldLabel: "Personal Development",
    title: "Reading Like an Investor in History",
    excerpt:
      "How to read primary sources and serious books with a pencil — a lost skill with outsized returns.",
    author: "Editorial Team",
    date: "28 Nov 2026",
    readTime: "7 min read",
    image: {
      src: "/images/unsplash-1450101499163-c8848c66ca85.jpg",
      alt: "A notebook and pen for journaling",
      width: 1200,
      height: 800,
    },
  },
  {
    field: "personal",
    fieldLabel: "Personal Development",
    title: "The First Hour: How History’s Great Minds Started the Day",
    excerpt:
      "The morning routines that actually appear in the record — separated from the Instagram version.",
    author: "Editorial Team",
    date: "19 Nov 2026",
    readTime: "5 min read",
    image: {
      src: "/images/unsplash-1529156069898-49953e39b3ac.jpg",
      alt: "A group in animated discussion",
      width: 1200,
      height: 800,
    },
  },
];

/** Related articles shown under the featured article. */
export const relatedCards: ArticleCard[] = [
  {
    field: "archive",
    fieldLabel: "Historical Archive",
    title: "Waterloo: The Legend vs The Record",
    excerpt:
      "The full anatomy of the most famous Rothschild myth — what happened, what did not, and how we know.",
    author: "Editorial Team",
    date: "13 Dec 2026",
    readTime: "7 min read",
    image: {
      src: "/images/nathan-mayer-rothschild-500.jpg",
      alt: "Portrait of Nathan Mayer Rothschild",
      width: 1200,
      height: 800,
    },
  },
  {
    field: "archive",
    fieldLabel: "Historical Archive",
    title: "Financing the Railway Age",
    excerpt:
      "From the Taunus line to the Nord railway, the family helped underwrite the infrastructure of industrial Europe.",
    author: "Editorial Team",
    date: "5 Dec 2026",
    readTime: "6 min read",
    image: {
      src: "/images/frankfurt-taunusbahnhof-1850.jpg",
      alt: "The Taunus railway terminus at Frankfurt, 1850",
      width: 1200,
      height: 800,
    },
  },
  {
    field: "archive",
    fieldLabel: "Historical Archive",
    title: "Goût Rothschild: The Great Houses",
    excerpt:
      "Waddesdon, Ferrières, Mentmore — the family’s architectural legacy, and how a fortune became a way of living.",
    author: "Editorial Team",
    date: "1 Dec 2026",
    readTime: "7 min read",
    image: {
      src: "/images/waddesdon-manor.jpg",
      alt: "Waddesdon Manor in Buckinghamshire",
      width: 1200,
      height: 800,
    },
  },
];

/* --------------------------------------------------------------------------
   Full articles — the [slug] route renders these bodies.
   -------------------------------------------------------------------------- */

export type ArticleSection = {
  /** Anchor id used by the side-nav and the h2. */
  id: string;
  num: string;
  title: string;
};

export type ArticleBlock =
  | { kind: "p"; lead?: boolean; children: ReactNode }
  | { kind: "h2"; id: string; children: ReactNode }
  | { kind: "ul"; items: ReactNode[] }
  | { kind: "figure"; image: ArticleImage; caption: ReactNode }
  | { kind: "quote"; children: ReactNode; cite: string };

export type Article = {
  slug: string;
  /** Kicker above the title. */
  kicker: string;
  title: string;
  /** Short name for the breadcrumb. */
  shortTitle: string;
  lede: string;
  description: string; // meta description
  byline: { author: string; date: string; readTime: string };
  /** ISO date (YYYY-MM-DD) for structured data — the visible date stays
   * in byline.date. */
  publishedAt?: string;
  heroImage: ArticleImage;
  heroCaption: ReactNode;
  sections: ArticleSection[];
  body: ArticleBlock[];
  tags: string[];
  /** Article-specific WhatsApp message (Ask About This Article). */
  waMessage: string;
  related: ArticleCard[];
  continue: {
    prev: { href: string; label: string; description: string };
    next: { href: string; label: string; description: string };
  };
};

export const articles: Article[] = [
  {
    slug: "from-the-judengasse-to-five-capitals",
    kicker: "Historical Archive — The Five Arrows",
    title:
      "From the Judengasse to Five Capitals: The Rise of the Rothschild Banking Houses",
    shortTitle: "From the Judengasse to Five Capitals",
    lede: "How a coin-dealing business in one Frankfurt lane grew into a network spanning London, Paris, Vienna and Naples — a documented history, with the myths marked and the lessons drawn.",
    description:
      "How a coin-dealing business in one Frankfurt lane grew into a network spanning London, Paris, Vienna and Naples — a documented history.",
    byline: {
      author: "the Editorial Team",
      date: "14 December 2026",
      readTime: "9 minute read",
    },
    publishedAt: "2026-12-14",
    heroImage: {
      src: "/images/judengasse-house.jpg",
      alt: "The Rothschild family's house in the Judengasse in Frankfurt, from an early engraving",
      width: 500,
      height: 778,
    },
    heroCaption: (
      <>
        The family’s house in the Judengasse — the lane where the name began.{" "}
        <span className="credit">Image: Wikimedia Commons.</span>
      </>
    ),
    sections: [
      { id: "art-1", num: "01", title: "A lane with a red shield" },
      { id: "art-2", num: "02", title: "The plan of five" },
      { id: "art-3", num: "03", title: "War, gold and trust" },
      { id: "art-4", num: "04", title: "What the record teaches" },
    ],
    body: [
      {
        kind: "p",
        lead: true,
        children:
          "Every fortune has an address. This one’s was a narrow, crowded lane in Frankfurt — no wider than a cart, closed by gates at night, home to the family that would lend to governments.",
      },
      {
        kind: "h2",
        id: "art-1",
        children: "A lane with a red shield",
      },
      {
        kind: "p",
        children: (
          <>
            The Judengasse — Frankfurt’s Jewish lane — was one of the few
            places in the Holy Roman Empire where Jewish families were
            permitted to live. It was crowded, curfew-bound and heavily taxed.
            The Rothschilds took their name from it: the family house
            displayed a red shield, <em>zum rothen Schild</em>, and names then
            followed houses.
          </>
        ),
      },
      {
        kind: "p",
        children:
          "Mayer Amschel Rothschild was born there in 1744, the son of a money changer. He learned the trade in his father’s shop, then apprenticed at a bank in Hanover, where he encountered court finance — the business of managing money for princes. By the 1760s he was back in Frankfurt, dealing in coins and bullion, and steadily earning the trust of the Landgraves of Hesse-Kassel, among the wealthiest rulers of the age.",
      },
      {
        kind: "figure",
        image: {
          src: "/images/elector-hesse-treasure.jpg",
          alt: "Moritz Daniel Oppenheim's painting of the Elector of Hesse entrusting Mayer Amschel Rothschild with his treasure",
          width: 500,
          height: 411,
        },
        caption: (
          <>
            Moritz Daniel Oppenheim, <em>The Elector of Hesse Entrusting
            Mayer Amschel Rothschild with His Treasure</em> (c. 1830). The
            painting commemorates the trust that made the business.{" "}
            <span className="credit">
              Image: Wikimedia Commons, National Trust.
            </span>
          </>
        ),
      },
      {
        kind: "p",
        children: (
          <>
            Notice what the family did not have: land, titles, a guild,
            citizenship in the ordinary sense. What they could build was{" "}
            <strong>trust and information</strong> — and a reputation for exact
            dealing. It was enough.
          </>
        ),
      },
      {
        kind: "h2",
        id: "art-2",
        children: "The plan of five",
      },
      {
        kind: "p",
        children:
          "Mayer Amschel’s decisive move was organisational, not financial. Where most banking houses rose and fell with one city and one prince, he placed his five sons in the five financial centres of Europe:",
      },
      {
        kind: "ul",
        items: [
          <>
            <strong>Amschel Mayer</strong> (1773–1855) stayed in{" "}
            <strong>Frankfurt</strong>, at the founding house.
          </>,
          <>
            <strong>Salomon Mayer</strong> (1774–1855) founded the{" "}
            <strong>Vienna</strong> house, S M von Rothschild.
          </>,
          <>
            <strong>Nathan Mayer</strong> (1777–1836) built{" "}
            <strong>N M Rothschild &amp; Sons</strong> in{" "}
            <strong>London</strong>.
          </>,
          <>
            <strong>Kalman (Carl) Mayer</strong> (1788–1855) opened the{" "}
            <strong>Naples</strong> house.
          </>,
          <>
            <strong>Jakob — “James” — Mayer</strong> (1792–1868) founded{" "}
            <strong>de Rothschild Frères</strong> in <strong>Paris</strong>.
          </>,
        ],
      },
      {
        kind: "figure",
        image: {
          src: "/images/nathan-mayer-rothschild-500.jpg",
          alt: "Portrait of Nathan Mayer Rothschild by an unknown artist",
          width: 500,
          height: 600,
        },
        caption: (
          <>
            Nathan Mayer Rothschild, the third son, whose London house became
            the engine of the family fortune.{" "}
            <span className="credit">Image: Wikimedia Commons.</span>
          </>
        ),
      },
      {
        kind: "p",
        children: (
          <>
            The family’s coat of arms — granted with their baronies in 1822 —
            shows a clenched fist holding five arrows, a reference to an
            ancient line about sons being arrows in a warrior’s hand. The
            motto beneath reads <em>Concordia, Integritas, Industria</em>:
            harmony, integrity, industry. Partnership was the business model.
            The brothers corresponded daily, priced foreign exchange jointly,
            and — famously — married within the family for generations to keep
            the capital and the information united.
          </>
        ),
      },
      {
        kind: "quote",
        children:
          "The five arrows were not five investments. They were one system, deliberately designed — information moving faster than any rival’s.",
        cite: "— From the article",
      },
      {
        kind: "h2",
        id: "art-3",
        children: "War, gold and trust",
      },
      {
        kind: "p",
        children:
          "The Napoleonic Wars made the house. From 1813 to 1815 Nathan, from London, organised the shipment of gold and subsidy payments across a continent at war — to Wellington’s armies in Spain and to Britain’s allies. The family’s network of agents, couriers and correspondents moved both bullion and news, and their reliability at both made them indispensable to the British government.",
      },
      {
        kind: "p",
        children:
          "Then came the episode everyone thinks they know: Waterloo. In the popular legend, Nathan learned of victory a day early, tricked the market into panic, and bought a nation’s debt for pennies. The record is different. Yes, his couriers brought him the news before the government’s own — and he took it straight to the authorities. His famous bet on British bonds came months later, in full public view, as a considered judgement that peace would revive the bond market. He held for two years and sold near the top of the post-war rally for a reported 40 per cent gain.",
      },
      {
        kind: "p",
        children:
          "Why does the legend persist? Partly because a story of secret power is more seductive than a story of patient information advantage; partly because it was deliberately spread — an 1846 pamphlet, and endless retellings since, some of them openly antisemitic. Sorting the record from the legend is not pedantry. It is the lesson.",
      },
      {
        kind: "h2",
        id: "art-4",
        children: "What the record teaches",
      },
      {
        kind: "p",
        children:
          "Strip away the myths and the documented story still astonishes — because its lessons are so unglamorous:",
      },
      {
        kind: "ul",
        items: [
          <>
            <strong>Trust compounds.</strong> The family’s real capital was a
            reputation for exact, honest dealing — built transaction by
            transaction over decades.
          </>,
          <>
            <strong>Information is an asset.</strong> Their couriers were an
            investment, not an extravagance. Knowing slightly sooner, and
            knowing what to do with it, was the edge.
          </>,
          <>
            <strong>Structure outlives individuals.</strong> The five-house
            system, the partnership agreements, the deliberate education of
            heirs — the fortune survived because the <em>design</em> was
            sound.
          </>,
          <>
            <strong>Legends say more about the teller.</strong> Every era gets
            the Rothschild conspiracy it wants. Reading sources carefully is
            not just history — it is self-defence.
          </>,
        ],
      },
      {
        kind: "p",
        children:
          "The archive’s next pieces open each of these doors further — the houses, the estates, the wine, the wars of the twentieth century. Follow along, and bring your scepticism. You will need it, and that too is part of the education.",
      },
    ],
    tags: [
      "Rothschild family",
      "Banking history",
      "19th century",
      "Myth vs record",
    ],
    waMessage:
      "Hello, I just read 'From the Judengasse to Five Capitals' and I have a question.",
    related: relatedCards,
    continue: {
      prev: {
        href: "/knowledge-centre",
        label: "Knowledge Centre",
        description:
          "Back to the library — every article, four fields of study.",
      },
      next: {
        href: "/historical-archive",
        label: "Waterloo: The Legend vs The Record",
        description:
          "The next featured piece — the myth, and what the record shows.",
      },
    },
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
