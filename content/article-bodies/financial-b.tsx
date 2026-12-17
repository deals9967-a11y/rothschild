/* ==========================================================================
   ARTICLE BODIES — Financial Literacy, part B
   content/article-bodies/financial-b.tsx

   5. Inflation: The Quiet Force
   6. Time in the Market: Compounding Basics
   7. The 50/30/20 Method: A First Budget That Sticks
   8. What Is Compound Interest, Really?
   ========================================================================== */
import type { Article } from "../article-types";

export const financialBodiesB: Article[] = [
  {
    slug: "inflation-the-quiet-force",
    field: "financial",
    kicker: "Financial Literacy — Module 05",
    title: "Inflation: The Quiet Force",
    shortTitle: "Inflation: The Quiet Force",
    lede: "No one sends you a bill for inflation, and no one asks your permission. It is the only financial force that works while you sleep — on your money, and against you. Understanding it changes where you keep the difference.",
    description:
      "What purchasing power really means, why cash under the mattress loses yearly, and what history teaches about eroding currencies.",
    byline: {
      author: "the Editorial Team",
      date: "17 December 2026",
      readTime: "6 minute read",
    },
    publishedAt: "2026-12-17",
    heroImage: {
      src: "/images/hero-inflation.jpg",
      alt: "A wicker basket of fresh groceries on a wooden table",
      width: 1200,
      height: 800,
    },
    heroCaption: (
      <>
        The same basket, a different price. Inflation is invisible until
        you buy something you bought last year — which is why the record
        matters more than the feeling.
      </>
    ),
    sections: [
      { id: "in-1", num: "01", title: "The tax no one votes for" },
      { id: "in-2", num: "02", title: "How it is measured" },
      { id: "in-3", num: "03", title: "The mattress problem" },
      { id: "in-4", num: "04", title: "What history teaches" },
    ],
    body: [
      {
        kind: "p",
        lead: true,
        children:
          "Inflation is a quiet, permanent renegotiation of the price of everything, conducted without your signature. One year your grocery basket costs a hundred; a few years later the same basket costs noticeably more, and the difference did not go to anyone you can write to. Money that sits still does not stay the same — it quietly shrinks, because the goods it could buy last year have become dearer this year.",
      },
      {
        kind: "h2",
        id: "in-1",
        children: "The tax no one votes for",
      },
      {
        kind: "p",
        children:
          "Economists call inflation a fall in purchasing power, which is exactly right and exactly bloodless. Purchasing power is what your money can actually command: meals, rents, journeys, hours of other people’s work. When prices rise, your money commands less — even though the number in your account has not moved by a single unit. That is why inflation is sometimes called the tax no one votes for: it transfers purchasing power away from holders of idle cash without a single line on any invoice.",
      },
      {
        kind: "h2",
        id: "in-2",
        children: "How it is measured",
      },
      {
        kind: "p",
        children:
          "National statistics agencies track a basket — a fixed list of goods and services an average household buys — and record how its total price moves year to year. The percentage change in that basket is the inflation rate you read in the news. The basket matters because averages hide lives: if you rent, your personal inflation follows housing; if you are retired, healthcare weights more than the average person’s. Your personal rate is always a remix of the national one.",
      },
      {
        kind: "p",
        children: (
          <>
            A short arithmetic makes the force concrete. At 3 per cent
            annual inflation, prices rise by roughly a third over a decade —
            so money that bought the full basket in year one buys about{" "}
            <strong>three-quarters</strong> of it ten years later. At 7 per
            cent, prices double in about a decade. This doubling shortcut —
            divide 70 by the rate to get the doubling time in years — is
            worth keeping in your head. It turns an abstract percentage into
            a concrete sentence: “at this rate, prices double in my
            lifetime’s next chapter.”
          </>
        ),
      },
      {
        kind: "quote",
        children:
          "Cash is not a neutral resting place. It is a position — a bet that prices will stand still, which they have rarely done in living memory.",
        cite: "— From the article",
      },
      {
        kind: "h2",
        id: "in-3",
        children: "The mattress problem",
      },
      {
        kind: "p",
        children:
          "This is the module’s practical point. Savings held as pure cash — notes, a zero-interest account, the proverbial mattress — are exposed to the full force of inflation every year. A hundred units of purchasing power under the mattress at 3 per cent inflation becomes roughly ninety-seven next year, about eighty-eight in four years, without a single withdrawal. Cash is still the right home for the emergency buffer, where access is the entire point. But as a long-term store of value, idle cash has one job — losing slowly — and it does that job perfectly.",
      },
      {
        kind: "h2",
        id: "in-4",
        children: "What history teaches",
      },
      {
        kind: "p",
        children:
          "History’s lesson is not that inflation is always moderate. The twentieth century offers episodes — Weimar Germany in the 1920s most famously — where currencies lost most of their value in a few years, wiping out savers who held only cash and paper promises. The quieter lesson is more common and more useful: sustained moderate inflation, decade after decade, does the same damage at a pace nobody notices. The defence through every era has rhymed: own things whose value rises with prices — productive assets, skills that command wages, property where the maths allows — rather than money alone. Which is the precise bridge to this field’s final module: time in the market, and the force that works on the other side of the ledger — compounding, for you instead of against you.",
      },
    ],
    tags: [
      "Inflation",
      "Purchasing power",
      "Economic history",
    ],
    waMessage:
      "Hello, I just read 'Inflation: The Quiet Force' and I have a question.",
    sourcesNote: (
      <>
        <strong>Editorial note.</strong> This module is financial education,
        not financial advice. Examples use round numbers for clarity;
        historical episodes referenced are standard cases in economic
        history.
      </>
    ),
    related: [
      {
        slug: "time-in-the-market-compounding-basics",
        field: "financial",
        fieldLabel: "Financial Literacy",
        title: "Time in the Market: Compounding Basics",
        excerpt:
          "The mathematics of patience — how compound interest rewards early starters.",
        author: "Editorial Team",
        date: "12 Dec 2026",
        readTime: "8 min read",
        image: {
          src: "/images/hero-time-market.jpg",
          alt: "A young green seedling sprouting from dark soil",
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
          "The eighth-wonder cliché, the arithmetic behind it, and why the same force is behind your savings and your debts.",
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
        href: "/knowledge-centre/debt-a-tool-not-a-sin",
        label: "Debt: A Tool, Not a Sin",
        description: "Module 04 — promises, priced in interest.",
      },
      next: {
        href: "/knowledge-centre/time-in-the-market-compounding-basics",
        label: "Time in the Market",
        description: "Module 06 — the force that works for you.",
      },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "time-in-the-market-compounding-basics",
    field: "financial",
    kicker: "Financial Literacy — Module 06",
    title: "Time in the Market: Compounding Basics",
    shortTitle: "Time in the Market",
    lede: "The oldest argument in investing is not about which assets to own — it is about when. The arithmetic’s answer, for two centuries, has been the same: the calendar matters more than the calendar-watching.",
    description:
      "The mathematics of patience — how compound interest rewards early starters, and why history’s great fortunes were built on decades, not days.",
    byline: {
      author: "the Editorial Team",
      date: "12 December 2026",
      readTime: "8 minute read",
    },
    publishedAt: "2026-12-12",
    heroImage: {
      src: "/images/hero-time-market.jpg",
      alt: "A young green seedling sprouting from dark soil",
      width: 1200,
      height: 800,
    },
    heroCaption: (
      <>
        Growth in its early stage looks like nothing much. That is exactly
        the period the arithmetic rewards most.
      </>
    ),
    sections: [
      { id: "tm-1", num: "01", title: "Two centuries of one lesson" },
      { id: "tm-2", num: "02", title: "Why early money is heavy money" },
      { id: "tm-3", num: "03", title: "The cost of waiting" },
      { id: "tm-4", num: "04", title: "What patience is not" },
    ],
    body: [
      {
        kind: "p",
        lead: true,
        children:
          "Every old fortune this site’s archive studies — the banking dynasties, the great estates, even the wine collections — was built on the same quiet mechanism: returns left alone to generate their own returns, for decades. The financial markets’ version of that mechanism has a slogan among professionals: time in the market beats timing the market. This module unpacks what that sentence actually means, and why the arithmetic behind it is indifferent to how anyone feels about it.",
      },
      {
        kind: "h2",
        id: "tm-1",
        children: "Two centuries of one lesson",
      },
      {
        kind: "p",
        children:
          "Broad markets have rewarded patient ownership across every era of modern finance — with real losses along the way, sometimes severe ones, and no promise that the future must resemble the past. The lesson of the record is not that markets only rise; it is that the compensation for riding through the falls has historically gone to those who stayed long enough to collect it. Traders who move in and out pay for every exit and re-entry, and the great majority of their total long-run return has tended to come from a small number of days nobody can reliably predict in advance. Miss a handful of the best days by sitting out, and the decades quietly lose their magic.",
      },
      {
        kind: "figure",
        image: {
          src: "/images/fig-hourglass.jpg",
          alt: "An hourglass with dark sand on a sunlit wooden table",
          width: 1200,
          height: 800,
        },
        caption: (
          <>
            The instrument of this field is not the screen; it is the
            calendar. Sand that stays in the top half never compounds.
          </>
        ),
      },
      {
        kind: "h2",
        id: "tm-2",
        children: "Why early money is heavy money",
      },
      {
        kind: "p",
        children: (
          <>
            Compounding has a shape everyone should see once: it is a curve
            that bends upward. In the early years the growth looks
            disappointingly flat — the returns on a small base are small.
            In the later years the curve turns steep, because the base
            itself has grown. Run the round numbers: a monthly hundred set
            aside at an illustrative 7 per cent annual return becomes
            roughly <strong>52,000 in twenty years, 122,000 in thirty, and
            260,000 in forty</strong> — from contributions totalling 24,000,
            36,000 and 48,000 respectively. The first decade builds a base;
            the last decade builds a legacy. Nothing about the last decade
            is clever. It is just the earliest money, still working.
          </>
        ),
      },
      {
        kind: "quote",
        children:
          "The best decade to begin was ten years ago. The arithmetic has never once said otherwise.",
        cite: "— From the article",
      },
      {
        kind: "h2",
        id: "tm-3",
        children: "The cost of waiting",
      },
      {
        kind: "p",
        children:
          "Flip the curve around and it becomes a warning. Waiting five years to start does not cost you five years of results — it removes the final five years of the curve, which are the steepest ones. Starting earlier with smaller amounts has historically beaten starting later with larger ones, because no later contribution can buy back the years it missed at the top of the curve. This is why the field’s most practical advice is boring: begin with whatever amount is real for you, automate it, and let the calendar do the compounding you cannot.",
      },
      {
        kind: "h2",
        id: "tm-4",
        children: "What patience is not",
      },
      {
        kind: "ul",
        items: [
          <>
            <strong>Patience is not passivity.</strong> Owning broad,
            low-cost exposure to the economy is a decision, reviewed
            regularly — not an excuse to never look.
          </>,
          <>
            <strong>Patience is not a guarantee.</strong> Markets fall,
            sometimes for years. Time in the market reduces the odds of
            ending behind; it does not remove them.
          </>,
          <>
            <strong>Patience is not universal.</strong> Money needed within a
            few years belongs in stability, not volatility — compounding
            requires the years, so give it only the money that has them.
          </>,
          <>
            <strong>Patience is not glamorous.</strong> The strategy looks
            dull precisely because it works often enough to be boring —
            which, in finance, is a compliment.
          </>,
        ],
      },
      {
        kind: "p",
        children:
          "The historical archive this community studies tells the same story in marble: fortunes built across generations by families who understood that the edge was not cleverness but duration. The mathematics has not changed. It is simply waiting, as it always has, for whoever gives it time.",
      },
    ],
    tags: [
      "Compounding",
      "Long-term investing",
      "Patience",
    ],
    waMessage:
      "Hello, I just read 'Time in the Market' and I have a question.",
    sourcesNote: (
      <>
        <strong>Editorial note.</strong> This module is financial education,
        not financial advice. The 7 per cent figure is an illustrative
        long-run growth assumption, not a forecast; actual returns vary and
        can be negative. Verify all arithmetic against your own numbers.
      </>
    ),
    related: [
      {
        slug: "what-is-compound-interest-really",
        field: "financial",
        fieldLabel: "Financial Literacy",
        title: "What Is Compound Interest, Really?",
        excerpt:
          "The eighth-wonder cliché, the arithmetic behind it, and why the same force is behind your savings and your debts.",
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
      {
        slug: "inflation-the-quiet-force",
        field: "financial",
        fieldLabel: "Financial Literacy",
        title: "Inflation: The Quiet Force",
        excerpt:
          "What purchasing power really means, why cash under the mattress loses yearly, and what history teaches.",
        author: "Editorial Team",
        date: "17 Dec 2026",
        readTime: "6 min read",
        image: {
          src: "/images/hero-inflation.jpg",
          alt: "A wicker basket of fresh groceries on a wooden table",
          width: 1200,
          height: 800,
        },
      },
    ],
    continue: {
      prev: {
        href: "/knowledge-centre/inflation-the-quiet-force",
        label: "Inflation: The Quiet Force",
        description: "Module 05 — the quiet tax on idle money.",
      },
      next: {
        href: "/entrepreneurship",
        label: "Entrepreneurship",
        description: "From managing money to building with it — the next field.",
      },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "the-50-30-20-method-a-first-budget-that-sticks",
    field: "financial",
    kicker: "Financial Literacy — Budgeting",
    title: "The 50/30/20 Method: A First Budget That Sticks",
    shortTitle: "The 50/30/20 Method",
    lede: "Most budgets fail because they demand perfect decisions forever. The 50/30/20 rule asks for something smaller: three categories, two numbers, and permission to be ordinary. That is why it survives.",
    description:
      "A one-evening budgeting framework that survives contact with real life — with a worked example.",
    byline: {
      author: "the Editorial Team",
      date: "2 December 2026",
      readTime: "6 minute read",
    },
    publishedAt: "2026-12-02",
    heroImage: {
      src: "/images/unsplash-1579621970563-ebec7560ff3e.jpg",
      alt: "A jar of coins representing savings",
      width: 1200,
      height: 800,
    },
    heroCaption: (
      <>
        Three buckets, one evening, zero spreadsheets — a budget small
        enough to actually keep.
      </>
    ),
    sections: [
      { id: "ft-1", num: "01", title: "Why simple beats precise" },
      { id: "ft-2", num: "02", title: "The three buckets" },
      { id: "ft-3", num: "03", title: "A worked example" },
      { id: "ft-4", num: "04", title: "When life does not fit" },
    ],
    body: [
      {
        kind: "p",
        lead: true,
        children:
          "A budget with forty categories is a filing system for your money; a budget with three is a decision system for your life. The 50/30/20 method — popularised by the American commentator Elizabeth Warren in her book All Your Worth — belongs to the second family. It divides take-home income into needs, wants and savings with fixed percentages, and its entire genius is that it is small enough to survive the months when you stop being enthusiastic.",
      },
      {
        kind: "h2",
        id: "ft-1",
        children: "Why simple beats precise",
      },
      {
        kind: "p",
        children:
          "The failure pattern of detailed budgets is predictable: enthusiasm builds the spreadsheet, life violates a category by day nine, and the whole system is abandoned by month’s end because it feels broken. A rule of thumb works differently — it is designed to be approximately right, roughly every month, without maintenance. Precision is not the goal; direction is.",
      },
      {
        kind: "h2",
        id: "ft-2",
        children: "The three buckets",
      },
      {
        kind: "ul",
        items: [
          <>
            <strong>50 per cent — needs.</strong> Rent or mortgage, utilities,
            groceries, insurance, transport to work, minimum debt payments:
            the costs that exist whether or not you are having fun. The test
            for a need is brutal but fair — if you skipped it, would life
            structurally break?
          </>,
          <>
            <strong>30 per cent — wants.</strong> Restaurants, hobbies,
            subscriptions, travel, gifts: everything that makes income worth
            having. The method’s quiet wisdom is giving wants a legitimate,
            named share — a budget with no room for joy is a diet with no
            room for food.
          </>,
          <>
            <strong>20 per cent — savings and extra debt repayment.</strong>
            The future’s share: the emergency buffer, then longer-term
            saving, and any payments above the minimums that retire debts
            early.
          </>,
        ],
      },
      {
        kind: "p",
        children: (
          <>
            Read the percentages as targets to walk toward, not commandments
            you have already broken. The honest version of almost everyone’s
            first month is 62/28/10 — and the method is fine with that,
            because the <strong>direction of travel</strong> is the
            destination: needs shrinking, the future’s share growing.
          </>
        ),
      },
      {
        kind: "h2",
        id: "ft-3",
        children: "A worked example",
      },
      {
        kind: "p",
        children: (
          <>
            Take a take-home income of 2,400 a month — round, illustrative
            numbers, any currency. The targets: <strong>1,200</strong> to
            needs, <strong>720</strong> to wants, <strong>480</strong> to
            savings and extra repayment. Now the instructive part — the
            reality check. Suppose the real month looks like rent 900,
            utilities and phone 160, groceries 260, transport 140: needs
            already total 1,460, some 260 over the target. The method turns
            that discovery into a to-do list, not a verdict: renegotiate the
            phone, trim the grocery run, or accept a housing-heavy season
            while the income side catches up — and in the meantime protect
            the 480, because the savings line is the one that cannot be
            quietly abandoned.
          </>
        ),
      },
      {
        kind: "quote",
        children:
          "A budget you can keep in your head is worth more than a spreadsheet you open twice.",
        cite: "— From the article",
      },
      {
        kind: "h2",
        id: "ft-4",
        children: "When life does not fit",
      },
      {
        kind: "p",
        children:
          "The rule is a starting point, and life will test it. Low-income households often run needs far above 50 per cent through no fault of their own — the method still helps, as a map of which lever is stuck, not a judgement for being stuck. High-debt households may want the future’s share above 20 while the expensive balances are retired. Windfalls, irregular incomes and windfall expenses all bend the percentages; none of them break the habit. Review quarterly, adjust one number at a time, and let the rule stay simple enough that you keep using it — which, in budgeting as in most things, is the entire game.",
      },
    ],
    tags: [
      "Budgeting",
      "50/30/20",
      "Frameworks",
    ],
    waMessage:
      "Hello, I just read 'The 50/30/20 Method' and I have a question.",
    sourcesNote: (
      <>
        <strong>Editorial note.</strong> This module is financial education,
        not financial advice. The method is popularised from Elizabeth
        Warren’s <em>All Your Worth</em>; examples use illustrative round
        numbers.
      </>
    ),
    related: [
      {
        slug: "where-money-goes-a-first-budget",
        field: "financial",
        fieldLabel: "Financial Literacy",
        title: "Where Money Goes: A First Budget",
        excerpt:
          "Build a simple picture of what you earn, what you spend, and where the two disagree.",
        author: "Editorial Team",
        date: "7 Dec 2026",
        readTime: "6 min read",
        image: {
          src: "/images/unsplash-1516534775068-ba3e7458af70.jpg",
          alt: "A person working through a budget at a laptop with a pencil",
          width: 1200,
          height: 800,
        },
      },
      {
        slug: "paying-yourself-first-saving-habits",
        field: "financial",
        fieldLabel: "Financial Literacy",
        title: "Paying Yourself First: Saving Habits",
        excerpt:
          "Why the order of your payday matters more than its size, and how to build an emergency buffer.",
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
        href: "/financial-literacy",
        label: "Financial Literacy",
        description: "The field page — the full six-module path.",
      },
      next: {
        href: "/knowledge-centre/what-is-compound-interest-really",
        label: "What Is Compound Interest, Really?",
        description: "The force behind the 20 per cent bucket.",
      },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "what-is-compound-interest-really",
    field: "financial",
    kicker: "Financial Literacy — Core Concepts",
    title: "What Is Compound Interest, Really?",
    shortTitle: "What Is Compound Interest?",
    lede: "Einstein is said to have called it the eighth wonder of the world — he almost certainly did not, and the misquote is the least interesting thing about it. Here is the real mechanism, the arithmetic, and the two directions it works.",
    description:
      "Einstein is said to have called it the eighth wonder — the real story of patience, and the arithmetic to prove it.",
    byline: {
      author: "the Editorial Team",
      date: "24 November 2026",
      readTime: "8 minute read",
    },
    publishedAt: "2026-11-24",
    heroImage: {
      src: "/images/unsplash-1460925895917-afdab827c52f.jpg",
      alt: "A laptop showing financial charts",
      width: 1200,
      height: 855,
    },
    heroCaption: (
      <>
        The chart is the shadow of the idea. Compounding is what happens
        when growth starts growing.
      </>
    ),
    sections: [
      { id: "ci-1", num: "01", title: "The misquote, and why it sticks" },
      { id: "ci-2", num: "02", title: "Simple, then compound" },
      { id: "ci-3", num: "03", title: "The rule of 72" },
      { id: "ci-4", num: "04", title: "The same force, aimed at you" },
    ],
    body: [
      {
        kind: "p",
        lead: true,
        children:
          "First, the honesty this community owes its readers: there is no reliable evidence Albert Einstein ever called compound interest the eighth wonder of the world. The quote appears nowhere in his documented works and speeches, and the claim circulates precisely because the idea it decorates is genuinely astonishing. You do not need the borrowed celebrity. The arithmetic is the celebrity.",
      },
      {
        kind: "h2",
        id: "ci-1",
        children: "The misquote, and why it sticks",
      },
      {
        kind: "p",
        children:
          "Famous-saying attribution is its own small study in how legends form: a memorable idea acquires a famous name, the name acquires the idea, and the truth becomes unfindable. Treat the eighth-wonder line the way this site treats every Rothschild legend — as a marker that the underlying story is worth checking. In this case, the check rewards you: what remains when the misquote is removed is a mechanism worth more attention than the quote ever added.",
      },
      {
        kind: "h2",
        id: "ci-2",
        children: "Simple, then compound",
      },
      {
        kind: "p",
        children: (
          <>
            <strong>Simple interest</strong> pays you a flat rate on your
            original amount, forever. One thousand at 8 per cent simple
            interest earns 80 a year — 80, 80, 80 — for 800 over a decade.
            <strong>Compound interest</strong> pays you the rate on
            everything you have: the original plus every payment already
            earned. The first year also earns 80. The second year earns 8
            per cent of 1,080, which is about 86. The tenth year earns
            roughly 160, and the decade in total ends near{" "}
            <strong>2,160</strong> — almost three times the simple-interest
            result from the same rate and the same start.
          </>
        ),
      },
      {
        kind: "figure",
        image: {
          src: "/images/fig-snowball.jpg",
          alt: "A field of natural snow rollers formed by the wind",
          width: 1200,
          height: 675,
        },
        caption: (
          <>
            Nature’s version of the mechanism: snow rollers, formed when
            wind rolls a small core that gathers snow as it travels. The
            further it rolls, the more it gathers — and the more it
            gathers, the further it rolls.
          </>
        ),
      },
      {
        kind: "p",
        children:
          "The mechanism deserves its fame for one structural reason: it is the only financial force that starts slow and ends unstoppable. Nothing much happens in the early years — the curve looks flat and the effort feels wasted. Then the base grows, the growth grows, and the final years of the curve dwarf everything before them. This shape is why compounding rewards the one input no cleverness can replace: time.",
      },
      {
        kind: "h2",
        id: "ci-3",
        children: "The rule of 72",
      },
      {
        kind: "p",
        children: (
          <>
            The mechanism’s most useful pocket tool is the rule of 72:
            <strong>divide 72 by your annual rate, and you get the number of
            years your money takes to double.</strong> At 6 per cent,
            doubling takes about twelve years; at 9, about eight; at 3,
            about twenty-four. The rule runs both ways, and the second
            direction is the one to sit with: at 3 per cent inflation, the
            purchasing power of idle cash is <em>halved</em> in about
            twenty-four years. One rule, two forces — and the difference
            between your rate and inflation’s rate decides which one wins
            your decade.
          </>
        ),
      },
      {
        kind: "figure",
        image: {
          src: "/images/fig-coins.jpg",
          alt: "Gold coins and nuggets on stone",
          width: 1200,
          height: 675,
        },
        caption: (
          <>
            The base is boring; the curve is not. Compounding is what the
            base does while you are doing something else.
          </>
        ),
      },
      {
        kind: "h2",
        id: "ci-4",
        children: "The same force, aimed at you",
      },
      {
        kind: "p",
        children:
          "The final lesson is the one celebrations of compound interest skip: the mechanism has no loyalty. On savings it works for you; on debts it works against you with the same patience and the same curve. A card balance at 24 per cent doubles roughly every three years if untouched — the rule of 72 again, this time as a warning. Compounding is a direction, not a virtue. This field’s whole practice — budgets that create surpluses, buffers that keep emergencies off cards, patience that gives the curve time — is a set of choices about which side of the mechanism you stand on. Choose, because standing still is also a choice.",
      },
    ],
    tags: [
      "Compound interest",
      "Rule of 72",
      "Core concepts",
    ],
    waMessage:
      "Hello, I just read 'What Is Compound Interest, Really?' and I have a question.",
    sourcesNote: (
      <>
        <strong>Editorial note.</strong> This module is financial education,
        not financial advice. All figures are illustrative and rounded;
        verify the arithmetic with your own amounts — the rule of 72 is an
        approximation, exact at rates near 8 per cent.
      </>
    ),
    related: [
      {
        slug: "time-in-the-market-compounding-basics",
        field: "financial",
        fieldLabel: "Financial Literacy",
        title: "Time in the Market: Compounding Basics",
        excerpt:
          "The mathematics of patience — how compound interest rewards early starters.",
        author: "Editorial Team",
        date: "12 Dec 2026",
        readTime: "8 min read",
        image: {
          src: "/images/hero-time-market.jpg",
          alt: "A young green seedling sprouting from dark soil",
          width: 1200,
          height: 800,
        },
      },
      {
        slug: "debt-a-tool-not-a-sin",
        field: "financial",
        fieldLabel: "Financial Literacy",
        title: "Debt: A Tool, Not a Sin",
        excerpt:
          "Interest rates, good leverage and expensive traps — how to tell a loan that builds from a loan that buries.",
        author: "Editorial Team",
        date: "26 Nov 2026",
        readTime: "7 min read",
        image: {
          src: "/images/hero-debt.jpg",
          alt: "Signing a loan agreement with a pen",
          width: 1200,
          height: 800,
        },
      },
    ],
    continue: {
      prev: {
        href: "/knowledge-centre/the-50-30-20-method-a-first-budget-that-sticks",
        label: "The 50/30/20 Method",
        description: "The three-bucket budget, with a worked example.",
      },
      next: {
        href: "/entrepreneurship",
        label: "Entrepreneurship",
        description: "From the arithmetic of money to the building of businesses.",
      },
    },
  },
];
