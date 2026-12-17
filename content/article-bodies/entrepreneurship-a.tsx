/* ==========================================================================
   ARTICLE BODIES — Entrepreneurship, part A
   content/article-bodies/entrepreneurship-a.tsx

   1. The One-Page Business Plan
   2. Who Exactly Buys This? Finding Your Customer
   3. Unit Economics Before Growth
   4. Cash Is Oxygen: The Basics of Flow
   ========================================================================== */
import type { Article } from "../article-types";

export const entrepreneurshipBodiesA: Article[] = [
  {
    slug: "the-one-page-business-plan",
    field: "entrepreneurship",
    kicker: "Entrepreneurship — Module 01",
    title: "The One-Page Business Plan: A Practical Starting Point",
    shortTitle: "The One-Page Business Plan",
    lede: "Before the spreadsheets and the pitch decks there is a single page, and the discipline of filling it honestly has ended more bad ideas — cheaply — than any amount of later failure ever could.",
    description:
      "Before the spreadsheets and the pitch decks, there is a single page. A step-by-step guide to writing your first business plan.",
    byline: {
      author: "the Editorial Team",
      date: "8 December 2026",
      readTime: "6 minute read",
    },
    publishedAt: "2026-12-08",
    heroImage: {
      src: "/images/unsplash-1522071820081-009f0129c71c.jpg",
      alt: "A small team planning together around a wooden table",
      width: 1200,
      height: 800,
    },
    heroCaption: (
      <>
        The plan is a conversation with reality — best had on one page,
        where reality can actually fit.
      </>
    ),
    sections: [
      { id: "op-1", num: "01", title: "Why one page" },
      { id: "op-2", num: "02", title: "The seven questions" },
      { id: "op-3", num: "03", title: "A worked example" },
      { id: "op-4", num: "04", title: "The test that matters" },
    ],
    body: [
      {
        kind: "p",
        lead: true,
        children:
          "The traditional business plan is a document written to persuade lenders, structured like a form and about as much fun to complete. This is not that. The one-page plan is written before persuasion — to find out whether the idea deserves any. Its purpose is not to impress a bank; it is to expose the idea to yourself while changing it is still free.",
      },
      {
        kind: "h2",
        id: "op-1",
        children: "Why one page",
      },
      {
        kind: "p",
        children:
          "One page is a constraint, and the constraint is the point. A forty-page plan can hide a missing customer behind beautiful market research; one page cannot hide anything. Every section must be answered in a sentence or two, which forces the only kind of clarity that survives contact with the market. If you cannot fit your business on a page, you do not yet understand it — and that is a finding, not a failure.",
      },
      {
        kind: "h2",
        id: "op-2",
        children: "The seven questions",
      },
      {
        kind: "ul",
        items: [
          <>
            <strong>1. Whose problem?</strong> One specific type of person,
            by name if possible — not “everyone who likes quality”.
          </>,
          <>
            <strong>2. What problem?</strong> The pain in their words — what
            they are trying to do and cannot, or pay too much to do.
          </>,
          <>
            <strong>3. What do you do about it?</strong> Your offer, in one
            sentence a stranger could repeat after hearing it once.
          </>,
          <>
            <strong>4. Why you?</strong> The unfair advantage — skills,
            access, patience, position — that a competitor cannot copy
            quickly.
          </>,
          <>
            <strong>5. How does money arrive?</strong> Who pays whom, how
            much, how often — revenue model in plain arithmetic.
          </>,
          <>
            <strong>6. What does it cost to deliver?</strong> The real cost
            of one sale: materials, time, delivery, fees.
          </>,
          <>
            <strong>7. What must be true for this to work?</strong> The
            assumptions the whole page rests on — the ones to test first.
          </>,
        ],
      },
      {
        kind: "figure",
        image: {
          src: "/images/fig-onepage.jpg",
          alt: "A hand writing on a blank card with a marker",
          width: 1200,
          height: 743,
        },
        caption: (
          <>
            Blank page, honest pen. The plan’s value is decided by question
            seven — the assumptions you admit to.
          </>
        ),
      },
      {
        kind: "h2",
        id: "op-3",
        children: "A worked example",
      },
      {
        kind: "p",
        children:
          "Watch the discipline work on a small idea. “A weekend baking business.” Question one catches the classic error immediately: “everyone who loves cake” is nobody. Sharpened: office managers who organise monthly team celebrations and need a reliable supplier. Question two: they need delivery at a set time without chasing anyone. Questions five and six turn romantic: twenty customers a month at an average order of 45 is 900 of revenue — against ingredients, packaging, four weekend hours per order and delivery across a whole city. One page, and the founder can already see which number is fragile. The plan has done its job before a single cupcake is baked.",
      },
      {
        kind: "quote",
        children:
          "A plan is not a prediction. It is a list of your assumptions, priced — so that reality can start correcting you cheaply.",
        cite: "— From the article",
      },
      {
        kind: "h2",
        id: "op-4",
        children: "The test that matters",
      },
      {
        kind: "p",
        children:
          "A finished page is not a green light; it is a hypothesis list. The next module — finding your customer — takes question one out of the notebook and into the street, because the one-page plan is only as good as the first conversation that tests it. Write the page in an evening. Sleep on it. Then let reality hold the pen for a while.",
      },
    ],
    tags: [
      "Business planning",
      "First steps",
      "Frameworks",
    ],
    waMessage:
      "Hello, I just read 'The One-Page Business Plan' and I have a question.",
    sourcesNote: (
      <>
        <strong>Editorial note.</strong> This module teaches a planning
        discipline, not financial advice. The worked example is illustrative
        and simplified.
      </>
    ),
    related: [
      {
        slug: "who-exactly-buys-this-finding-your-customer",
        field: "entrepreneurship",
        fieldLabel: "Entrepreneurship",
        title: "Who Exactly Buys This? Finding Your Customer",
        excerpt:
          "The discipline of defining a customer narrowly enough to serve them extraordinarily.",
        author: "Editorial Team",
        date: "4 Dec 2026",
        readTime: "7 min read",
        image: {
          src: "/images/hero-customer.jpg",
          alt: "A vendor and a customer at a produce market stall",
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
          "What one sale costs, what one sale earns, and why growth without unit economics is expensive noise.",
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
    ],
    continue: {
      prev: {
        href: "/entrepreneurship",
        label: "Entrepreneurship",
        description: "The field page — the life of an idea, module by module.",
      },
      next: {
        href: "/knowledge-centre/who-exactly-buys-this-finding-your-customer",
        label: "Who Exactly Buys This?",
        description: "Module 02 — the customer, defined narrowly enough to matter.",
      },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "who-exactly-buys-this-finding-your-customer",
    field: "entrepreneurship",
    kicker: "Entrepreneurship — Module 02",
    title: "Who Exactly Buys This? Finding Your Customer",
    shortTitle: "Who Exactly Buys This?",
    lede: "“Everyone” is the most expensive answer in business. The discipline of naming one narrow customer — and serving them to an unreasonable standard — is what small operators actually win with.",
    description:
      "The discipline of defining a customer narrowly enough to serve them extraordinarily — with exercises to sharpen your answer.",
    byline: {
      author: "the Editorial Team",
      date: "4 December 2026",
      readTime: "7 minute read",
    },
    publishedAt: "2026-12-04",
    heroImage: {
      src: "/images/hero-customer.jpg",
      alt: "A customer examining produce at a market stall while the vendor watches",
      width: 1200,
      height: 801,
    },
    heroCaption: (
      <>
        Every business in history has begun like this: one seller, one
        buyer, one transaction — and the seller paying attention.
      </>
    ),
    sections: [
      { id: "wc-1", num: "01", title: "The cost of “everyone”" },
      { id: "wc-2", num: "02", title: "Narrow until it hurts" },
      { id: "wc-3", num: "03", title: "The ten-conversation rule" },
      { id: "wc-4", num: "04", title: "Serving the narrow deeply" },
    ],
    body: [
      {
        kind: "p",
        lead: true,
        children:
          "Ask a new founder who their customer is and you will usually hear a demographic with no edges: “young professionals”, “small businesses”, “people who like good coffee”. Each sounds reasonable and each is useless — because a customer you cannot picture is a customer you cannot find, and a customer you cannot find is a theory, not a market.",
      },
      {
        kind: "h2",
        id: "wc-1",
        children: "The cost of “everyone”",
      },
      {
        kind: "p",
        children:
          "The instinct to serve everyone feels like generosity, but it is actually a cost position. A product for everyone must be acceptable to everyone — which means remarkable to no one. Marketing to everyone pays to reach everyone. Pricing for everyone competes with everyone. Meanwhile the businesses that grow from small beginnings almost always start absurdly narrow: one neighbourhood, one profession, one kind of customer with one specific problem. Narrow is not a limit on ambition. Narrow is how small budgets become effective.",
      },
      {
        kind: "h2",
        id: "wc-2",
        children: "Narrow until it hurts",
      },
      {
        kind: "p",
        children:
          "The exercise is to narrow until it hurts — then check whether the pain is real or just fear. “Office workers who buy lunch” is still too wide. “Shift nurses at the regional hospital who finish at 8 p.m. and want real food when everything is closing” — that is a customer. You can picture her Tuesday. You can guess what she spends now, what she has already tried, and what would make her switch. If your definition cannot support that sentence, it is still a demographic, not a person.",
      },
      {
        kind: "ul",
        items: [
          <>
            <strong>Picture test:</strong> can you describe one specific
            day in this customer’s life — what she does before your product
            is ever involved?
          </>,
          <>
            <strong>Money test:</strong> how does she solve this problem
            today, and what does that solution cost her?
          </>,
          <>
            <strong>Reach test:</strong> where does she already go — the
            groups, the shops, the channels — and can you show up there?
          </>,
          <>
            <strong>Urgency test:</strong> is this a headache she is trying
            to solve now, or a mild preference that a busy month will
            delete?
          </>,
        ],
      },
      {
        kind: "quote",
        children:
          "You do not find your customer in a spreadsheet. You find her by being useful in the exact place where she was already looking.",
        cite: "— From the article",
      },
      {
        kind: "h2",
        id: "wc-3",
        children: "The ten-conversation rule",
      },
      {
        kind: "p",
        children:
          "Once the definition is narrow, test it against breathing humans. Ten conversations, one question each, asked in their setting rather than yours. Not “would you buy this?” — people are polite, and politeness has bankrupted more founders than rudeness ever has. Ask instead: “How do you currently deal with this? What does it cost you? What have you tried?” The answers do two things: they confirm or kill the definition, and — this is the part nobody expects — they hand you your marketing language. Customers describe their problems in words that founders never use and that every brochure needs.",
      },
      {
        kind: "h2",
        id: "wc-4",
        children: "Serving the narrow deeply",
      },
      {
        kind: "p",
        children:
          "The endgame of a narrow customer is not staying small; it is compounding trust. Serve shift nurses brilliantly and they talk — to other shift nurses, and to their friends. Expand from a position of being genuinely the best for someone, and each expansion carries reputation with it. The court factors of the historical archive built continental banking exactly this way: begin as indispensable to one narrow court, one ruler, one lane; widen from strength. The module’s closing question is the one your one-page plan already asked, now with evidence: who, exactly — and can you describe their Tuesday?",
      },
    ],
    tags: [
      "Customer discovery",
      "Positioning",
      "Small business",
    ],
    waMessage:
      "Hello, I just read 'Who Exactly Buys This?' and I have a question.",
    sourcesNote: (
      <>
        <strong>Editorial note.</strong> This module teaches customer
        discovery discipline. The examples are illustrative; the
        ten-conversation rule is a field method, not a statistical
        survey.
      </>
    ),
    related: [
      {
        slug: "the-one-page-business-plan",
        field: "entrepreneurship",
        fieldLabel: "Entrepreneurship",
        title: "The One-Page Business Plan: A Practical Starting Point",
        excerpt:
          "Before the spreadsheets and the pitch decks, there is a single page — and seven questions.",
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
          src: "/images/hero-court-factors.jpg",
          alt: "An antique ledger book with handwritten entries",
          width: 1200,
          height: 800,
        },
      },
    ],
    continue: {
      prev: {
        href: "/knowledge-centre/the-one-page-business-plan",
        label: "The One-Page Business Plan",
        description: "Module 01 — the page every idea should survive first.",
      },
      next: {
        href: "/knowledge-centre/unit-economics-before-growth",
        label: "Unit Economics Before Growth",
        description: "Module 03 — one sale, fully priced.",
      },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "unit-economics-before-growth",
    field: "entrepreneurship",
    kicker: "Entrepreneurship — Module 03",
    title: "Unit Economics Before Growth",
    shortTitle: "Unit Economics Before Growth",
    lede: "Growth multiplies whatever your business already is. If one sale loses money, growth does not fix that — it installs it at scale. The arithmetic of a single unit is therefore the whole game.",
    description:
      "What one sale costs, what one sale earns, and why growth without unit economics is just expensive noise.",
    byline: {
      author: "the Editorial Team",
      date: "29 November 2026",
      readTime: "7 minute read",
    },
    publishedAt: "2026-11-29",
    heroImage: {
      src: "/images/unsplash-1454165804606-c3d57bc86b40.jpg",
      alt: "A strategy meeting with notes and charts",
      width: 1200,
      height: 801,
    },
    heroCaption: (
      <>
        Before the meeting about scale, there is arithmetic about one
        sale. The second meeting only makes sense after the first one
        works.
      </>
    ),
    sections: [
      { id: "ue-1", num: "01", title: "The multiplication nobody warns you about" },
      { id: "ue-2", num: "02", title: "The two numbers per unit" },
      { id: "ue-3", num: "03", title: "A worked example" },
      { id: "ue-4", num: "04", title: "When negative is fine" },
    ],
    body: [
      {
        kind: "p",
        lead: true,
        children:
          "There is a kind of business failure that looks, from the outside, like success: revenue growing every month, press attention, new hires — and underneath, each new customer quietly deepening the hole. This is the unit economics trap, and it is the most preventable failure in business. It requires only two numbers per unit, checked before anything scales.",
      },
      {
        kind: "h2",
        id: "ue-1",
        children: "The multiplication nobody warns you about",
      },
      {
        kind: "p",
        children:
          "Growth is a multiplier, not a cure. Multiply a profitable unit and you get profitable scale; multiply an unprofitable unit and you get a bigger fire that needs bigger fuel. The startup era made this failure famous — companies that sold a dollar for eighty cents and made it up, they promised, in volume — but the trap is older and democratic: the café that loses money on every discounted delivery order, the workshop that prices custom jobs below their true hours. Volume is a question. Unit economics is the answer before it.",
      },
      {
        kind: "h2",
        id: "ue-2",
        children: "The two numbers per unit",
      },
      {
        kind: "p",
        children: (
          <>
            For one sale, you need two honest numbers.{" "}
            <strong>What it earns you</strong> — the revenue from that
            unit. <strong>What it costs you</strong> — the direct costs that
            exist because this sale exists: materials, the labour to make
            and deliver it, the payment fees, the packaging. The difference
            is the unit’s contribution. The discipline is in what you
            refuse to hide: the founder’s own unpaid hours are a cost even
            if no invoice shows them, and the marketing spend that
            produced this customer is a cost of this sale if the customer
            will not return without it.
          </>
        ),
      },
      {
        kind: "quote",
        children:
          "Ask the unit the only question it can answer: on a normal Tuesday, does one more of you make me richer or poorer?",
        cite: "— From the article",
      },
      {
        kind: "h2",
        id: "ue-3",
        children: "A worked example",
      },
      {
        kind: "p",
        children: (
          <>
            A small candle maker sells online at 24 per unit, and business
            feels good — until the unit is priced. Wax, wick, vessel and
            fragrance: about 8. A paid advertisement that brought the
            customer: 11 on average across all orders. Postage and
            packaging: 7. Payment and platform fees: roughly 1.50. The
            unit’s arithmetic: 24 in, about <strong>27.50 out</strong>.
            Every sale loses 3.50, and the founder is paying, in effect,
            for the pleasure of the postage label. The fixes are now
            visible and boring in the best way: raise the price, sell
            refills that skip the vessel, or build repeat orders that
            arrive without an 11 advertising tax. Nothing about the fix
            requires genius — it requires knowing the number.
          </>
        ),
      },
      {
        kind: "figure",
        image: {
          src: "/images/unsplash-1461749280684-dccba630e2f6.jpg",
          alt: "An open ledger on a desk — record-keeping as the engine of reputation",
          width: 1200,
          height: 800,
        },
        caption: (
          <>
            The record is the discipline. Merchants who knew their unit
            numbers survived centuries that killed merchants who knew only
            their totals.
          </>
        ),
      },
      {
        kind: "h2",
        id: "ue-4",
        children: "When negative is fine",
      },
      {
        kind: "p",
        children:
          "Honesty cuts both ways: some businesses rationally spend more than a first sale earns — subscriptions, referrals, anything with repeat purchases — because the customer’s value arrives over many sales, not one. That is legitimate, with two conditions. First, the later units must genuinely be cheaper: repeat orders without the advertising tax, costs that fall with volume. Second, the negative first unit must be financed by something more durable than hope. The test is always the same: project the second, fifth and tenth sale. If the whole sequence is positive, the first sale is an investment. If the sequence never turns, growth is just the hole, multiplied.",
      },
    ],
    tags: [
      "Unit economics",
      "Pricing",
      "Business fundamentals",
    ],
    waMessage:
      "Hello, I just read 'Unit Economics Before Growth' and I have a question.",
    sourcesNote: (
      <>
        <strong>Editorial note.</strong> This module is business
        education, not financial advice. Figures in the worked example are
        illustrative and rounded.
      </>
    ),
    related: [
      {
        slug: "cash-is-oxygen-the-basics-of-flow",
        field: "entrepreneurship",
        fieldLabel: "Entrepreneurship",
        title: "Cash Is Oxygen: The Basics of Flow",
        excerpt:
          "Profitable companies die of thirst every year. Learn to read the rhythm of money in and money out.",
        author: "Editorial Team",
        date: "21 Nov 2026",
        readTime: "8 min read",
        image: {
          src: "/images/hero-cashflow.jpg",
          alt: "The counter of an old shop",
          width: 1200,
          height: 800,
        },
      },
      {
        slug: "assets-and-liabilities-explained-without-jargon",
        field: "financial",
        fieldLabel: "Financial Literacy",
        title: "Assets and Liabilities, Explained Without Jargon",
        excerpt:
          "The two words at the heart of every balance sheet — in plain language.",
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
    ],
    continue: {
      prev: {
        href: "/knowledge-centre/who-exactly-buys-this-finding-your-customer",
        label: "Who Exactly Buys This?",
        description: "Module 02 — the customer, made specific.",
      },
      next: {
        href: "/knowledge-centre/cash-is-oxygen-the-basics-of-flow",
        label: "Cash Is Oxygen",
        description: "Module 04 — the rhythm that keeps the arithmetic alive.",
      },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "cash-is-oxygen-the-basics-of-flow",
    field: "entrepreneurship",
    kicker: "Entrepreneurship — Module 04",
    title: "Cash Is Oxygen: The Basics of Flow",
    shortTitle: "Cash Is Oxygen",
    lede: "Profit is an opinion; cash is a fact. Companies die of thirst, not of unpopularity — and the gap between those two truths is where most first businesses are lost.",
    description:
      "Profitable companies die of thirst every year. Learn to read the rhythm of money in and money out.",
    byline: {
      author: "the Editorial Team",
      date: "21 November 2026",
      readTime: "8 minute read",
    },
    publishedAt: "2026-11-21",
    heroImage: {
      src: "/images/hero-cashflow.jpg",
      alt: "The wooden counter of an old shop, shelves stocked behind",
      width: 1200,
      height: 1600,
    },
    heroCaption: (
      <>
        The counter is where theory meets reality: it is not what you sold,
        it is what arrived before what you owed left.
      </>
    ),
    sections: [
      { id: "co-1", num: "01", title: "Two different truths" },
      { id: "co-2", num: "02", title: "The cash gap" },
      { id: "co-3", num: "03", title: "Reading the rhythm" },
      { id: "co-4", num: "04", title: "Rules that keep you breathing" },
    ],
    body: [
      {
        kind: "p",
        lead: true,
        children:
          "Every business lives two financial lives at once. The accounting life — profit — says whether the business works over time. The cash life — flow — says whether it exists next Tuesday. Confusing the two is the classic founder’s error, and the graveyard of profitable companies: full order books, invoices out, reputations intact — and no money to make payroll, because none of it had arrived yet.",
      },
      {
        kind: "h2",
        id: "co-1",
        children: "Two different truths",
      },
      {
        kind: "p",
        children: (
          <>
            <strong>Profit</strong> is revenue minus expenses over a period
            — the score of the game. <strong>Cash flow</strong> is the
            timing of money actually moving — the breathing of the player.
            You can be profitable and broke: invoiced income counts as
            revenue the day you bill it, while the cash arrives sixty days
            later — if at all. You can also be cash-rich and losing money:
            a loan or a prepayment fills the account while the underlying
            activity quietly bleeds. Neither number lies; they answer
            different questions. The profitable-and-broke case is the one
            that kills, because it arrives as a surprise to founders who
            checked only the score.
          </>
        ),
      },
      {
        kind: "h2",
        id: "co-2",
        children: "The cash gap",
      },
      {
        kind: "p",
        children:
          "The killer has a name: the cash conversion gap — the days between paying your suppliers and being paid by your customers. Buy stock on Monday, sell it through the month, invoice on the first, wait forty-five days: your money has been away from home for two months before the customer’s money replaces it. Growth makes the gap worse, not better — every new order requires cash to fund it before any cash returns from it. This is why fast-growing profitable businesses so often hit a wall: expansion consumes working capital exactly when there is least of it.",
      },
      {
        kind: "quote",
        children:
          "Profit tells you whether to keep playing. Cash flow tells you whether you get to.",
        cite: "— From the article",
      },
      {
        kind: "h2",
        id: "co-3",
        children: "Reading the rhythm",
      },
      {
        kind: "p",
        children:
          "The instrument is a thirteen-week cash forecast — one column per week, money expected in, money committed out, and the running balance at the bottom. Not a profit projection: a timing table, honest about when. When does rent leave? When does tax? Which invoices are actually likely to land this week — not hoped to? The forecast’s purpose is not accuracy; it is eyes. Most cash crises are visible thirteen weeks early to anyone who looks, and invisible right up to the end to anyone who does not.",
      },
      {
        kind: "h2",
        id: "co-4",
        children: "Rules that keep you breathing",
      },
      {
        kind: "ul",
        items: [
          <>
            <strong>Shorten the gap.</strong> Deposits and staged payments,
            prompt-payment discounts, credit terms matched to your
            suppliers’ — every day cut from the gap is a day funded.
          </>,
          <>
            <strong>Watch collections like a hawk.</strong> A sale is not
            income until it is banked. Age your invoices weekly; chase
            politely, immediately and persistently.
          </>,
          <>
            <strong>Keep a buffer, not just a plan.</strong> A reserve of
            one to three months of fixed costs converts a bad month from
            a crisis into a situation.
          </>,
          <>
            <strong>Reconcile the two truths monthly.</strong> Read profit
            and flow side by side, and insist on knowing why they differ
            before the difference becomes a decision made for you.
          </>,
        ],
      },
      {
        kind: "p",
        children:
          "The historical archive this community studies adds a closing perspective: the great merchant houses were, above all, masters of timing — gold moved before promises came due, every courier an instrument of liquidity. The machine has changed; the law has not. Track the oxygen, not just the score.",
      },
    ],
    tags: [
      "Cash flow",
      "Working capital",
      "Business fundamentals",
    ],
    waMessage:
      "Hello, I just read 'Cash Is Oxygen' and I have a question.",
    sourcesNote: (
      <>
        <strong>Editorial note.</strong> This module is business
        education, not financial advice. The thirteen-week forecast is a
        standard field tool; adjust the horizon to your business’s cycle.
      </>
    ),
    related: [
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
        slug: "hiring-and-leading-the-first-five",
        field: "entrepreneurship",
        fieldLabel: "Entrepreneurship",
        title: "Hiring and Leading the First Five",
        excerpt:
          "The jump from doing to organising — recruiting, delegating and setting standards when everyone wears every hat.",
        author: "Editorial Team",
        date: "14 Nov 2026",
        readTime: "8 min read",
        image: {
          src: "/images/hero-hiring.jpg",
          alt: "A manager interviewing a candidate across a table",
          width: 1200,
          height: 800,
        },
      },
    ],
    continue: {
      prev: {
        href: "/knowledge-centre/unit-economics-before-growth",
        label: "Unit Economics Before Growth",
        description: "Module 03 — one sale, honestly priced.",
      },
      next: {
        href: "/knowledge-centre/hiring-and-leading-the-first-five",
        label: "Hiring and Leading the First Five",
        description: "Module 05 — from doing everything to organising it.",
      },
    },
  },
];
