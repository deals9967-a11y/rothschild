/* ==========================================================================
   ARTICLE CARDS — content/article-cards.tsx

   Article cards for the Knowledge Centre hub and the "latest in this
   field" bands. Every card now carries a slug — all articles below have
   full pages in content/article-bodies/.
   ========================================================================== */
import type { ArticleCard } from "./article-types";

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
    slug: "life-in-the-judengasse",
    field: "archive",
    fieldLabel: "Historical Archive",
    title: "Life in the Judengasse: Frankfurt’s Jewish Lane",
    excerpt:
      "Crowded, curfew-bound and heavily taxed — the lane that produced a banking dynasty, and what it tells us about starting with nothing.",
    author: "Editorial Team",
    date: "10 Dec 2026",
    readTime: "8 min read",
    image: {
      src: "/images/judengasse-house.jpg",
      alt: "The Rothschild family's house in the Judengasse in Frankfurt, from an early engraving",
      width: 500,
      height: 778,
    },
  },
  {
    slug: "waterloo-the-legend-vs-the-record",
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
    slug: "financing-the-railway-age",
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
    slug: "gout-rothschild-the-great-houses",
    field: "archive",
    fieldLabel: "Historical Archive",
    title: "Goût Rothschild: The Great Houses",
    excerpt:
      "Waddesdon, Ferrières, Mentmore — the family’s architectural legacy, and how a banking fortune became a way of living.",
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
  {
    slug: "lafite-mouton-and-the-cellars-at-waddesdon",
    field: "archive",
    fieldLabel: "Historical Archive",
    title: "Lafite, Mouton and the Cellars at Waddesdon",
    excerpt:
      "How two Bordeaux estates became family institutions — and why the wine world still speaks the family’s name.",
    author: "Editorial Team",
    date: "27 Nov 2026",
    readTime: "6 min read",
    image: {
      src: "/images/chateau-lafite.jpg",
      alt: "The château at Lafite Rothschild vineyard",
      width: 1200,
      height: 800,
    },
  },
  {
    slug: "giving-as-strategy-the-familys-philanthropy",
    field: "archive",
    fieldLabel: "Historical Archive",
    title: "Giving as Strategy: The Family’s Philanthropy",
    excerpt:
      "From Baron Edmond’s support for early Jewish settlement in Palestine to the foundations that carry the name today.",
    author: "Editorial Team",
    date: "22 Nov 2026",
    readTime: "6 min read",
    image: {
      src: "/images/edmond-james-de-rothschild.jpg",
      alt: "Portrait of Baron Edmond James de Rothschild",
      width: 1200,
      height: 800,
    },
  },
  {
    slug: "walter-rothschild-and-his-zebras",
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
  {
    slug: "the-family-in-the-21st-century",
    field: "archive",
    fieldLabel: "Historical Archive",
    title: "The Family in the 21st Century",
    excerpt:
      "A rebuilt bank, a famous name, and the difference between a dynasty’s reality and its reputation.",
    author: "Editorial Team",
    date: "10 Nov 2026",
    readTime: "8 min read",
    image: {
      src: "/images/new-court.jpg",
      alt: "The modern New Court bank building in London",
      width: 1200,
      height: 800,
    },
  },
];

export const financialCards: ArticleCard[] = [
  {
    slug: "assets-and-liabilities-explained-without-jargon",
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
    slug: "the-50-30-20-method-a-first-budget-that-sticks",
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
    slug: "what-is-compound-interest-really",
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
    slug: "the-one-page-business-plan",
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
    slug: "unit-economics-before-growth",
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
    slug: "what-the-court-factors-teach-about-trust",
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
      alt: "An old ledger on a desk — record-keeping as reputation",
      width: 1200,
      height: 800,
    },
  },
];

