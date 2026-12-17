/* ==========================================================================
   ARTICLE BODIES — Financial Literacy, part A
   content/article-bodies/financial-a.tsx

   1. Where Money Goes: A First Budget
   2. Paying Yourself First: Saving Habits
   3. Assets and Liabilities, Explained Without Jargon
   4. Debt: A Tool, Not a Sin
   ========================================================================== */
import type { Article } from "../article-types";

export const financialBodiesA: Article[] = [
  {
    slug: "where-money-goes-a-first-budget",
    field: "financial",
    kicker: "Financial Literacy — Module 01",
    title: "Where Money Goes: A First Budget",
    shortTitle: "Where Money Goes: A First Budget",
    lede: "Most people do not have an income problem first; they have a visibility problem. Before optimising anything, you need one honest page that shows what arrives, what leaves, and where the two disagree.",
    description:
      "Build a simple picture of what you earn, what you spend, and where the two disagree — the foundation every other financial skill sits on.",
    byline: {
      author: "the Editorial Team",
      date: "7 December 2026",
      readTime: "6 minute read",
    },
    publishedAt: "2026-12-07",
    heroImage: {
      src: "/images/unsplash-1516534775068-ba3e7458af70.jpg",
      alt: "A person working through a budget at a laptop with a pencil",
      width: 1200,
      height: 800,
    },
    heroCaption: (
      <>
        The first budget is not paperwork — it is a map of what you actually
        do, drawn from what you actually spend.
      </>
    ),
    sections: [
      { id: "fb-1", num: "01", title: "The visibility problem" },
      { id: "fb-2", num: "02", title: "Three numbers, one page" },
      { id: "fb-3", num: "03", title: "Where the two disagree" },
      { id: "fb-4", num: "04", title: "Keep it alive" },
    ],
    body: [
      {
        kind: "p",
        lead: true,
        children:
          "Ask someone what they earn and most can answer to the dollar. Ask what they spend and the answers go vague within a week. This gap — between knowing your income and knowing your outgoings — is the first financial problem almost everyone has, and it is not a discipline problem. It is a visibility problem. You cannot direct what you have never measured.",
      },
      {
        kind: "h2",
        id: "fb-1",
        children: "The visibility problem",
      },
      {
        kind: "p",
        children:
          "A budget has a reputation as a diet: a painful restriction you start in January and abandon by February. That reputation comes from budgets built on intentions — what you believe you spend — instead of records. A first budget built properly is the opposite of a moral document. It is a measurement. For one month, you write down what leaves and where it goes, without changing anything. The point is a baseline: the truth of your current behaviour, not the fiction of your planned one.",
      },
      {
        kind: "h2",
        id: "fb-2",
        children: "Three numbers, one page",
      },
      {
        kind: "p",
        children:
          "Once you have a month of records, the budget itself takes ten minutes and one page. It has three numbers and one rule. The numbers:",
      },
      {
        kind: "ul",
        items: [
          <>
            <strong>Inflow</strong> — what actually lands in your account each
            month, after tax and deductions. Not your salary on paper; the
            number the bank sees.
          </>,
          <>
            <strong>Fixed outflow</strong> — the obligations that arrive
            whether you think about them or not: rent or mortgage, utilities,
            insurance, transport to work, minimum debt payments, phone.
          </>,
          <>
            <strong>Variable outflow</strong> — everything that involves a
            daily decision: food, household, clothing, entertainment, gifts.
            This is where the records matter, because this is where memory
            lies.
          </>,
        ],
      },
      {
        kind: "figure",
        image: {
          src: "/images/hero-budget.jpg",
          alt: "A bill payment tracker notebook laid open with a pen",
          width: 1200,
          height: 1200,
        },
        caption: (
          <>
            One page, kept where you actually sit. The medium does not
            matter — the fact of writing it down once and seeing it weekly
            does.
          </>
        ),
      },
      {
        kind: "h2",
        id: "fb-3",
        children: "Where the two disagree",
      },
      {
        kind: "p",
        children:
          "Subtract the two outflows from the inflow. Three things can happen. If the number is positive: you have a surplus, and the rest of financial literacy is deciding, in advance, what it is for. If the number is roughly zero: you are running flat, and the budget’s job is to build a deliberate buffer, not to find a culprit. If the number is negative: you are funding the difference with credit or savings, and the budget has found the leak while it is still small. In all three cases, the emotional move is the same — the page is not an accusation. It is a starting coordinate.",
      },
      {
        kind: "quote",
        children:
          "A budget does not tell you what you are allowed to do. It tells you what your choices are actually costing — so that, for the first time, they are choices.",
        cite: "— From the article",
      },
      {
        kind: "h2",
        id: "fb-4",
        children: "Keep it alive",
      },
      {
        kind: "p",
        children:
          "The failure mode of first budgets is not arithmetic; it is abandonment. Keep the system alive by making it smaller than your discipline: one page, updated weekly in five minutes, one monthly review of fifteen. Do not rebuild the categories every month — change one number at a time, and only when reality insists. Within three months you will notice something unexpected: the budget stops feeling like a fence and starts feeling like a dashboard. That is the whole goal of this module — because the next one, paying yourself first, only works once you can see the road.",
      },
    ],
    tags: [
      "Budgeting",
      "First steps",
      "Financial literacy",
    ],
    waMessage:
      "Hello, I just read 'Where Money Goes: A First Budget' and I have a question.",
    sourcesNote: (
      <>
        <strong>Editorial note.</strong> This module is financial education,
        not financial advice — we teach frameworks and arithmetic, not
        product recommendations. Figures in the examples are illustrative.
      </>
    ),
    related: [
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
        slug: "paying-yourself-first-saving-habits",
        field: "financial",
        fieldLabel: "Financial Literacy",
        title: "Paying Yourself First: Saving Habits",
        excerpt:
          "Why the order of your payday matters more than its size, and how to build an emergency buffer without misery.",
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
        description: "The field page — all six modules in order.",
      },
      next: {
        href: "/knowledge-centre/paying-yourself-first-saving-habits",
        label: "Paying Yourself First",
        description:
          "Why the order of your payday matters more than its size.",
      },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "paying-yourself-first-saving-habits",
    field: "financial",
    kicker: "Financial Literacy — Module 02",
    title: "Paying Yourself First: Saving Habits",
    shortTitle: "Paying Yourself First",
    lede: "Every payday, a race happens: your future self against everyone who wants a piece of your income. Most people run that race last. Paying yourself first is the single change of order that fixes a decade of saving.",
    description:
      "Why the order of your payday matters more than its size, and how to build an emergency buffer without misery.",
    byline: {
      author: "the Editorial Team",
      date: "3 December 2026",
      readTime: "6 minute read",
    },
    publishedAt: "2026-12-03",
    heroImage: {
      src: "/images/hero-saving.jpg",
      alt: "A hand dropping a coin into a jar where a small plant is sprouting",
      width: 1280,
      height: 720,
    },
    heroCaption: (
      <>
        Savings grow the way the jar does — one unremarkable deposit at a
        time, until the growth is the remarkable part.
      </>
    ),
    sections: [
      { id: "py-1", num: "01", title: "The race on payday" },
      { id: "py-2", num: "02", title: "Reverse the order" },
      { id: "py-3", num: "03", title: "The buffer, sized honestly" },
      { id: "py-4", num: "04", title: "Habits that survive bad months" },
    ],
    body: [
      {
        kind: "p",
        lead: true,
        children:
          "Here is the default financial strategy of most of the working world: receive income, pay the visible bills, spend what feels normal, and save whatever happens to be left at the end of the month. It has one flaw that ruins it — whatever happens to be left is usually nothing, and the person following it feels vaguely guilty all year without ever doing anything differently.",
      },
      {
        kind: "h2",
        id: "py-1",
        children: "The race on payday",
      },
      {
        kind: "p",
        children:
          "Think of payday as a race. At the starting line is your income; at the finish, your future self, waiting for a share. In the default strategy, your future self runs last — after the landlord, the utilities, the subscriptions, the takeaway, the impulse purchases. Every runner ahead has priority, and most of them are faster. The mathematics of running last are brutal: by the time your future self arrives, the stadium is usually empty.",
      },
      {
        kind: "h2",
        id: "py-2",
        children: "Reverse the order",
      },
      {
        kind: "p",
        children: (
          <>
            Paying yourself first is not a savings technique; it is a{" "}
            <strong>reordering</strong>. On the day income arrives — the same
            day, before any spending decision — a fixed amount moves to a
            separate account you do not touch for daily life. Ten per cent is
            the traditional starting suggestion, but the percentage matters
            far less than the sequence. Even five per cent, moved first and
            automatically, beats twenty per cent that is always planned for
            “whatever’s left.”
          </>
        ),
      },
      {
        kind: "p",
        children:
          "The mechanism does the psychology for you: money you never see is money you never miss. A standing transfer on payday removes the daily decision entirely, which is the point — habits built on willpower fail precisely in the months when willpower is spent elsewhere. Automation converts your best intention into your default behaviour.",
      },
      {
        kind: "quote",
        children:
          "Save first, and you spend what remains. Save last, and you spend what you meant to save. The order is the strategy.",
        cite: "— From the article",
      },
      {
        kind: "h2",
        id: "py-3",
        children: "The buffer, sized honestly",
      },
      {
        kind: "p",
        children:
          "The first destination of saved money is not investment; it is a buffer — cash, accessible, boring, held for emergencies. The common sizing advice is one to three months of essential spending for a stable situation, and more where income is irregular or family obligations are heavy. A buffer is not wealth; it is what keeps one bad month from becoming a debt spiral. When the car fails or the hours are cut, the buffer pays the bill that the credit card would otherwise absorb at twenty-plus per cent interest — and that avoidance is its real return.",
      },
      {
        kind: "h2",
        id: "py-4",
        children: "Habits that survive bad months",
      },
      {
        kind: "ul",
        items: [
          <>
            <strong>Same day, every time.</strong> The transfer happens on
            payday itself, not “around” it. Irregular saving is forgotten
            saving.
          </>,
          <>
            <strong>Separate account, out of sight.</strong> A savings
            account at a different institution is harder to raid casually
            than one tap away.
          </>,
          <>
            <strong>Scale down, never off.</strong> In a bad month, halve the
            transfer instead of skipping it. A habit that survives hard
            months is worth ten that only work in easy ones.
          </>,
          <>
            <strong>Raise with income.</strong> When income rises, raise the
            transfer the same day — before lifestyle absorbs the raise and
            calls it a need.
          </>,
        ],
      },
      {
        kind: "p",
        children:
          "One warning completes the module: a buffer and a habit are foundations, not destinations. Money that sits forever in a savings account quietly loses purchasing power to inflation — the subject of Module 05. Paying yourself first puts you in control; what you control it <em>for</em> is the next question.",
      },
    ],
    tags: [
      "Saving",
      "Emergency fund",
      "Habits",
    ],
    waMessage:
      "Hello, I just read 'Paying Yourself First' and I have a question.",
    sourcesNote: (
      <>
        <strong>Editorial note.</strong> This module is financial education,
        not financial advice. Buffer sizing is general guidance — adjust for
        your own obligations and income stability.
      </>
    ),
    related: [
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
    ],
    continue: {
      prev: {
        href: "/knowledge-centre/where-money-goes-a-first-budget",
        label: "Where Money Goes: A First Budget",
        description: "Module 01 — the visibility page every budget is built on.",
      },
      next: {
        href: "/knowledge-centre/assets-and-liabilities-explained-without-jargon",
        label: "Assets and Liabilities",
        description:
          "The two words at the heart of every balance sheet, in plain language.",
      },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "assets-and-liabilities-explained-without-jargon",
    field: "financial",
    kicker: "Financial Literacy — Module 03",
    title: "Assets and Liabilities, Explained Without Jargon",
    shortTitle: "Assets and Liabilities",
    lede: "Accountants use these two words to sort everything a person or business owns and owes. Learn the sorting — not the vocabulary — and financial statements stop being a foreign language.",
    description:
      "The two words at the heart of every balance sheet — and what they mean for everyday financial decisions.",
    byline: {
      author: "the Editorial Team",
      date: "11 December 2026",
      readTime: "7 minute read",
    },
    publishedAt: "2026-12-11",
    heroImage: {
      src: "/images/unsplash-1554224155-6726b3ff858f.jpg",
      alt: "Calculator and financial worksheets on a desk",
      width: 1200,
      height: 689,
    },
    heroCaption: (
      <>
        Every balance sheet in the world, from a household worksheet to a
        bank’s annual report, is one sentence: what you have, what you owe,
        and the difference.
      </>
    ),
    sections: [
      { id: "al-1", num: "01", title: "Two piles, one net" },
      { id: "al-2", num: "02", title: "What counts as an asset" },
      { id: "al-3", num: "03", title: "Liabilities: the honest column" },
      { id: "al-4", num: "04", title: "The habit that matters" },
    ],
    body: [
      {
        kind: "p",
        lead: true,
        children:
          "Strip a balance sheet of its formatting and you are left with two lists and one subtraction. List one: things that can put money in your pocket, now or later — assets. List two: claims that take money out of your pocket — liabilities. The difference between them is what you are actually worth on paper, and both lists are easier to corrupt than they look. The entire skill of reading statements is learning what belongs on each list — and what people smuggle onto the wrong one.",
      },
      {
        kind: "h2",
        id: "al-1",
        children: "Two piles, one net",
      },
      {
        kind: "p",
        children:
          "Start with the subtraction, because it disciplines everything else. Net worth equals assets minus liabilities. Ten thousand in the bank sounds like a position until you learn the same person owes fifteen on a car loan — at which point the real number is minus five. Nothing on a balance sheet is good or bad alone; only the direction and size of the net tells the truth.",
      },
      {
        kind: "h2",
        id: "al-2",
        children: "What counts as an asset",
      },
      {
        kind: "p",
        children:
          "The accountant’s definition is dry: anything you own that has economic value. The useful definition is stricter: an asset is something that either generates money or can be sold for money without ending your income. A rental flat that pays you rent is an asset. Savings are an asset. A business that pays you is an asset.",
      },
      {
        kind: "p",
        children: (
          <>
            Then come the grey cases, and this is where the sorting earns its
            keep. Your home <em>is</em> an asset — it can be sold — but it
            pays you nothing while you live in it, and it costs money to keep.
            A car is an asset that loses value monthly; its real job is
            transport, not wealth. A phone bought on credit is an asset with
            a liability welded to it. None of this means these purchases are
            wrong — homes and cars carry lives, not just money. The point is
            to stop calling every purchase an “investment” and see the flow
            direction honestly: <strong>assets feed you; possessions you
            feed</strong>.
          </>
        ),
      },
      {
        kind: "quote",
        children:
          "The question that sorts everything: does this thing send money toward your future, or does it send your future toward it?",
        cite: "— From the article",
      },
      {
        kind: "h2",
        id: "al-3",
        children: "Liabilities: the honest column",
      },
      {
        kind: "p",
        children:
          "A liability is money you owe — a balance, a loan, an unpaid bill. Liabilities are not moral failures; they are promises priced in interest, and the interest is the part to watch. A liability that funds something durable (a home you can afford, in some cases a business) can be rational; a liability that funds something consumed before the first payment is due is a promise made against your future self’s income for something already gone. Same mechanics, opposite direction.",
      },
      {
        kind: "h2",
        id: "al-4",
        children: "The habit that matters",
      },
      {
        kind: "p",
        children:
          "Turn the definitions into a single monthly habit. List what you own and what you owe, subtract, and write the number down. Do it again next month. The number’s job is not to impress you; it is to move in a direction you chose, and to tell you the truth while it moves. You will discover the same thing every accounting student does on their first trial balance: the mistakes are never in the arithmetic. They are in the classification.",
      },
      {
        kind: "ul",
        items: [
          <>
            <strong>Asset</strong> — owns you money: savings, investments, a
            business that pays, anything sellable.
          </>,
          <>
            <strong>Liability</strong> — you owe money: loans, card
            balances, unpaid obligations.
          </>,
          <>
            <strong>Net</strong> — the only line that never lies: what
            remains of you after all promises are kept.
          </>,
        ],
      },
      {
        kind: "p",
        children:
          "With the two columns learned, the next module takes up the most misunderstood liability of all — debt — and asks the question this article has quietly prepared: when is a promise worth making?",
      },
    ],
    tags: [
      "Balance sheet",
      "Assets",
      "Liabilities",
      "Fundamentals",
    ],
    waMessage:
      "Hello, I just read 'Assets and Liabilities, Explained Without Jargon' and I have a question.",
    sourcesNote: (
      <>
        <strong>Editorial note.</strong> This module is financial education,
        not financial advice. Examples are illustrative; classification
        rules vary by jurisdiction for tax purposes.
      </>
    ),
    related: [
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
    ],
    continue: {
      prev: {
        href: "/knowledge-centre/paying-yourself-first-saving-habits",
        label: "Paying Yourself First",
        description: "Module 02 — the order of payday, reversed.",
      },
      next: {
        href: "/knowledge-centre/debt-a-tool-not-a-sin",
        label: "Debt: A Tool, Not a Sin",
        description: "Module 04 — the promise, priced.",
      },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "debt-a-tool-not-a-sin",
    field: "financial",
    kicker: "Financial Literacy — Module 04",
    title: "Debt: A Tool, Not a Sin",
    shortTitle: "Debt: A Tool, Not a Sin",
    lede: "Debt is the most moralised topic in personal finance — preached as sin by some, sold as freedom by others. Both sermons skip the arithmetic. This is the tool’s manual: rates, terms, and how to tell a loan that builds from a loan that buries.",
    description:
      "Interest rates, good leverage and expensive traps — how to tell a loan that builds from a loan that buries.",
    byline: {
      author: "the Editorial Team",
      date: "26 November 2026",
      readTime: "7 minute read",
    },
    publishedAt: "2026-11-26",
    heroImage: {
      src: "/images/hero-debt.jpg",
      alt: "Hands signing a loan agreement with a pen, documents on a desk",
      width: 1200,
      height: 800,
    },
    heroCaption: (
      <>
        A loan is a promise with a price tag. The signature is easy; the
        arithmetic is the part worth slowing down for.
      </>
    ),
    sections: [
      { id: "dt-1", num: "01", title: "What a loan actually is" },
      { id: "dt-2", num: "02", title: "The one number: the rate" },
      { id: "dt-3", num: "03", title: "Leverage that builds" },
      { id: "dt-4", num: "04", title: "Traps that bury" },
    ],
    body: [
      {
        kind: "p",
        lead: true,
        children:
          "Set aside both sermons — debt as sin, debt as freedom — and one honest description remains: a loan is the purchase of present money at a future price. You are buying the use of someone else’s money today and paying for it out of tomorrow’s income. Nothing about that is automatically wise or reckless. Whether it is one or the other is decided by three variables: the price, the purpose, and the repayment. Learn to read those three and the morality play becomes irrelevant.",
      },
      {
        kind: "h2",
        id: "dt-1",
        children: "What a loan actually is",
      },
      {
        kind: "p",
        children: (
          <>
            Every loan has the same skeleton. A <strong>principal</strong> —
            the amount you borrow. An <strong>interest rate</strong> — the
            annual price of borrowing it. A <strong>term</strong> — how long
            you have to repay. And a <strong>schedule</strong> — the rules of
            repayment. The interest rate is the one variable that quietly
            dominates the others, because it determines what the money
            actually costs by the time the promise is kept. Borrow one
            thousand at 5 per cent for a year and the money costs roughly
            fifty; the same sum on a credit card at 24 per cent costs more
            than three hundred if only minimums are paid for years. The
            principal was identical. The price of it was not.
          </>
        ),
      },
      {
        kind: "h2",
        id: "dt-2",
        children: "The one number: the rate",
      },
      {
        kind: "p",
        children:
          "When you compare loans, compare the annual percentage rate — the APR — because it folds most fees into a single yearly price. A useful habit is to translate any rate into a sentence: “This is the annual rent I pay on this money.” Nobody would rent a flat for years without knowing the rent; the same standard should apply to rented money. And remember the asymmetry that makes rates decisive: a high rate on consumer debt compounds against you daily, while a low rate on a long-term loan can compound for you if the borrowed money earns more than it costs.",
      },
      {
        kind: "h2",
        id: "dt-3",
        children: "Leverage that builds",
      },
      {
        kind: "p",
        children:
          "Used deliberately, borrowed money is leverage — the same instrument this site’s historical archive documents in every generation of banking. The pattern of debt that builds is consistent across centuries: the borrowed sum funds something whose return exceeds the loan’s cost, on a schedule the borrower’s cash flow can genuinely carry. A mortgage within your means buys shelter at a known price. A business loan that funds equipment which pays for itself in extra revenue can be rational. A student loan that buys demonstrable skills is a bet on your own earning power. In each case the test is the same — the debt buys something that outlasts it, and you could survive a bad year while repaying it.",
      },
      {
        kind: "quote",
        children:
          "Good debt buys things that outlive the payments. Bad debt buys things that are gone before the first instalment.",
        cite: "— From the article",
      },
      {
        kind: "h2",
        id: "dt-4",
        children: "Traps that bury",
      },
      {
        kind: "ul",
        items: [
          <>
            <strong>Consumption on revolving credit.</strong> A dinner paid
            off over two years at card rates is a fifty-dollar meal that
            quietly costs a hundred. If it will be consumed this month, it
            should be paid for this month.
          </>,
          <>
            <strong>Minimum payments, maximum sentences.</strong> Minimums are
            designed to extend debt, not end it. Paying fixed amounts above
            the minimum is the single fastest way to shorten a card
            balance’s life.
          </>,
          <>
            <strong>Borrowing to preserve appearances.</strong> Debt taken to
            maintain a lifestyle your income does not support does not buy
            an asset — it rents an image, at interest.
          </>,
          <>
            <strong>Rolling one trap into another.</strong> Consolidation can
            be a genuine tool with a lower rate and a fixed term; it becomes
            a trap when it frees the card limits to be filled again.
          </>,
        ],
      },
      {
        kind: "p",
        children:
          "The module’s closing exercise is a question this community’s archive could have written: before any signature, name the thing the loan buys, the rate it charges, and the year it ends. If you can answer all three and still like the answers, you are using the tool. If you cannot, the tool is using you.",
      },
    ],
    tags: [
      "Debt",
      "Interest rates",
      "Leverage",
      "Financial literacy",
    ],
    waMessage:
      "Hello, I just read 'Debt: A Tool, Not a Sin' and I have a question.",
    sourcesNote: (
      <>
        <strong>Editorial note.</strong> This module is financial education,
        not financial advice. Interest examples are illustrative; actual
        rates and terms vary by lender and jurisdiction.
      </>
    ),
    related: [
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
        slug: "what-is-compound-interest-really",
        field: "financial",
        fieldLabel: "Financial Literacy",
        title: "What Is Compound Interest, Really?",
        excerpt:
          "The eighth-wonder cliché, the arithmetic behind it, and why the same force is behind both your savings and your debts.",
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
        href: "/knowledge-centre/assets-and-liabilities-explained-without-jargon",
        label: "Assets and Liabilities",
        description: "Module 03 — the two columns that tell the truth.",
      },
      next: {
        href: "/knowledge-centre/inflation-the-quiet-force",
        label: "Inflation: The Quiet Force",
        description: "Module 05 — the tax no one votes for.",
      },
    },
  },
];
