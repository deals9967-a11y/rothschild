/* ==========================================================================
   ARTICLE BODIES — Entrepreneurship, part B
   content/article-bodies/entrepreneurship-b.tsx

   5. Hiring and Leading the First Five
   6. Founder Ethics: The Long Game
   7. What the Court Factors Teach About Trust
   ========================================================================== */
import type { Article } from "../article-types";

export const entrepreneurshipBodiesB: Article[] = [
  {
    slug: "hiring-and-leading-the-first-five",
    field: "entrepreneurship",
    kicker: "Entrepreneurship — Module 05",
    title: "Hiring and Leading the First Five",
    shortTitle: "Hiring and Leading the First Five",
    lede: "The first five hires are not staff; they are the company. Everything you have built by hand — the standards, the shortcuts, the culture nobody wrote down — becomes their inheritance. Hire accordingly.",
    description:
      "The jump from doing to organising — recruiting, delegating and setting standards when everyone wears every hat.",
    byline: {
      author: "the Editorial Team",
      date: "14 November 2026",
      readTime: "8 minute read",
    },
    publishedAt: "2026-11-14",
    heroImage: {
      src: "/images/hero-hiring.jpg",
      alt: "A manager interviewing a job candidate across a table",
      width: 1200,
      height: 800,
    },
    heroCaption: (
      <>
        The first interviews are the highest-leverage conversations a
        founder will ever have — every answer becomes the company’s
        default.
      </>
    ),
    sections: [
      { id: "hf-1", num: "01", title: "The jump nobody trains for" },
      { id: "hf-2", num: "02", title: "What to actually hire for" },
      { id: "hf-3", num: "03", title: "Delegation is a skill, not a luxury" },
      { id: "hf-4", num: "04", title: "Leading when everyone wears every hat" },
    ],
    body: [
      {
        kind: "p",
        lead: true,
        children:
          "A one-person business runs on the founder’s willpower, and willpower scales exactly once. The move from doing everything to organising everything is the least taught transition in business — and the one where the company’s character is permanently set. The first five hires decide more about the business at year ten than any strategy document written then.",
      },
      {
        kind: "h2",
        id: "hf-1",
        children: "The jump nobody trains for",
      },
      {
        kind: "p",
        children:
          "The mechanics of the jump are quietly brutal. Until the first hire, feedback on your work was instant and honest: things either got done or they did not. The moment someone else does the work, the feedback loop breaks — you see outcomes, not effort, and your standards live in your head, where nobody else can read them. New founders respond to this gap in one of two failed ways: they hold everything too close and drown, or they let go of everything and watch quality dissolve. The skill is a third way — writing down what “good” means, and trusting people to reach it with help.",
      },
      {
        kind: "h2",
        id: "hf-2",
        children: "What to actually hire for",
      },
      {
        kind: "p",
        children:
          "The résumé is the least useful part of early hiring. In a five-person company, every hire is close to the founder, close to customers and close to chaos; what matters is how they behave inside it. Screen for evidence of three things: work that gets finished without supervision (ask for a thing they completed that nobody asked them to finish), honest communication of bad news early (ask what went wrong on their watch and how you would hear about it next time), and genuine appetite for the specific work — not the idea of a startup, the actual tasks of a Tuesday. Skills can be trained in weeks; the other three cannot.",
      },
      {
        kind: "quote",
        children:
          "Hire for how they behave when you are out of the room. That is the only room the company actually runs in.",
        cite: "— From the article",
      },
      {
        kind: "h2",
        id: "hf-3",
        children: "Delegation is a skill, not a luxury",
      },
      {
        kind: "p",
        children: (
          <>
            Delegation fails for a reason founders rarely admit: it feels
            slower than doing. It is — once. Doing the task yourself costs
            an hour; teaching it costs four. But the fourth time, teaching
            has broken even, and the twentieth time the task runs entirely
            without you, the hours compound. The mechanics that make it
            work are boring and essential: define the{" "}
            <strong>outcome</strong>, not the method; hand over the task
            with its context — why it matters, who it serves; agree how you
            will check without hovering; and accept that the first version
            will be 70 per cent as good as yours, which is the tuition, not
            the ceiling.
          </>
        ),
      },
      {
        kind: "h2",
        id: "hf-4",
        children: "Leading when everyone wears every hat",
      },
      {
        kind: "ul",
        items: [
          <>
            <strong>Write the standards down.</strong> A one-page “how we do
            things here” beats a culture that exists only in the founder’s
            reflexes.
          </>,
          <>
            <strong>Make the mission checkable.</strong> Everyone should be
            able to answer “what did you do this week that moved it?” — and
            enjoy answering.
          </>,
          <>
            <strong>Praise in public, correct in private.</strong> The
            first five will copy not your words but your defaults —
            including how you treat people on bad days.
          </>,
          <>
            <strong>Stay close to the work.</strong> Leading early hires is
            not delegation at a distance; it is teaching by proximity.
            Founders who stop touching the work stop understanding it.
          </>,
        ],
      },
      {
        kind: "p",
        children:
          "The historical archive supplies the perspective: the great family enterprises were explicit, multi-generation programmes of exactly this module — heirs apprenticed through the business, standards written into partnership agreements, culture treated as infrastructure. The companies that lasted were the ones that made themselves teachable. A five-person company that does the same has started building the only moat that survives its founder.",
      },
    ],
    tags: [
      "Hiring",
      "Leadership",
      "First team",
    ],
    waMessage:
      "Hello, I just read 'Hiring and Leading the First Five' and I have a question.",
    sourcesNote: (
      <>
        <strong>Editorial note.</strong> This module is business education.
        Interview questions and delegation mechanics are field methods —
        adapt them to your jurisdiction’s employment rules.
      </>
    ),
    related: [
      {
        slug: "leading-without-a-title",
        field: "personal",
        fieldLabel: "Personal Development",
        title: "Leading Without a Title",
        excerpt:
          "Influence before authority — how to lead a room you do not own, with integrity intact.",
        author: "Editorial Team",
        date: "16 Nov 2026",
        readTime: "7 min read",
        image: {
          src: "/images/hero-leading.jpg",
          alt: "A team collaborating at a whiteboard in a meeting room",
          width: 1200,
          height: 800,
        },
      },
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
    ],
    continue: {
      prev: {
        href: "/knowledge-centre/cash-is-oxygen-the-basics-of-flow",
        label: "Cash Is Oxygen",
        description: "Module 04 — timing, the truth that keeps the score honest.",
      },
      next: {
        href: "/knowledge-centre/founder-ethics-the-long-game",
        label: "Founder Ethics: The Long Game",
        description: "Module 06 — reputation, the asset that compounds.",
      },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "founder-ethics-the-long-game",
    field: "entrepreneurship",
    kicker: "Entrepreneurship — Module 06",
    title: "Founder Ethics: The Long Game",
    shortTitle: "Founder Ethics: The Long Game",
    lede: "Every founder runs two businesses: the one on the books and the one inside other people’s heads — the record of how you deal. The second one compounds faster, survives longer, and cannot be bought back.",
    description:
      "Reputation compounds like capital. How the family dynasties of history treated counterparties — and what it cost or earned them.",
    byline: {
      author: "the Editorial Team",
      date: "7 November 2026",
      readTime: "6 minute read",
    },
    publishedAt: "2026-11-07",
    heroImage: {
      src: "/images/lionel-rothschild.jpg",
      alt: "Portrait of Lionel de Rothschild, whose family built its fortune on exact dealing",
      width: 1200,
      height: 779,
    },
    heroCaption: (
      <>
        The family’s first asset was not money — it was the record of
        exact, honest dealing that made princes trust a coin dealer’s
        sons. <span className="credit">Image: Wikimedia Commons.</span>
      </>
    ),
    sections: [
      { id: "fe-1", num: "01", title: "The second ledger" },
      { id: "fe-2", num: "02", title: "The hard cases" },
      { id: "fe-3", num: "03", title: "What the dynasties did" },
      { id: "fe-4", num: "04", title: "The long game in practice" },
    ],
    body: [
      {
        kind: "p",
        lead: true,
        children:
          "Ask a founder what their company is worth and they will talk about revenue, assets, growth. Ask anyone who has dealt with the company — customers, suppliers, ex-employees — and you will get a different valuation: what it was like to be on the other side of the table. That second valuation is the company’s reputation, and it behaves exactly like capital. It accumulates slowly, earns a return on every transaction, and can be wiped out by one spectacular withdrawal.",
      },
      {
        kind: "h2",
        id: "fe-1",
        children: "The second ledger",
      },
      {
        kind: "p",
        children:
          "The metaphor of this community’s archive is exact: the merchant houses that became dynasties kept meticulous ledgers of money — and, in effect, an unwritten second ledger of behaviour. Every promise kept or dodged, every invoice paid early or argued down, every mistake admitted or hidden — all of it recorded, by the only witnesses who matter: the counterparties. The second ledger compounds faster than the first, because behaviour travels by word of mouth at the speed of coffee, while money only moves as fast as contracts allow.",
      },
      {
        kind: "h2",
        id: "fe-2",
        children: "The hard cases",
      },
      {
        kind: "p",
        children:
          "Business ethics is easy in the cases nobody faces. The hard cases are structural, and every founder meets them: the supplier who undercharged and can afford to be corrected — or not; the customer refund claim you could probably refuse; the bad news that delays a deal if disclosed; the terms that shift costs onto someone who did not read the fine print. None of these are illegal. All of them are entries in the second ledger. The working rule this module teaches is simple to state and demanding to live: <strong>never make a decision you would be uncomfortable seeing quoted back to you by the other party</strong> — because, eventually, it will be.",
      },
      {
        kind: "quote",
        children:
          "Integrity is what you do when the contract is ambiguous and the counterparty is not in the room.",
        cite: "— From the article",
      },
      {
        kind: "h2",
        id: "fe-3",
        children: "What the dynasties did",
      },
      {
        kind: "p",
        children:
          "The historical record is unglamorous and consistent. The families whose names outlasted their founders treated ethics as economics: exact dealing as a competitive moat, because a banker known never to cheat could be trusted across borders where no court would enforce a contract. Honesty was not a personality trait; it was infrastructure — the thing that let a merchant in Frankfurt be trusted by a prince he had never met, on the word of a cousin in Vienna. The modern translations are direct: referrals arrive for founders who fixed problems unprompted; suppliers give the good customer the benefit of the doubt in a shortage; employees stay through hard years they would not survive anywhere else. Every one of those is a return on an entry in the second ledger.",
      },
      {
        kind: "h2",
        id: "fe-4",
        children: "The long game in practice",
      },
      {
        kind: "ul",
        items: [
          <>
            <strong>Pay early when you can.</strong> Cash discipline (Module
            04) meets ethics here: the founder who pays on time in hard
            months is remembered in short months.
          </>,
          <>
            <strong>Admit errors at retail, not wholesale.</strong> Bad
            news disclosed early is a conversation; discovered late, it is
            a betrayal — and the second ledger prices the difference.
          </>,
          <>
            <strong>Write terms you would sign.</strong> If your contract
            only works when the other side fails to read it, the contract
            is the problem.
          </>,
          <>
            <strong>Protect the counterparty’s downside.</strong> Deals
            that only work for you when they go badly for the other side
            have a hidden expiry date written in their reputation.
          </>,
        ],
      },
      {
        kind: "p",
        children:
          "This module closes the entrepreneurship path where the historical archive begins: the real long game is not capital — it is being the counterparty everyone prefers. Fortunes were built on that for two centuries, and the mechanism has not depreciated at all.",
      },
    ],
    tags: [
      "Founder ethics",
      "Reputation",
      "Long-term thinking",
    ],
    waMessage:
      "Hello, I just read 'Founder Ethics: The Long Game' and I have a question.",
    sourcesNote: (
      <>
        <strong>Sources.</strong> This module draws on the Rothschild
        Archive’s published material and standard histories of merchant
        banking, including Niall Ferguson’s <em>The House of
        Rothschild</em>. Editorial guidance is illustrative, not legal
        advice. Image via Wikimedia Commons.
      </>
    ),
    related: [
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
      {
        slug: "leading-without-a-title",
        field: "personal",
        fieldLabel: "Personal Development",
        title: "Leading Without a Title",
        excerpt:
          "Influence before authority — how to lead a room you do not own, with integrity intact.",
        author: "Editorial Team",
        date: "16 Nov 2026",
        readTime: "7 min read",
        image: {
          src: "/images/hero-leading.jpg",
          alt: "A team collaborating at a whiteboard in a meeting room",
          width: 1200,
          height: 800,
        },
      },
    ],
    continue: {
      prev: {
        href: "/knowledge-centre/hiring-and-leading-the-first-five",
        label: "Hiring and Leading the First Five",
        description: "Module 05 — the team that becomes the company.",
      },
      next: {
        href: "/knowledge-centre/what-the-court-factors-teach-about-trust",
        label: "What the Court Factors Teach About Trust",
        description: "The archive’s masterclass in reputation as infrastructure.",
      },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "what-the-court-factors-teach-about-trust",
    field: "entrepreneurship",
    kicker: "Entrepreneurship — The Historical Case",
    title: "What the Court Factors Teach About Trust",
    shortTitle: "What the Court Factors Teach",
    lede: "Long before startups had term sheets, court factors had princes — and no courts to enforce anything. Their business model was pure trust infrastructure, and it still outperforms.",
    description:
      "Long before startups, bankers to princes lived and died by reputation. The lessons translate better than you would think.",
    byline: {
      author: "the Editorial Team",
      date: "20 November 2026",
      readTime: "6 minute read",
    },
    publishedAt: "2026-11-20",
    heroImage: {
      src: "/images/hero-court-factors.jpg",
      alt: "An antique ledger book with handwritten entries on a desk",
      width: 1200,
      height: 800,
    },
    heroCaption: (
      <>
        The court factor’s technology was the ledger — proof of every
        promise kept, in an economy with no enforcement but memory.
      </>
    ),
    sections: [
      { id: "cf-1", num: "01", title: "A business with no courts" },
      { id: "cf-2", num: "02", title: "Reputation as infrastructure" },
      { id: "cf-3", num: "03", title: "The factor’s advantage" },
      { id: "cf-4", num: "04", title: "The translation table" },
    ],
    body: [
      {
        kind: "p",
        lead: true,
        children:
          "In the Europe of the sixteenth to eighteenth centuries, a special profession grew up around a hard problem: rulers needed money and services — coin, credit, jewellery, intelligence — from merchants who had no legal protection whatsoever. A prince who defaulted on a factor faced no court, no bailiff, no penalty beyond inconvenience. The court factors — <em>Hoffaktoren</em>, court Jews among them — built continental businesses inside that vacuum anyway. How they did it is the oldest business education available, and this community studies it because it still works.",
      },
      {
        kind: "h2",
        id: "cf-1",
        children: "A business with no courts",
      },
      {
        kind: "p",
        children:
          "Start by absorbing the setting, because it strips away everything modern business takes for granted. No contracts a court would enforce against a sovereign. No limited liability — a factor’s failure could mean the family’s ruin or worse. No institutions to appeal to; only relationships to maintain. Into this walked the Rothschilds of Frankfurt and their contemporaries, and the profession’s answer to lawlessness was not to lament it but to build a substitute out of behaviour: exact dealing, meticulous records, discretion, and the deliberate accumulation of being the one party a prince could not afford to misjudge.",
      },
      {
        kind: "h2",
        id: "cf-2",
        children: "Reputation as infrastructure",
      },
      {
        kind: "p",
        children:
          "The court factor’s real product was verification. When Mayer Amschel Rothschild in Frankfurt was trusted with the Landgrave of Hesse-Kassel’s fortune, the trust itself was the technology — assembled from decades of small proofs: accounts exact to the coin, news delivered honestly when flattery was available, promises kept when keeping them was costly. Each proof was an entry in a ledger of reputation that travelled between courts faster than any courier carried gold. That is why the family could, a generation later, be trusted by governments across five capitals simultaneously: the infrastructure was already built, and every court had heard of it.",
      },
      {
        kind: "quote",
        children:
          "In an economy without enforcement, the enforcer is memory. The factors built fortunes that memory could protect — because memory was the only law their strongest counterparties answered to.",
        cite: "— From the article",
      },
      {
        kind: "h2",
        id: "cf-3",
        children: "The factor’s advantage",
      },
      {
        kind: "p",
        children:
          "Notice what the factor’s position actually was: not the cheapest supplier, not the fastest — the <em>most reliable</em>. Reliability is a moat because it cannot be bought quickly, only accumulated, and because its value rises exactly when everything else is uncertain. A prince in a crisis pays nothing for cleverness and everything for certainty. The modern echo is precise: in markets where anyone can undercut anyone on price, the durable advantage is being the counterparty whose word is boringly dependable — the vendor who flags the problem before you find it, the contractor whose invoice matches the estimate to the unit.",
      },
      {
        kind: "h2",
        id: "cf-4",
        children: "The translation table",
      },
      {
        kind: "ul",
        items: [
          <>
            <strong>Enforcement is now optional, not absent.</strong> Courts
            exist, but nobody litigates their way to a good reputation —
            and the best counterparties still deal as if memory were the
            only law, because in the long run it is.
          </>,
          <>
            <strong>Records are still the proof.</strong> The factor’s
            ledger is your project history, your references, your visible
            record of promises kept. Keep it exact; it compounds.
          </>,
          <>
            <strong>Discretion still builds referral networks.</strong>{" "}
            Factors were trusted with state secrets because they never
            traded in them. The modern version: confidentiality you keep
            when you could profitably breach it.
          </>,
          <>
            <strong>Reliability beats brilliance.</strong> The archive has
            no record of the flashiest factor. It is a record of the
            ones who could be depended upon twice.
          </>,
        ],
      },
      {
        kind: "p",
        children:
          "The deep lesson of the court factors is finally a comforting one: the safest business model ever discovered is simply being trustworthy in a documented, repeatable way. It required no capital to start — the first Rothschild had none. It required behaving, every single transaction, as though the whole future were watching. Because, across a long enough career, it is.",
      },
    ],
    tags: [
      "Trust",
      "Court factors",
      "Business history",
      "Reputation",
    ],
    waMessage:
      "Hello, I just read 'What the Court Factors Teach About Trust' and I have a question.",
    sourcesNote: (
      <>
        <strong>Sources.</strong> This article draws on Niall Ferguson’s{" "}
        <em>The House of Rothschild</em>, the Rothschild Archive’s
        published records, and standard histories of the court factors.
        Image via Wikimedia Commons.
      </>
    ),
    related: [
      {
        slug: "founder-ethics-the-long-game",
        field: "entrepreneurship",
        fieldLabel: "Entrepreneurship",
        title: "Founder Ethics: The Long Game",
        excerpt:
          "Reputation compounds like capital. How the family dynasties of history treated counterparties.",
        author: "Editorial Team",
        date: "7 Nov 2026",
        readTime: "6 min read",
        image: {
          src: "/images/lionel-rothschild.jpg",
          alt: "Portrait of Lionel de Rothschild",
          width: 1200,
          height: 800,
        },
      },
      {
        slug: "from-the-judengasse-to-five-capitals",
        field: "archive",
        fieldLabel: "Historical Archive",
        title: "From the Judengasse to Five Capitals",
        excerpt:
          "How a coin-dealing business in one Frankfurt lane grew into a network spanning four capitals.",
        author: "Editorial Team",
        date: "14 Dec 2026",
        readTime: "9 min read",
        image: {
          src: "/images/judengasse-house.jpg",
          alt: "The Rothschild family's house in the Judengasse in Frankfurt",
          width: 1200,
          height: 800,
        },
      },
    ],
    continue: {
      prev: {
        href: "/knowledge-centre/founder-ethics-the-long-game",
        label: "Founder Ethics: The Long Game",
        description: "Module 06 — the second ledger, compounding.",
      },
      next: {
        href: "/personal-development",
        label: "Personal Development",
        description: "From building businesses to building yourself — the inner game.",
      },
    },
  },
];
