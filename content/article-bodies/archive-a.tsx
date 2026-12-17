/* ==========================================================================
   ARTICLE BODIES — Historical Archive, part A
   content/article-bodies/archive-a.tsx

   1. From the Judengasse to Five Capitals (featured, full article)
   2. Life in the Judengasse: Frankfurt's Jewish Lane
   3. Waterloo: The Legend vs The Record
   ========================================================================== */
import type { Article } from "../article-types";
import { relatedCards } from "../article-cards";

export const archiveBodiesA: Article[] = [
  {
    slug: "from-the-judengasse-to-five-capitals",
    field: "archive",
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
    sourcesNote: (
      <>
        <strong>Sources.</strong> This article draws on Niall Ferguson’s{" "}
        <em>The House of Rothschild</em>, the Rothschild Archive’s published
        records and standard reference works. Images via Wikimedia Commons.
      </>
    ),
    related: relatedCards,
    continue: {
      prev: {
        href: "/knowledge-centre",
        label: "Knowledge Centre",
        description:
          "Back to the library — every article, four fields of study.",
      },
      next: {
        href: "/knowledge-centre/life-in-the-judengasse",
        label: "Life in the Judengasse",
        description:
          "The street itself — crowds, curfews, taxes and the red shield house.",
      },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "life-in-the-judengasse",
    field: "archive",
    kicker: "Historical Archive — Origins",
    title: "Life in the Judengasse: Frankfurt’s Jewish Lane",
    shortTitle: "Life in the Judengasse",
    lede: "Before the banks and the titles there was one street: a walled lane where Jewish Frankfurt lived by decree, worked around curfews, and produced a dynasty from a red shield. What the street itself teaches.",
    description:
      "Crowded, curfew-bound and heavily taxed — the Judengasse of Frankfurt, where the Rothschild story began, and what it teaches about starting with nothing.",
    byline: {
      author: "the Editorial Team",
      date: "10 December 2026",
      readTime: "8 minute read",
    },
    publishedAt: "2026-12-10",
    heroImage: {
      src: "/images/judengasse-house.jpg",
      alt: "The narrow Judengasse in Frankfurt, from an early engraving",
      width: 500,
      height: 778,
    },
    heroCaption: (
      <>
        The Judengasse — a lane built for a few houses, home to thousands.{" "}
        <span className="credit">Image: Wikimedia Commons.</span>
      </>
    ),
    sections: [
      { id: "jf-1", num: "01", title: "A street by decree" },
      { id: "jf-2", num: "02", title: "The rules of the lane" },
      { id: "jf-3", num: "03", title: "Names from houses" },
      { id: "jf-4", num: "04", title: "Starting with nothing" },
    ],
    body: [
      {
        kind: "p",
        lead: true,
        children:
          "Visitors to sixteenth-century Frankfurt were shown the Judengasse the way later visitors were shown the stock exchange — as an institution the city took pride in, for reasons that tell you everything about the age. It was one of Europe’s first purpose-built Jewish quarters: a street created not by its residents but by decree, in 1462, on a narrow plot beside the city wall.",
      },
      {
        kind: "h2",
        id: "jf-1",
        children: "A street by decree",
      },
      {
        kind: "p",
        children: (
          <>
            For roughly 350 years, Frankfurt’s Jewish community was required
            to live in this single lane. By the eighteenth century a street
            laid out for a handful of houses held thousands of people, in
            buildings pushed to four and five storeys to fit the families the
            city’s rules allowed to stay. The number of Jewish households was
            fixed by official policy; entry to the lane was effectively
            inherited, because a place in it <em>was</em> property.
          </>
        ),
      },
      {
        kind: "p",
        children:
          "The lane’s gates were locked at night, on Sundays and on Christian holidays. Space was so scarce that houses stood on tiny plots with shared walls, and the street itself was so narrow that two people carrying loads could barely pass. Fire was a constant terror: a blaze in 1711 destroyed much of the lane, and it was far from the only one. After each disaster the community rebuilt — within the same walls, under the same rules.",
      },
      {
        kind: "figure",
        image: {
          src: "/images/fig-judengasse.jpg",
          alt: "The Judengasse of Frankfurt, a narrow lane of tall houses, in a nineteenth-century photograph",
          width: 1200,
          height: 1800,
        },
        caption: (
          <>
            The Judengasse late in its life — the tall, narrow houses of the
            lane photographed before its demolition. Gates closed the street
            at both ends. <span className="credit">Image: public archive.</span>
          </>
        ),
      },
      {
        kind: "h2",
        id: "jf-2",
        children: "The rules of the lane",
      },
      {
        kind: "p",
        children: (
          <>
            What did it cost to live there? Beyond the rent and the crowding,
            the community paid a schedule of special dues that Christian
            neighbours did not: a body tax (<em>Leibzoll</em>) on entering the
            city to trade, protection payments to the city, and fees for
            every official tolerance from marriage to the keeping of servants.
            Trades were restricted too. Barred from most guild crafts, the
            lane’s residents specialised in what remained: trading goods,
            lending money, changing coins — unglamorous services that cities
            needed and respectable guilds would not touch.
          </>
        ),
      },
      {
        kind: "quote",
        children:
          "Constraint shaped skill. Shown the door to the guilds, the lane walked through the only doors left open — and learned them better than anyone.",
        cite: "— From the article",
      },
      {
        kind: "h2",
        id: "jf-3",
        children: "Names from houses",
      },
      {
        kind: "p",
        children: (
          <>
            In the late eighteenth century, as the empire modernised its
            records, Frankfurt’s Jewish families took fixed surnames. Many
            had needed none, because everyone in the lane was known in
            person. House signs served as addresses: a red shield, a green
            shield, a golden anchor, a ship. The family behind the red shield
            — <em>zum rothen Schild</em> — became the Rothschilds. It is a
            small detail with a large point: the fortune that would one day
            fill the almanacs of Europe carried the name of a house sign, in
            a lane that has since all but vanished.
          </>
        ),
      },
      {
        kind: "p",
        children:
          "Mayer Amschel Rothschild was born into that house in 1744, a son of a modest coin dealer. The family’s plot was small, the future narrower still: by law, only a limited number of children could expect to marry and remain in the city. What lifted the family out was not an inheritance but an apprenticeship — a placement at a bank in Hanover, where the young man learned how money moved between courts. He brought that knowledge home, and the red shield became an address in a second, larger sense.",
      },
      {
        kind: "h2",
        id: "jf-4",
        children: "Starting with nothing",
      },
      {
        kind: "p",
        children:
          "It is tempting to treat the Judengasse as mere backdrop — the dark lane the dynasty escaped. That misses the street’s actual lesson. In the lane, the community had developed precisely the skills that modern finance would reward: pricing risk, keeping meticulous records, clearing payments across borders, trusting counterparties whose families they had known for generations. When the legal barriers of the nineteenth century fell, the families of the lane were already fluent in the only business the new century truly needed.",
      },
      {
        kind: "ul",
        items: [
          <>
            <strong>Constraints were real.</strong> The lane’s taxes and
            curfews were not character-building; they were unjust, and saying
            so is part of the record.
          </>,
          <>
            <strong>Skill is portable.</strong> Money-changing in a walled
            lane became foreign exchange in five capitals. The skill did not
            change; the address did.
          </>,
          <>
            <strong>Memory matters.</strong> The Judengasse was torn down in
            the 1880s, bombed out in the 1940s. Today a memorial and a few
            reconstructed foundations at Börneplatz mark where it stood —
            which is why this archive writes the lane back in.
          </>,
        ],
      },
      {
        kind: "p",
        children:
          "Read the family’s later history with the lane in view and the whole story changes shape: not rags-to-riches magic, but a community denied almost every asset except knowledge, honing that one asset until it outgrew the walls. The gates of the Judengasse could be locked. The learning could not be.",
      },
    ],
    tags: [
      "Judengasse",
      "Frankfurt",
      "Jewish history",
      "Origins",
    ],
    waMessage:
      "Hello, I just read 'Life in the Judengasse' and I have a question.",
    sourcesNote: (
      <>
        <strong>Sources.</strong> This article draws on Niall Ferguson’s{" "}
        <em>The House of Rothschild</em>, the Rothschild Archive’s published
        material on the Frankfurt community, and the city of Frankfurt’s
        documentation of the Börneplatz memorial. Images via Wikimedia
        Commons.
      </>
    ),
    related: [
      relatedCards[0],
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
    ],
    continue: {
      prev: {
        href: "/knowledge-centre/from-the-judengasse-to-five-capitals",
        label: "From the Judengasse to Five Capitals",
        description: "The five-house plan that turned one lane into a network.",
      },
      next: {
        href: "/knowledge-centre/waterloo-the-legend-vs-the-record",
        label: "Waterloo: The Legend vs The Record",
        description:
          "The most famous Rothschild myth — dissected against the documents.",
      },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "waterloo-the-legend-vs-the-record",
    field: "archive",
    kicker: "Historical Archive — War & Peace",
    title: "Waterloo: The Legend vs The Record",
    shortTitle: "Waterloo: Legend vs Record",
    lede: "The most famous Rothschild story is a forgery — yet the documented version is a better lesson in how information, capital and trust actually work together.",
    description:
      "Did Nathan Rothschild crash the market with secret news of Waterloo? The documented answer is stranger — and more instructive — than the myth.",
    byline: {
      author: "the Editorial Team",
      date: "13 December 2026",
      readTime: "7 minute read",
    },
    publishedAt: "2026-12-13",
    heroImage: {
      src: "/images/nathan-mayer-rothschild-500.jpg",
      alt: "Portrait of Nathan Mayer Rothschild, whose London house financed the British war effort",
      width: 500,
      height: 600,
    },
    heroCaption: (
      <>
        Nathan Mayer Rothschild (1777–1836). His actual wartime work — moving
        gold across a continent — was harder than the legend, and better
        documented. <span className="credit">Image: Wikimedia Commons.</span>
      </>
    ),
    sections: [
      { id: "wt-1", num: "01", title: "The legend, told properly" },
      { id: "wt-2", num: "02", title: "What the documents show" },
      { id: "wt-3", num: "03", title: "The real bet on peace" },
      { id: "wt-4", num: "04", title: "Why the fake version won" },
    ],
    body: [
      {
        kind: "p",
        lead: true,
        children:
          "Every financial district in the world has a version of this story. In June 1815, as Europe held its breath, Nathan Rothschild learns the result of Waterloo a full day before the government — from his own couriers. He says nothing, goes to the Stock Exchange, and quietly sells his British bonds as if the battle were lost. The market panics; the price collapses; he buys the nation’s debt back for pennies. When the real news arrives, he owns the market. It is a perfect story. That should have been the warning.",
      },
      {
        kind: "h2",
        id: "wt-1",
        children: "The legend, told properly",
      },
      {
        kind: "p",
        children: (
          <>
            The tale as commonly told has Nathan tricking his own countrymen
            with staged despair — an operator whose fortune came from knowing
            the price of a victory before anyone else. The story circulates
            under different names, but its modern shape descends largely from
            a French pamphlet published in 1846 by a writer using the
            pseudonym “Satan”, <em>Histoire édifiante et curieuse de Rothschild
            Ier, roi des Juifs</em>. It was a satire with a purpose, and an
            openly antisemitic one: the fantasy of a hidden hand suits the
            storyteller who needs a villain. From that seed, retellings have
            bloomed for nearly two centuries — in penny pamphlets, novels and
            viral posts. The details change; the shape never does.
          </>
        ),
      },
      {
        kind: "h2",
        id: "wt-2",
        children: "What the documents show",
      },
      {
        kind: "p",
        children:
          "The documented record of 1813–1815 is less cinematic and considerably more impressive. Britain’s war against Napoleon ran on subsidy — gold, moved across Europe to Wellington’s armies in Spain and to Britain’s allies on the continent. Nathan, from London, organised that movement: buying and shipping bullion, arranging escorts, clearing payments through the family’s correspondents, at a scale and with a reliability the Crown could not match with its own machinery. The family’s couriers did carry fast news — that part of the legend is true — and when the first word of Waterloo reached London ahead of the official dispatches, Nathan passed what he knew to the government rather than staging a performance at the Exchange.",
      },
      {
        kind: "figure",
        image: {
          src: "/images/fig-waterloo.jpg",
          alt: "Cavalry in the thick of the Battle of Waterloo, oil painting",
          width: 1200,
          height: 844,
        },
        caption: (
          <>
            The field of Waterloo as the painters saw it — a day decided by
            armies, and a legend decided later, by pamphleteers.{" "}
            <span className="credit">Image: Wikimedia Commons.</span>
          </>
        ),
      },
      {
        kind: "h2",
        id: "wt-3",
        children: "The real bet on peace",
      },
      {
        kind: "p",
        children: (
          <>
            What the record does show is a second, quieter story — a genuine
            and successful speculation. In the summer of 1815, with Europe
            exhausted and prices distorted, Nathan began buying British
            government bonds on a large scale, not in secret but in full
            public view, on a considered judgement that a durable peace would
            lift the bond market for years. He held the position with famous
            stubbornness through a shaky market, and by late 1817 — two years
            on — the family sold near the top of the post-war rally.
            Biographers of the house, working from the firm’s records, have
            put the gain in the region of 40 per cent. It was the most
            Rothschild of trades: not a trick, but a <strong>thesis</strong> —
            about peace, patience, and the arithmetic of compounding — held
            longer than anyone else could stand.
          </>
        ),
      },
      {
        kind: "quote",
        children:
          "The legend gives him a day’s advantage and a nation’s debt. The record gives him a two-year position and about 40 per cent. The truth was slower — and repeatable.",
        cite: "— From the article",
      },
      {
        kind: "h2",
        id: "wt-4",
        children: "Why the fake version won",
      },
      {
        kind: "ul",
        items: [
          <>
            <strong>It flatters the teller.</strong> A conspiracy explains
            outcomes without requiring effort; a documented edge in logistics,
            credit and nerve does not.
          </>,
          <>
            <strong>It flatters the reader.</strong> Knowing the “secret”
            version feels like insight. It is the oldest trick in the
            pamphlet business, and it still works on social platforms today.
          </>,
          <>
            <strong>It was designed to spread.</strong> The 1846 pamphlet was
            written to be quoted. Its author could not have imagined a
            retweet, but he would recognise one immediately.
          </>,
          <>
            <strong>It is antisemitic by design.</strong> The hidden-hand
            fantasy about a Jewish banker was built as Jew-hatred and travels
            best wherever that sentiment already exists. Repeating it
            “neutrally” still carries the payload.
          </>,
        ],
      },
      {
        kind: "p",
        children:
          "The educational point is not that myths are rude. It is that the real story is the one you can act on. Anyone can wait for secret news; no one ever receives it. Everyone can build a reputation for reliability, take a reasoned position, and hold it past the point where it stops being fashionable. One of those strategies has a 40 per cent, two-century-old case study attached. The other has a pamphlet.",
      },
    ],
    tags: [
      "Waterloo",
      "Myth vs record",
      "Rothschild family",
      "Financial history",
    ],
    waMessage:
      "Hello, I just read 'Waterloo: The Legend vs The Record' and I have a question.",
    sourcesNote: (
      <>
        <strong>Sources.</strong> This article draws on Niall Ferguson’s{" "}
        <em>The House of Rothschild</em> (Volume I), the Rothschild Archive’s
        published material, and standard reference works on the 1846 pamphlet
        tradition. Images via Wikimedia Commons.
      </>
    ),
    related: [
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
    ],
    continue: {
      prev: {
        href: "/knowledge-centre/life-in-the-judengasse",
        label: "Life in the Judengasse",
        description: "The street where the name began — and what it teaches.",
      },
      next: {
        href: "/knowledge-centre/financing-the-railway-age",
        label: "Financing the Railway Age",
        description:
          "How the family turned war finance into the infrastructure of industrial Europe.",
      },
    },
  },
];
