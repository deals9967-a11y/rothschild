/* ==========================================================================
   ARTICLE BODIES — Personal Development, part A
   content/article-bodies/personal-a.tsx

   1. The Discipline Ledger: Small Habits, Compounded
   2. Deep Attention in a Loud World
   3. Thinking in Second Order
   4. Reading Like an Investor in History
   ========================================================================== */
import type { Article } from "../article-types";

export const personalBodiesA: Article[] = [
  {
    slug: "the-discipline-ledger-small-habits-compounded",
    field: "personal",
    kicker: "Personal Development — Module 01",
    title: "The Discipline Ledger: Small Habits, Compounded",
    shortTitle: "The Discipline Ledger",
    lede: "Bankers audit money; almost nobody audits behaviour. A one-page ledger for your habits — modelled on the accounting discipline this community studies — turns discipline from a mood into a number.",
    description:
      "A one-page system for tracking the habits that matter — and why consistency beats intensity every time.",
    byline: {
      author: "the Editorial Team",
      date: "6 December 2026",
      readTime: "6 minute read",
    },
    publishedAt: "2026-12-06",
    heroImage: {
      src: "/images/unsplash-1495474472287-4d71bcdd2085.jpg",
      alt: "A quiet study corner with coffee and an open book",
      width: 1200,
      height: 800,
    },
    heroCaption: (
      <>
        The ledger’s home: wherever you actually sit, within reach of the
        pen. Systems beat motivation precisely because they do not need the
        mood to arrive.
      </>
    ),
    sections: [
      { id: "dl-1", num: "01", title: "Why a ledger" },
      { id: "dl-2", num: "02", title: "Building the page" },
      { id: "dl-3", num: "03", title: "The rule of the minimum" },
      { id: "dl-4", num: "04", title: "Reading the audit" },
    ],
    body: [
      {
        kind: "p",
        lead: true,
        children:
          "The most reliable way to become inconsistent is to rely on consistency. Real life does not feel like a productivity system — it feels like Tuesdays, interruptions and tiredness. What survives Tuesdays is not willpower but accounting: a written record so simple that tiredness can still complete it, and so honest that it shows you the truth about your own behaviour before the year has a chance to hide it.",
      },
      {
        kind: "h2",
        id: "dl-1",
        children: "Why a ledger",
      },
      {
        kind: "p",
        children:
          "This community studies merchant bankers, so borrow their core instrument. A ledger works because it converts behaviour into data — and data survives moods. Memory, by contrast, is a flattering accountant: it overweights the heroic weeks, forgets the empty ones, and lets you believe you are “basically consistent” with no evidence either way. The discipline ledger replaces that belief with a page you cannot argue with. Not to judge the numbers — to know them.",
      },
      {
        kind: "h2",
        id: "dl-2",
        children: "Building the page",
      },
      {
        kind: "p",
        children:
          "Take one page, paper or a plain note. Across the top, write three to five habits — no more. Down the left, the dates, one line per day. Each day gets one mark per habit: done, or not. That is the entire technology. The selection matters more than the tracking: choose habits that are (a) daily or near-daily, (b) small enough to survive a bad day, and (c) actually yours — pulled by a goal you can name, not pushed by an influencer’s morning you never wanted. Two minutes of language practice beats an hour of gym you visit four times a year.",
      },
      {
        kind: "figure",
        image: {
          src: "/images/fig-habit.jpg",
          alt: "A habit tracker journal page with checkboxes marked in pen",
          width: 1200,
          height: 1200,
        },
        caption: (
          <>
            Marks, not essays. The ledger’s discipline is that a tired
            person can still complete it — which is exactly when it
            matters.
          </>
        ),
      },
      {
        kind: "h2",
        id: "dl-3",
        children: "The rule of the minimum",
      },
      {
        kind: "p",
        children: (
          <>
            The ledger’s most important entry is the one you make on the
            bad day. Define, in advance, a <strong>minimum version</strong>{" "}
            of each habit — one paragraph read, one set done, ten words
            written — so that “done” remains available when life is heavy.
            A streak of minimums is worth more than a record broken by
            perfectionism, because the streak is not the point either: the
            point is that the <em>identity</em> — “I am someone who does
            this” — never hands in its notice. Missed days are data, not
            verdicts. Two missed days in a row, however, is a pattern the
            ledger exists to catch early.
          </>
        ),
      },
      {
        kind: "quote",
        children:
          "The ledger does not ask how you feel about the week. It asks what the week contained. That gap is where all the growth is.",
        cite: "— From the article",
      },
      {
        kind: "h2",
        id: "dl-4",
        children: "Reading the audit",
      },
      {
        kind: "p",
        children:
          "Once a month, read the page like an auditor, not a defendant. Three questions: Which habit is nearly always done? (That one no longer needs the ledger’s protection.) Which is nearly never done? (Either shrink it to its true minimum or admit it was borrowed ambition and strike it.) And where are the clusters of misses — the weeks, not the days, that collapsed? Clusters point at causes: sleep, workload, a schedule change the habits have not yet been reorganised around. This is the quiet compounding the module promises: not intensity, not streaks — a monthly, evidenced, one-habit-at-a-time adjustment of your actual life. Run it for a year and the ledger becomes the most honest document you own: a record of who you are becoming, kept in your own hand.",
      },
    ],
    tags: [
      "Habits",
      "Tracking",
      "Discipline",
    ],
    waMessage:
      "Hello, I just read 'The Discipline Ledger' and I have a question.",
    sourcesNote: (
      <>
        <strong>Editorial note.</strong> This module teaches a
        self-tracking method, not psychological or medical guidance. Where
        a habit touches health, consult qualified professionals.
      </>
    ),
    related: [
      {
        slug: "deep-attention-in-a-loud-world",
        field: "personal",
        fieldLabel: "Personal Development",
        title: "Deep Attention in a Loud World",
        excerpt:
          "The skill every other skill depends on. Practical routines for protecting focus.",
        author: "Editorial Team",
        date: "30 Nov 2026",
        readTime: "7 min read",
        image: {
          src: "/images/hero-deep-attention.jpg",
          alt: "A quiet reading corner with a warm lamp and an open book",
          width: 1200,
          height: 750,
        },
      },
      {
        slug: "paying-yourself-first-saving-habits",
        field: "financial",
        fieldLabel: "Financial Literacy",
        title: "Paying Yourself First: Saving Habits",
        excerpt:
          "Why the order of your payday matters more than its size — the same ledger logic, for money.",
        author: "Editorial Team",
        date: "3 Dec 2026",
        readTime: "6 min read",
        image: {
          src: "/images/hero-saving.jpg",
          alt: "A hand dropping a coin into a jar where a small plant is sprouting",
          width: 1200,
          height: 675,
        },
      },
    ],
    continue: {
      prev: {
        href: "/personal-development",
        label: "Personal Development",
        description: "The field page — six modules on the inner game.",
      },
      next: {
        href: "/knowledge-centre/deep-attention-in-a-loud-world",
        label: "Deep Attention in a Loud World",
        description: "Module 02 — the base currency of every other skill.",
      },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "deep-attention-in-a-loud-world",
    field: "personal",
    kicker: "Personal Development — Module 02",
    title: "Deep Attention in a Loud World",
    shortTitle: "Deep Attention in a Loud World",
    lede: "Every skill you will ever build is purchased with the same currency — attention — and the modern world is a machine built to spend it for you. Protecting focus is not a wellness fad; it is the foundational financial act of the mind.",
    description:
      "The skill every other skill depends on. Practical routines for protecting focus — drawn from history’s great workers.",
    byline: {
      author: "the Editorial Team",
      date: "30 November 2026",
      readTime: "7 minute read",
    },
    publishedAt: "2026-11-30",
    heroImage: {
      src: "/images/hero-deep-attention.jpg",
      alt: "A quiet reading corner with a warm lamp and an open book",
      width: 1280,
      height: 810,
    },
    heroCaption: (
      <>
        Attention is chosen, not found. The corner is small on purpose —
        the boundaries are the feature.
      </>
    ),
    sections: [
      { id: "da-1", num: "01", title: "The base currency" },
      { id: "da-2", num: "02", title: "How the workers worked" },
      { id: "da-3", num: "03", title: "Defending the perimeter" },
      { id: "da-4", num: "04", title: "Training the muscle" },
    ],
    body: [
      {
        kind: "p",
        lead: true,
        children:
          "You cannot manage time; you can only manage attention. Time passes identically whether you own it or lose it — attention is the only resource whose direction you actually control. And it is finite in a way money is not: spent on one thing, it is gone for everything else that day. This makes the modern environment — engineered, in the most literal sense, to capture and resell your focus — the central obstacle to every ambition in this field of study.",
      },
      {
        kind: "h2",
        id: "da-1",
        children: "The base currency",
      },
      {
        kind: "p",
        children:
          "Consider what deep attention costs and buys. An hour of undistracted work on a hard problem is not worth one hour of distracted work plus one hour of distracted work; it is worth several of them, because hard problems yield to <em>momentum</em> — the accumulated context you rebuild from scratch every time you switch away. Interruptions do not subtract minutes; they subtract momentum, and momentum is the actual unit of progress. This is why a protected hour can outperform a fragmented afternoon, and why the quiet corner with a lamp is not nostalgia. It is infrastructure.",
      },
      {
        kind: "h2",
        id: "da-2",
        children: "How the workers worked",
      },
      {
        kind: "p",
        children: (
          <>
            The documented routines of history’s most productive people
            share one trait, and it is not genius — it is{" "}
            <strong>protected, regular, bounded work</strong>. Darwin wrote
            for a few fixed hours each morning and was ruthless about
            them. Anthony Trollope wrote before his day job, paying
            himself by the quarter-hour on a watch before him. The
            Rothschild partners read markets and correspondence at fixed
            hours, in silence, daily, across decades. The details differ;
            the architecture is identical: a fixed time, a fixed place, a
            known duration, and the rest of the world kept outside the
            door. What looks like discipline from the outside is, from the
            inside, mostly <em>logistics</em>.
          </>
        ),
      },
      {
        kind: "quote",
        children:
          "The great workers were not better at resisting distraction. They were better at not having to.",
        cite: "— From the article",
      },
      {
        kind: "h2",
        id: "da-3",
        children: "Defending the perimeter",
      },
      {
        kind: "p",
        children:
          "Turn their architecture into your perimeter. Choose the when — the same slot daily if possible, because a scheduled hour survives; a hoped-for hour does not. Choose the where — one corner, one desk, one café seat, used for this and nothing else, so the place itself recalls the work. Define the duration and keep it short enough to be undaunted — fifty minutes is a real session; four hours is a fantasy. And set the boundary in advance: phone in another room (studies of presence are consistent on the mere-location effect — an ignored phone still taxes attention), notifications off at the source, internet blocked if the task allows. Defend the perimeter physically, because every argument you have with an app is an argument you have already lost.",
      },
      {
        kind: "h2",
        id: "da-4",
        children: "Training the muscle",
      },
      {
        kind: "ul",
        items: [
          <>
            <strong>Start embarrassingly small.</strong> One protected
            25-minute block a day, completed, beats an ambitious plan
            abandoned by Thursday. Capacity grows like the ledger’s
            streaks — by repetition, not declaration.
          </>,
          <>
            <strong>Notice the reach.</strong> The urge to check is a
            reflex with a rise and a fall; surf it for ninety seconds and
            it usually breaks. Naming it — “that was a reach” — is the
            whole training.
          </>,
          <>
            <strong>Single-task on purpose.</strong> Do one ordinary thing
            a day with full attention — a meal, a walk, one page. The
            gym for attention is ordinary life.
          </>,
          <>
            <strong>Keep the ledger.</strong> Mark each protected block as
            a habit done (Module 01). Attention compounds exactly like
            the ledger says everything else does.
          </>,
        ],
      },
      {
        kind: "p",
        children:
          "Deep attention is the module the rest of the path stands on — reading, thinking, writing and leading all purchase their progress with this one currency. Defended, it is the closest thing to a superpower the modern world still allows. Spent passively, it funds everyone else’s business plan. Choose — because not choosing is also a spend.",
      },
    ],
    tags: [
      "Attention",
      "Focus",
      "Deep work",
    ],
    waMessage:
      "Hello, I just read 'Deep Attention in a Loud World' and I have a question.",
    sourcesNote: (
      <>
        <strong>Editorial note.</strong> This module teaches productivity
        routines, not medical advice. Where attention difficulties affect
        your health or work materially, consult a qualified professional.
      </>
    ),
    related: [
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
          src: "/images/hero-first-hour.jpg",
          alt: "Sunrise over a calm sea at the start of the day",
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
    ],
    continue: {
      prev: {
        href: "/knowledge-centre/the-discipline-ledger-small-habits-compounded",
        label: "The Discipline Ledger",
        description: "Module 01 — behaviour, kept in accounting.",
      },
      next: {
        href: "/knowledge-centre/thinking-in-second-order",
        label: "Thinking in Second Order",
        description: "Module 03 — “and then what?”",
      },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "thinking-in-second-order",
    field: "personal",
    kicker: "Personal Development — Module 03",
    title: "Thinking in Second Order: The Habit of “And Then What?”",
    shortTitle: "Thinking in Second Order",
    lede: "First-order thinking says the plan will work. Second-order thinking asks what the world does once it has been worked. The difference between the two is the difference between most people’s results and the results of the people this archive studies.",
    description:
      "The habit of asking “and then what?” — how to see one move ahead of your own decisions.",
    byline: {
      author: "the Editorial Team",
      date: "26 November 2026",
      readTime: "6 minute read",
    },
    publishedAt: "2026-11-26",
    heroImage: {
      src: "/images/hero-second-order.jpg",
      alt: "A chess board in black and white, one pawn in sharp focus ahead of the rest",
      width: 1400,
      height: 926,
    },
    heroCaption: (
      <>
        The good player sees the move. The great player sees the position
        after the move — and the position after the reply.
      </>
    ),
    sections: [
      { id: "so-1", num: "01", title: "Two orders of thinking" },
      { id: "so-2", num: "02", title: "The three-question drill" },
      { id: "so-3", num: "03", title: "History’s second-order minds" },
      { id: "so-4", num: "04", title: "Making it a habit" },
    ],
    body: [
      {
        kind: "p",
        lead: true,
        children:
          "Most decisions are made — and evaluated — at first order: I do X, I get Y, done. The coffee is cheap, the discount is real, the hire is immediate help. First-order thinking is not laziness; it is the brain’s default, and it is right most of the time, which is what makes it so expensive on the occasions it is wrong.",
      },
      {
        kind: "h2",
        id: "so-1",
        children: "Two orders of thinking",
      },
      {
        kind: "p",
        children: (
          <>
            Second-order thinking is the deliberate extra step:{" "}
            <strong>and then what?</strong> The low price attracts
            everyone — and then what happens to the queue, the quality,
            the margin that funds repairs? The promotion is more money —
            and then what does the new role do to your hours, your
            learning, your next three moves? The hiring freeze saves this
            quarter — and then what does the workload do to the people who
            stay? Second-order thinking is simply refusing to stop the
            analysis at the first consequence — because the first
            consequence is the one everyone else can also see, and
            therefore the one that carries no edge, no warning and no
            surprise.
          </>
        ),
      },
      {
        kind: "quote",
        children:
          "First-order thinking tells you what a decision does to you today. Second-order thinking tells you what today’s decision does to everyone else’s tomorrow — including your own.",
        cite: "— From the article",
      },
      {
        kind: "h2",
        id: "so-2",
        children: "The three-question drill",
      },
      {
        kind: "ul",
        items: [
          <>
            <strong>“And then what?”</strong> — asked three times, out
            loud, for any decision above a threshold you set. The first
            answer is obvious; the second is useful; the third is
            occasionally the whole point.
          </>,
          <>
            <strong>“Who else reacts?”</strong> — every decision lands in
            a world of other deciders: competitors, colleagues, markets,
            your own future self. Model at least one counter-move before
            committing.
          </>,
          <>
            <strong>“What does this make easier later — and what does it
            make harder?”</strong> — decisions are also investments in
            trajectory, not just outcomes. The habit that gets you through
            this month may be the trap that owns next year.
          </>,
        ],
      },
      {
        kind: "h2",
        id: "so-3",
        children: "History’s second-order minds",
      },
      {
        kind: "p",
        children:
          "The archive this community studies is a gallery of second-order thinking. The family’s founding move — placing five sons in five cities — was not first-order expansion; it was a position taken against a future no one could predict: whatever happened to any one city, the network survived. Nathan’s post-Waterloo bond position was second-order twice over: peace would revive the bond market (first order), and peace would revive it <em>for years</em>, because the peace settlement itself created the conditions (second order) — which is why he could hold when the market’s first-order traders were taking profits in months. And the dynasty’s reputation discipline — exact dealing even when a cheaper dodge was available — is second-order economics of the purest kind: the cost was first-order and visible; the return was trust, compounding across decades and borders.",
      },
      {
        kind: "h2",
        id: "so-4",
        children: "Making it a habit",
      },
      {
        kind: "p",
        children:
          "Because the brain will not volunteer the extra step, systematise it. Attach the drill to decisions above a real threshold — anything costing money, time or reputation you would notice losing. Write the three answers down; writing is not decoration, it is what stops the drill collapsing into a nod. Review the call in a month — a one-line note in your ledger — because second-order thinking is trained the way every skill in this field is: by feedback, not intention. Do this for a season and you will notice the quiet shift the module promises — fewer surprises, because you had already imagined most of them; and better decisions, judged not by their first results but by their positions.",
      },
    ],
    tags: [
      "Decision making",
      "Second-order thinking",
      "Judgement",
    ],
    waMessage:
      "Hello, I just read 'Thinking in Second Order' and I have a question.",
    sourcesNote: (
      <>
        <strong>Editorial note.</strong> This module teaches a decision
        habit, not investment or business advice. Historical examples are
        drawn from the Rothschild Archive’s published records and standard
        biographies.
      </>
    ),
    related: [
      {
        slug: "writing-to-think-not-to-perform",
        field: "personal",
        fieldLabel: "Personal Development",
        title: "Writing to Think, Not to Perform",
        excerpt:
          "The notebook habit of history’s great decision-makers, and how to make it yours.",
        author: "Editorial Team",
        date: "22 Nov 2026",
        readTime: "6 min read",
        image: {
          src: "/images/hero-writing.jpg",
          alt: "Hands writing in an open notebook by a window",
          width: 1200,
          height: 2100,
        },
      },
      {
        slug: "deep-attention-in-a-loud-world",
        field: "personal",
        fieldLabel: "Personal Development",
        title: "Deep Attention in a Loud World",
        excerpt:
          "The skill every other skill depends on — and how to protect it.",
        author: "Editorial Team",
        date: "30 Nov 2026",
        readTime: "7 min read",
        image: {
          src: "/images/hero-deep-attention.jpg",
          alt: "A quiet reading corner with a warm lamp and an open book",
          width: 1200,
          height: 750,
        },
      },
    ],
    continue: {
      prev: {
        href: "/knowledge-centre/deep-attention-in-a-loud-world",
        label: "Deep Attention in a Loud World",
        description: "Module 02 — the currency thinking spends.",
      },
      next: {
        href: "/knowledge-centre/reading-like-an-investor-in-history",
        label: "Reading Like an Investor in History",
        description: "Module 04 — primary sources, a pencil, and patience.",
      },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "reading-like-an-investor-in-history",
    field: "personal",
    kicker: "Personal Development — Module 04",
    title: "Reading Like an Investor in History",
    shortTitle: "Reading Like an Investor in History",
    lede: "Serious books are the cheapest mentors available and the most commonly wasted. The skill of reading them — slowly, with a pencil, in conversation with the record — is a trainable discipline with compounding returns.",
    description:
      "How to read primary sources and serious books with a pencil — a lost skill with outsized returns.",
    byline: {
      author: "the Editorial Team",
      date: "28 November 2026",
      readTime: "7 minute read",
    },
    publishedAt: "2026-11-28",
    heroImage: {
      src: "/images/unsplash-1450101499163-c8848c66ca85.jpg",
      alt: "A notebook and pen laid beside a book for close reading",
      width: 1200,
      height: 801,
    },
    heroCaption: (
      <>
        The pencil is not decoration; it is the difference between
        reading and merely having read.
      </>
    ),
    sections: [
      { id: "ri-1", num: "01", title: "Read like the money is real" },
      { id: "ri-2", num: "02", title: "The pencil method" },
      { id: "ri-3", num: "03", title: "Sources over summaries" },
      { id: "ri-4", num: "04", title: "The compounding shelf" },
    ],
    body: [
      {
        kind: "p",
        lead: true,
        children:
          "An investor would never buy a company because a stranger on the internet summarised it — yet that is exactly how most of us consume serious books: pre-digested, quoted second-hand, and forgotten by Friday. Reading like an investor means treating a book as what it is: someone’s entire compressed experience, available at the price of a few hours of undivided attention. The discipline is the same one the financial field teaches — do the primary research, be slow, keep notes, hold positions.",
      },
      {
        kind: "h2",
        id: "ri-1",
        children: "Read like the money is real",
      },
      {
        kind: "p",
        children:
          "Investors distinguish between information and edge — the first is everywhere; the second is what survives study. The same split runs through reading. Skimming forty summaries is information; sitting with one difficult book until its argument is yours is edge. The reading rules follow from the money metaphor: diversify a little, concentrate mostly; buy for the long term, not the headline; review your positions; and never confuse activity with returns. A shelf of owned-and-unread books is a portfolio of unexecuted trades.",
      },
      {
        kind: "h2",
        id: "ri-2",
        children: "The pencil method",
      },
      {
        kind: "p",
        children:
          "The physical method is old and it works. Mark the margin with your own three symbols — one for agreement, one for doubt, one for “this connects to something I know”. Argue with the author in writing; where you suspect a claim, note the objection rather than absorbing it. At the end of each chapter, close the book and write three sentences of your own: what the chapter claimed, what convinced you, and what you would test. Slow? Yes — deliberately. The goal is not pages per hour. The goal is that a year later the argument is still yours, which no highlight ever accomplished.",
      },
      {
        kind: "figure",
        image: {
          src: "/images/fig-old-books.jpg",
          alt: "A row of antique leather-bound books on a shelf",
          width: 1200,
          height: 1600,
        },
        caption: (
          <>
            Old books are the record, priced below their value for
            centuries. The arbitrage has not closed yet.
          </>
        ),
      },
      {
        kind: "quote",
        children:
          "Summaries tell you what a book says. Reading like an investor tells you whether it was true — and what it is worth to you.",
        cite: "— From the article",
      },
      {
        kind: "h2",
        id: "ri-3",
        children: "Sources over summaries",
      },
      {
        kind: "p",
        children:
          "The habit generalises into a rule for all information: prefer the source. This site practices the rule in its own field — every Rothschild legend on these pages is checked against the documentary record, because the record and the rumour have lived separate lives for two centuries. Apply the same discipline to everything: the statistic, the quotation, the claim about history that fits a little too neatly. Trace it one step toward its origin before you spend belief on it. The primary habit is not pedantry; it is self-defence in an economy where secondary accounts are free and often funded by your outrage.",
      },
      {
        kind: "h2",
        id: "ri-4",
        children: "The compounding shelf",
      },
      {
        kind: "p",
        children:
          "The long-run returns of reading compound like capital — slowly, then unmistakably. Twenty genuinely-mastered books, revisited and connected, build a lattice that makes the twenty-first faster, because each new idea now has somewhere to attach. This is exactly how the archive’s subjects read: the merchant houses treated correspondence, market reports and books as one information system, read with pencil and argued over at the partners’ table. You have the same access they had, minus the couriers — a library card and a pencil. The arbitrage is still open.",
      },
    ],
    tags: [
      "Reading",
      "Primary sources",
      "Learning",
    ],
    waMessage:
      "Hello, I just read 'Reading Like an Investor in History' and I have a question.",
    sourcesNote: (
      <>
        <strong>Editorial note.</strong> This module teaches a reading
        method. Historical reading practices of the merchant houses are
        drawn from standard biographies and the Rothschild Archive’s
        published records.
      </>
    ),
    related: [
      {
        slug: "writing-to-think-not-to-perform",
        field: "personal",
        fieldLabel: "Personal Development",
        title: "Writing to Think, Not to Perform",
        excerpt:
          "The notebook habit of history’s great decision-makers, and how to make it yours in ten minutes a day.",
        author: "Editorial Team",
        date: "22 Nov 2026",
        readTime: "6 min read",
        image: {
          src: "/images/hero-writing.jpg",
          alt: "Hands writing in an open notebook by a window",
          width: 1200,
          height: 2100,
        },
      },
      {
        slug: "what-is-compound-interest-really",
        field: "financial",
        fieldLabel: "Financial Literacy",
        title: "What Is Compound Interest, Really?",
        excerpt:
          "The arithmetic behind the reading metaphor — why slow accumulation beats bursts.",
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
    ],
    continue: {
      prev: {
        href: "/knowledge-centre/thinking-in-second-order",
        label: "Thinking in Second Order",
        description: "Module 03 — the extra question that finds the edge.",
      },
      next: {
        href: "/knowledge-centre/writing-to-think-not-to-perform",
        label: "Writing to Think, Not to Perform",
        description: "Module 05 — the page as a thinking tool.",
      },
    },
  },
];