export const personalCards: ArticleCard[] = [
  {
    slug: "the-discipline-ledger-small-habits-compounded",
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
    slug: "reading-like-an-investor-in-history",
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
    slug: "the-first-hour-how-historys-great-minds-started-the-day",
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
    slug: "waterloo-the-legend-vs-the-record",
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
    slug: "financing-the-railway-age",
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
    slug: "gout-rothschild-the-great-houses",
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

/** The archive field page's "Seven Doors" teaser cards (in page order). */
export const archiveTopicCards: ArticleCard[] = [
  {
    slug: "life-in-the-judengasse",
    field: "archive",
    fieldLabel: "Origins",
    title: "Life in the Judengasse: Frankfurt’s Jewish Lane",
    excerpt:
      "Crowded, curfew-bound and heavily taxed — the lane that produced a banking dynasty, and what it tells us about starting with nothing.",
    author: "Editorial Team",
    date: "10 Dec 2026",
    readTime: "8 min read",
    image: {
      src: "/images/judengasse-house.jpg",
      alt: "The Judengasse in Frankfurt, where the Rothschild family lived",
      width: 500,
      height: 778,
    },
  },
  {
    slug: "from-the-judengasse-to-five-capitals",
    field: "archive",
    fieldLabel: "The Five Arrows",
    title: "From the Judengasse to Five Capitals",
    excerpt:
      "How one father’s plan placed five sons in five financial centres — and why the family’s unity was its real edge.",
    author: "Editorial Team",
    date: "14 Dec 2026",
    readTime: "9 min read",
    image: {
      src: "/images/rothschild-coat-of-arms.png",
      alt: "The five arrows coat of arms of the Rothschild family",
      width: 500,
      height: 447,
    },
  },
  {
    slug: "waterloo-the-legend-vs-the-record",
    field: "archive",
    fieldLabel: "War & Peace",
    title: "Waterloo: The Legend vs The Record",
    excerpt:
      "Did Nathan Rothschild crash the market with secret news of victory? The documented answer is stranger — and more instructive — than the myth.",
    author: "Editorial Team",
    date: "13 Dec 2026",
    readTime: "7 min read",
    image: {
      src: "/images/nathan-mayer-rothschild-500.jpg",
      alt: "Portrait of Nathan Mayer Rothschild",
      width: 500,
      height: 600,
    },
  },
  {
    slug: "financing-the-railway-age",
    field: "archive",
    fieldLabel: "Industry",
    title: "Financing the Railway Age",
    excerpt:
      "From the Taunus line to the Nord railway, the family helped underwrite the infrastructure of industrial Europe.",
    author: "Editorial Team",
    date: "5 Dec 2026",
    readTime: "6 min read",
    image: {
      src: "/images/frankfurt-taunusbahnhof-1850.jpg",
      alt: "Early railway scene at the Taunus railway station in Frankfurt",
      width: 500,
      height: 335,
    },
  },
  {
    slug: "gout-rothschild-the-great-houses",
    field: "archive",
    fieldLabel: "Estates",
    title: "Goût Rothschild: The Great Houses",
    excerpt:
      "Waddesdon, Ferrières, Mentmore — the family’s architectural legacy, and how a banking fortune became a way of living.",
    author: "Editorial Team",
    date: "1 Dec 2026",
    readTime: "7 min read",
    image: {
      src: "/images/waddesdon-manor.jpg",
      alt: "Waddesdon Manor, one of the great Rothschild houses",
      width: 500,
      height: 234,
    },
  },
  {
    slug: "lafite-mouton-and-the-cellars-at-waddesdon",
    field: "archive",
    fieldLabel: "Wine",
    title: "Lafite, Mouton and the Cellars at Waddesdon",
    excerpt:
      "How two Bordeaux estates became family institutions — and why the wine world still speaks the family’s name.",
    author: "Editorial Team",
    date: "27 Nov 2026",
    readTime: "6 min read",
    image: {
      src: "/images/chateau-lafite.jpg",
      alt: "The château at Lafite Rothschild vineyard",
      width: 500,
      height: 335,
    },
  },
  {
    slug: "giving-as-strategy-the-familys-philanthropy",
    field: "archive",
    fieldLabel: "Philanthropy",
    title: "Giving as Strategy: The Family’s Philanthropy",
    excerpt:
      "From Baron Edmond’s support for early Jewish settlement in Palestine to the foundations that carry the name today.",
    author: "Editorial Team",
    date: "22 Nov 2026",
    readTime: "6 min read",
    image: {
      src: "/images/knesset.jpg",
      alt: "The Knesset building in Jerusalem",
      width: 250,
      height: 167,
    },
  },
  {
    slug: "walter-rothschild-and-his-zebras",
    field: "archive",
    fieldLabel: "Characters",
    title: "Walter Rothschild and His Zebras",
    excerpt:
      "The 2nd Lord Rothschild drove to Buckingham Palace in a carriage pulled by zebras — and built one of history’s great natural history collections.",
    author: "Editorial Team",
    date: "15 Nov 2026",
    readTime: "4 min read",
    image: {
      src: "/images/walter-rothschild-zebras.jpg",
      alt: "Walter Rothschild riding a carriage drawn by zebras",
      width: 500,
      height: 266,
    },
  },
  {
    slug: "the-family-in-the-21st-century",
    field: "archive",
    fieldLabel: "Today",
    title: "The Family in the 21st Century",
    excerpt:
      "A rebuilt bank, a famous name, and the difference between a dynasty’s reality and its reputation.",
    author: "Editorial Team",
    date: "10 Nov 2026",
    readTime: "8 min read",
    image: {
      src: "/images/new-court.jpg",
      alt: "The modern New Court bank building in London",
      width: 330,
      height: 440,
    },
  },
];
