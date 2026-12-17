/* ==========================================================================
   ARTICLE BODIES — Personal Development, part B
   content/article-bodies/personal-b.tsx

   5. Writing to Think, Not to Perform
   6. Leading Without a Title
   7. The First Hour: How History's Great Minds Started the Day
   ========================================================================== */
import type { Article } from "../article-types";

export const personalBodiesB: Article[] = [
  {
    slug: "writing-to-think-not-to-perform",
    field: "personal",
    kicker: "Personal Development — Module 05",
    title: "Writing to Think, Not to Perform",
    shortTitle: "Writing to Think, Not to Perform",
    lede: "The notebook is the oldest thinking technology on earth, and the only one that argues back. Ten honest minutes a day at it will outperform any productivity system you can buy.",
    description:
      "The notebook habit of history’s great decision-makers, and how to make it yours in ten minutes a day.",
    byline: {
      author: "the Editorial Team",
      date: "22 November 2026",
      readTime: "6 minute read",
    },
    publishedAt: "2026-11-22",
    heroImage: {
      src: "/images/hero-writing.jpg",
      alt: "Hands writing in an open notebook with a pen, by a window",
      width: 768,
      height: 1344,
    },
    heroCaption: (
      <>
        The page is not for the audience. The page is where the thinking
        gets caught before it escapes.
      </>
    ),
    sections: [
      { id: "wr-1", num: "01", title: "The mind’s outboard motor" },
      { id: "wr-2", num: "02", title: "Writing to think, not to perform" },
      { id: "wr-3", num: "03", title: "The ten-minute method" },
      { id: "wr-4", num: "04", title: "What history’s notebooks show" },
    ],
    body: [
      {
        kind: "p",
        lead: true,
        children:
          "There is a simple experiment that proves writing thinks for you. Take a problem you have been turning over for a week, set a timer for ten minutes, and write your way through it — not about it, through it: what the problem actually is, what you have assumed, what you would try first. The version of the answer that appears on the page will be more organised, more honest and further along than anything your looping thoughts produced in seven days.",
      },
      {
        kind: "h2",
        id: "wr-1",
        children: "The mind’s outboard motor",
      },
      {
        kind: "p",
        children:
          "The reason is mechanical. Working memory — the mind’s workbench — holds a handful of items at once, and thinking that stays in the head is limited to what fits on that bench. Writing extends the bench: it parks each thought on paper, where you can inspect it, compare it to the thought before, and build chains longer than memory allows. Psychologists have called writing “thinking outside the brain”; the phrase is exact. On paper, you can see your own reasoning — including its holes, which is the part the head politely hides.",
      },
      {
        kind: "h2",
        id: "wr-2",
        children: "Writing to think, not to perform",
      },
      {
        kind: "p",
        children:
          "The modern habit of writing has been captured by the audience. We draft posts, not thoughts; the sentence asks “is this shareable?” before it asks “is this true?”. Writing to think is the opposite channel: it terminates at the page and no further. Nobody grades it. Spelling does not count. The only test is whether, at the end of the ten minutes, you understand the thing better than at the start. This distinction matters because performative writing makes you dumber about your own life — it optimises for how thinking looks, not what it finds.",
      },
      {
        kind: "quote",
        children:
          "Speech hides thought’s gaps by moving; the page exposes them by standing still. That is not the page’s flaw. That is its function.",
        cite: "— From the article",
      },
      {
        kind: "h2",
        id: "wr-3",
        children: "The ten-minute method",
      },
      {
        kind: "p",
        children:
          "The practice is deliberately unromantic. Same time daily — morning works best for most, because the ledger of the day has not yet filled the mind. Ten minutes, a timer, paper or a plain-text file with everything else closed. One of three prompts: <strong>the problem</strong> — what am I actually wrestling with, and what have I assumed? <strong>The review</strong> — what did today/yesterday teach, and what would I repeat? <strong>the question</strong> — what am I avoiding writing down? Write without lifting the pen; if the sentence stalls, write the stall itself (“I keep avoiding the part about money because…”). The stall is usually where the real subject lives.",
      },
      {
        kind: "ul",
        items: [
          <>
            <strong>Keep it private.</strong> The moment an audience
            appears, the performance instinct arrives with it. This is a
            room with one person in it.
          </>,
          <>
            <strong>Date everything.</strong> Six months of dated pages
            is a personal archive — reread monthly, and meet your past
            self’s judgement.
          </>,
          <>
            <strong>Re-read to improve.</strong> Once a week, read only
            the week’s pages with one question: what was I wrong about?
            This is the feedback loop that turns writing into training.
          </>,
          <>
            <strong>Let it feed the other modules.</strong> The notebook
            is the ledger’s sibling: attention problems, second-order
            gaps and reading notes all belong in it. One book, many
            uses.
          </>,
        ],
      },
      {
        kind: "h2",
        id: "wr-4",
        children: "What history’s notebooks show",
      },
      {
        kind: "p",
        children:
          "The biographical record is consistent and slightly shocking in its consistency. The decision-makers this community studies — the merchant partners, the statesmen, the scientists — were nearly all writers, in the private sense: Darwin’s notebooks, Franklin’s self-auditing journals, the partners’ letters that doubled as thinking instruments. The pattern is not that great minds wrote; it is that the writing is where the greatness was assembled, entry by entry, long before anyone could see it. The notebook is not the residue of their thinking. In a meaningful sense, it was the factory.",
      },
      {
        kind: "p",
        children:
          "Ten minutes a day is the whole requirement. Begin tonight — not with a beautiful notebook and a system, but with a scrap of paper and the one question you have been circling all week. The page is waiting, and unlike every other tool in this field, it works exactly as well as the century-old version.",
      },
    ],
    tags: [
      "Writing",
      "Journaling",
      "Thinking tools",
    ],
    waMessage:
      "Hello, I just read 'Writing to Think, Not to Perform' and I have a question.",
    sourcesNote: (
      <>
        <strong>Editorial note.</strong> This module teaches a journaling
        practice, not psychological therapy. Where difficult subjects
        persist, consult a qualified professional.
      </>
    ),
    related: [
      {
        slug: "reading-like-an-investor-in-history",
        field: "personal",
        fieldLabel: "Personal Development",
        title: "Reading Like an Investor in History",
        excerpt:
          "How to read primary sources and serious books with a pencil — the input side of the notebook habit.",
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
        slug: "the-discipline-ledger-small-habits-compounded",
        field: "personal",
        fieldLabel: "Personal Development",
        title: "The Discipline Ledger: Small Habits, Compounded",
        excerpt:
          "A one-page system for tracking the habits that matter — the ledger this habit belongs in.",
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
    ],
    continue: {
      prev: {
        href: "/knowledge-centre/reading-like-an-investor-in-history",
        label: "Reading Like an Investor in History",
        description: "Module 04 — the pencil method, and why sources beat summaries.",
      },
      next: {
        href: "/knowledge-centre/leading-without-a-title",
        label: "Leading Without a Title",
        description: "Module 06 — influence before authority.",
      },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "leading-without-a-title",
    field: "personal",
    kicker: "Personal Development — Module 06",
    title: "Leading Without a Title",
    shortTitle: "Leading Without a Title",
    lede: "Authority is granted by org charts; influence is granted by people, one decision at a time. The second is available to anyone — which is fortunate, because it is the one that actually moves rooms.",
    description:
      "Influence before authority — how to lead a room you do not own, with integrity intact.",
    byline: {
      author: "the Editorial Team",
      date: "16 November 2026",
      readTime: "7 minute read",
    },
    publishedAt: "2026-11-16",
    heroImage: {
      src: "/images/hero-leading.jpg",
      alt: "A team collaborating around a whiteboard in a meeting room",
      width: 1200,
      height: 675,
    },
    heroCaption: (
      <>
        The person at the whiteboard is not always the leader. Look for
        who the room watches when the decision gets hard.
      </>
    ),
    sections: [
      { id: "lw-1", num: "01", title: "Two currencies of leadership" },
      { id: "lw-2", num: "02", title: "The behaviours that build influence" },
      { id: "lw-3", num: "03", title: "Leading up and sideways" },
      { id: "lw-4", num: "04", title: "Integrity intact" },
    ],
    body: [
      {
        kind: "p",
        lead: true,
        children:
          "Every organisation contains two hierarchies. One is printed on the org chart: titles, reporting lines, the authority to say yes and no. The other is invisible and far more accurate: who the room actually listens to, who gets asked the real questions, whose absence changes the meeting. The two hierarchies overlap imperfectly, and everyone has met the titled non-leader and the untitled one around whom everything quietly organises. This module is about becoming the second kind — especially before you have the first kind’s paperwork.",
      },
      {
        kind: "h2",
        id: "lw-1",
        children: "Two currencies of leadership",
      },
      {
        kind: "p",
        children:
          "The chart’s currency is authority — granted instantly, revoked by reorganisation, blind to merit. The room’s currency is influence — earned in drops, spent in buckets, and visible only in other people’s behaviour: the questions they bring you, the credit they lend your judgements, the risks they take on your word. Influence has exactly three sources, and all of them are within reach without a title: competence worth consulting, generosity worth repaying, and judgement worth trusting. None of them can be announced; all of them are observed.",
      },
      {
        kind: "h2",
        id: "lw-2",
        children: "The behaviours that build influence",
      },
      {
        kind: "ul",
        items: [
          <>
            <strong>Go first on the unfun jobs.</strong> The agenda item
            nobody wants — the messy data, the awkward call, the
            follow-up — is where reputations are quietly minted.
          </>,
          <>
            <strong>Make others’ work visible.</strong> Credit is the
            rarest currency in most rooms; the person who spends it on
            others is noticed by everyone except the person trying to
            hoard it.
          </>,
          <>
            <strong>Say the useful true thing, politely.</strong> Rooms
            starve for the observation everyone sees and no one says.
            Deliver it without heat, and you become the person the room
            waits for.
          </>,
          <>
            <strong>Close loops.</strong> “I’ll check and come back
            Friday” — and then coming back Friday — is, over a year,
            the entire foundation of trust.
          </>,
          <>
            <strong>Stay calm at the summit.</strong> Anyone can be
            steady when things work. One composed hour in a genuine
            crisis buys years of credibility.
          </>,
        ],
      },
      {
        kind: "quote",
        children:
          "Titles let you assign work. Influence is when the best person volunteers for yours.",
        cite: "— From the article",
      },
      {
        kind: "h2",
        id: "lw-3",
        children: "Leading up and sideways",
      },
      {
        kind: "p",
        children:
          "Without a title, most of your leadership is not downward — it is sideways and upward, which runs on different physics. Leading sideways means treating peers as customers of your reliability: bring finished work, bring context, bring the warning early. Leading upward is the misunderstood one — it is not managing your manager; it is <em>reducing the uncertainty your manager carries</em>. Arrive with options rather than problems, with the recommendation you would sign, with the status before you are asked. Do this consistently and you acquire the strangest power in organisations: being the person whose name makes the boss relax — and that person’s influence grows faster than any promotion.",
      },
      {
        kind: "h2",
        id: "lw-4",
        children: "Integrity intact",
      },
      {
        kind: "p",
        children:
          "The module’s warning, and it is the archive’s oldest one: influence built on politics is a loan, not an asset. The version that endures is built on demonstrated reliability and honest dealing — the same trust infrastructure the court factors traded in for centuries. Politically acquired influence must be defended with more politics; integrity-acquired influence defends itself, because it is held by other people’s judgement rather than your maneuvering. Lead the room you do not own by becoming the person the room can rely on — and let the title, if it ever comes, be a formality that catches up.",
      },
    ],
    tags: [
      "Leadership",
      "Influence",
      "Career skills",
    ],
    waMessage:
      "Hello, I just read 'Leading Without a Title' and I have a question.",
    sourcesNote: (
      <>
        <strong>Editorial note.</strong> This module teaches workplace
        leadership habits. Historical parallels draw on the Rothschild
        Archive’s published records of the family’s partnership culture.
      </>
    ),
    related: [
      {
        slug: "hiring-and-leading-the-first-five",
        field: "entrepreneurship",
        fieldLabel: "Entrepreneurship",
        title: "Hiring and Leading the First Five",
        excerpt:
          "The jump from doing to organising — recruiting, delegating and setting standards.",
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
      {
        slug: "founder-ethics-the-long-game",
        field: "entrepreneurship",
        fieldLabel: "Entrepreneurship",
        title: "Founder Ethics: The Long Game",
        excerpt:
          "Reputation compounds like capital — the second ledger every leader keeps.",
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
    ],
    continue: {
      prev: {
        href: "/knowledge-centre/writing-to-think-not-to-perform",
        label: "Writing to Think, Not to Perform",
        description: "Module 05 — the page as a thinking tool.",
      },
      next: {
        href: "/knowledge-centre/the-first-hour-how-historys-great-minds-started-the-day",
        label: "The First Hour",
        description: "The documented mornings — versus the Instagram version.",
      },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "the-first-hour-how-historys-great-minds-started-the-day",
    field: "personal",
    kicker: "Personal Development — The Record",
    title: "The First Hour: How History’s Great Minds Started the Day",
    shortTitle: "The First Hour",
    lede: "The internet sells 5 a.m. ice baths and miracle routines. The documented record is humbler — and more useful: the great workers protected their first hour for the work that mattered, and mostly ignored everything else.",
    description:
      "The morning routines that actually appear in the record — separated from the Instagram version.",
    byline: {
      author: "the Editorial Team",
      date: "19 November 2026",
      readTime: "5 minute read",
    },
    publishedAt: "2026-11-19",
    heroImage: {
      src: "/images/hero-first-hour.jpg",
      alt: "Calm sunrise light over water at the start of the day",
      width: 1200,
      height: 800,
    },
    heroCaption: (
      <>
        The first hour is the day’s most defensible territory — before
        the world has filed its claims on your attention.
      </>
    ),
    sections: [
      { id: "fh-1", num: "01", title: "The Instagram version" },
      { id: "fh-2", num: "02", title: "What the record shows" },
      { id: "fh-3", num: "03", title: "The pattern behind the details" },
      { id: "fh-4", num: "04", title: "Designing your first hour" },
    ],
    body: [
      {
        kind: "p",
        lead: true,
        children:
          "Morning routines have become a genre of performance art: the cold plunge, the seventeen supplements, the 4:45 alarm posted with sunrise photography. The documented mornings of history’s genuinely productive people are nothing like this — which is excellent news, because what they actually did is available to anyone, tonight, without purchasing anything.",
      },
      {
        kind: "h2",
        id: "fh-1",
        children: "The Instagram version",
      },
      {
        kind: "p",
        children:
          "Notice what the performance version sells: intensity, exclusivity and gear. Its routines are designed to be photographed. The test of a real routine is the opposite — it is designed to be repeated invisibly, on bad days, in boring weeks, for years. This community’s standard applies cleanly: separate the record from the legend before you copy either one.",
      },
      {
        kind: "h2",
        id: "fh-2",
        children: "What the record shows",
      },
      {
        kind: "p",
        children:
          "The documented first hours share a boring skeleton. Darwin walked his fixed circuit before breakfast and then worked — the same walk, the same hours, for decades. Trollope wrote from 5:30 to before his Post Office job, watch on the desk, paying himself by the quarter-hour. The Rothschild partners rose early to read the markets’ overnight letters before the day’s meetings could claim them. Churchill famously worked from bed in the morning dictating — not from laziness, but because he had noticed that his best hours came before noon, and he organised his life around the observation rather than around convention. Different bodies, different centuries, one architecture.",
      },
      {
        kind: "quote",
        children:
          "The great mornings were not heroic. They were scheduled — which is precisely what made them survivable.",
        cite: "— From the article",
      },
      {
        kind: "h2",
        id: "fh-3",
        children: "The pattern behind the details",
      },
      {
        kind: "p",
        children: (
          <>
            Strip the biographies down and three design rules remain.
            <strong>First, the hardest thing went first</strong> — not the
            most urgent thing, the most <em>important</em> thing, before
            the day’s demands could reach the mind (Module 02’s protected
            hour, placed at the top). <strong>Second, the routine was
            boring on purpose</strong> — the same time, the same place,
            the same opening action, because decisions spent on “when and
            where” are stolen from “what”. <strong>Third, the routine
            ended</strong> — a defined close, a breakfast, a walk, a
            train to catch. The first hour was a session, not a
            lifestyle.
          </>
        ),
      },
      {
        kind: "h2",
        id: "fh-4",
        children: "Designing your first hour",
      },
      {
        kind: "ul",
        items: [
          <>
            <strong>Claim it by subtraction.</strong> Nothing on the
            phone — no feeds, no news, no inbox — until the hour is
            spent. The inbox is everyone else’s first hour for your
            attention.
          </>,
          <>
            <strong>One named task.</strong> Decide the night before what
            the hour is for; morning is for executing, not choosing.
          </>,
          <>
            <strong>Match your rhythm, not a guru’s.</strong> If your
            clear hours are 9 to 11, defend those. The record’s people
            organised around their energy, not around a number on an
            alarm clock.
          </>,
          <>
            <strong>Keep the ledger.</strong> Mark the hour done, daily
            (Module 01). After a month, the page will tell you what the
            sunrise photography never could: whether it is working.
          </>,
        ],
      },
      {
        kind: "p",
        children:
          "That is the whole finding of the record, minus the mythology: the first hour, protected and repeated, spent on the thing you would regret not doing. It is the least photogenic routine ever documented — and the only one that reliably compounds.",
      },
    ],
    tags: [
      "Morning routines",
      "Myth vs record",
      "Habits",
    ],
    waMessage:
      "Hello, I just read 'The First Hour' and I have a question.",
    sourcesNote: (
      <>
        <strong>Editorial note.</strong> Documented routines are drawn
        from standard biographies (Darwin, Trollope, Churchill) and the
        Rothschild Archive’s published records. This module teaches habit
        design, not medical guidance — sleep needs vary; consult a
        professional where health is concerned.
      </>
    ),
    related: [
      {
        slug: "deep-attention-in-a-loud-world",
        field: "personal",
        fieldLabel: "Personal Development",
        title: "Deep Attention in a Loud World",
        excerpt:
          "The skill every other skill depends on — the currency the first hour spends.",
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
        slug: "the-discipline-ledger-small-habits-compounded",
        field: "personal",
        fieldLabel: "Personal Development",
        title: "The Discipline Ledger: Small Habits, Compounded",
        excerpt:
          "A one-page system for tracking the habits that matter — including this one.",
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
    ],
    continue: {
      prev: {
        href: "/knowledge-centre/leading-without-a-title",
        label: "Leading Without a Title",
        description: "Module 06 — the room watches behaviour, not titles.",
      },
      next: {
        href: "/community",
        label: "Community",
        description: "How members meet, discuss and learn together — free and voluntary.",
      },
    },
  },
];
