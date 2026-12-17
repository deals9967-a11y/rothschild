/* ==========================================================================
   ARTICLE BODIES — Historical Archive, part B
   content/article-bodies/archive-b.tsx

   4. Financing the Railway Age
   5. Goût Rothschild: The Great Houses
   6. Lafite, Mouton and the Cellars at Waddesdon
   ========================================================================== */
import type { Article } from "../article-types";

export const archiveBodiesB: Article[] = [
  {
    slug: "financing-the-railway-age",
    field: "archive",
    kicker: "Historical Archive — Industry",
    title: "Financing the Railway Age",
    shortTitle: "Financing the Railway Age",
    lede: "Railways were the tech boom of the 1830s and 1840s — enormous, unproven, politically fraught. The houses that had moved gold for armies turned out to be the ones best placed to move capital for tracks.",
    description:
      "From the Taunus line to the Nord railway, the family helped underwrite the infrastructure of industrial Europe.",
    byline: {
      author: "the Editorial Team",
      date: "5 December 2026",
      readTime: "6 minute read",
    },
    publishedAt: "2026-12-05",
    heroImage: {
      src: "/images/frankfurt-taunusbahnhof-1850.jpg",
      alt: "The Taunus railway terminus at Frankfurt, 1850",
      width: 500,
      height: 335,
    },
    heroCaption: (
      <>
        The Taunus railway terminus at Frankfurt, 1850 — the first section of
        the line the Rothschild houses financed.{" "}
        <span className="credit">Image: Wikimedia Commons.</span>
      </>
    ),
    sections: [
      { id: "rw-1", num: "01", title: "A bet on iron" },
      { id: "rw-2", num: "02", title: "Three countries, three houses" },
      { id: "rw-3", num: "03", title: "Why the bankers said yes" },
      { id: "rw-4", num: "04", title: "The lesson for builders" },
    ],
    body: [
      {
        kind: "p",
        lead: true,
        children:
          "In the 1830s, a railway was a strange proposition: enormous cost, unproven technology, revenue that existed only in projection, and a public that had never travelled at thirty miles an hour. It was, in other words, a question of finance before it was a question of engineering — and the family that had spent a decade moving gold for armies was unusually well positioned to answer it.",
      },
      {
        kind: "h2",
        id: "rw-1",
        children: "A bet on iron",
      },
      {
        kind: "p",
        children:
          "The first German railway, the Ludwig Railway between Nuremberg and Fürth, opened in 1835 — a local line of about six kilometres, financed locally. The step from such curiosities to networks — trunk lines linking cities, crossing borders, requiring millions rather than thousands — demanded capital at a scale only a handful of private institutions could organise. In the German states, in Austria and in France, the Rothschild houses were among the very few that could raise it, and their governments knew it.",
      },
      {
        kind: "h2",
        id: "rw-2",
        children: "Three countries, three houses",
      },
      {
        kind: "ul",
        items: [
          <>
            <strong>Frankfurt — the Taunus line.</strong> The railway from
            Frankfurt to Wiesbaden — the Taunus railway, opened in stages
            between 1839 and 1840 — was financed by the Frankfurt and Paris
            houses. It was one of the first long-distance lines on German
            soil, and their entry into the business.
          </>,
          <>
            <strong>Vienna — the emperor’s railway.</strong> Salomon von
            Rothschild backed the Kaiser Ferdinands-Nordbahn, Austria’s first
            steam railway, chartered in 1836 with its first section running
            by 1837 — a project that made the Vienna house a central figure
            in Habsburg industrial policy.
          </>,
          <>
            <strong>Paris — the Chemin de fer du Nord.</strong> James de
            Rothschild organised and led the Compagnie des chemins de fer du
            Nord (incorporated 1845), building the line from Paris toward the
            Belgian border, and served as the company’s president for
            decades. It became one of the great railways of Europe.
          </>,
        ],
      },
      {
        kind: "p",
        children:
          "The pattern repeated elsewhere in the family’s orbit — lines in the Rhineland, concessions in Spain and further afield — but those three projects capture the essential move: in each country, the local Rothschild house did not merely lend to a railway; it organised the concession, recruited the shareholders, negotiated with the state and often ran the company. Capital, plus coordination, plus political trust.",
      },
      {
        kind: "quote",
        children:
          "Anyone can lend to a railway. The hard part is assembling the permission, the partners and the patience — which is precisely what a five-house network had in stock.",
        cite: "— From the article",
      },
      {
        kind: "figure",
        image: {
          src: "/images/fig-railway.jpg",
          alt: "An early steam locomotive with its train, historical photograph",
          width: 1200,
          height: 807,
        },
        caption: (
          <>
            The new machine of the 1830s — enormous, unproven, and hungry
            for exactly the capital the houses could raise.{" "}
            <span className="credit">Image: Wikimedia Commons.</span>
          </>
        ),
      },
      {
        kind: "h2",
        id: "rw-3",
        children: "Why the bankers said yes",
      },
      {
        kind: "p",
        children:
          "The railways looked unlike the family’s traditional business of government loans, but the underlying logic rhymed. A railway concession, like a government bond, was a long-duration claim on steady revenue, granted by the state, requiring a banker who could judge both the engineering and the politics. The war-finance years had trained the houses in exactly this: evaluate a distant, complicated venture; move large sums across jurisdictions; and — critically — be trusted by every side to keep the terms. When the 1840s brought economic turmoil and many schemes collapsed, the family’s railways survived largely because the houses had demanded routes that made sense before they agreed to fund them.",
      },
      {
        kind: "h2",
        id: "rw-4",
        children: "The lesson for builders",
      },
      {
        kind: "p",
        children:
          "The railway story is taught in this archive not because trains are romantic but because it is the clearest historical case of a principle this community returns to constantly: technology changes; the discipline of capital does not. Every era’s “impossible” infrastructure — canals, railways, power grids, data centres — is financed by someone who asked the boring questions first: What does one unit earn? Who must say yes? What happens to the claim in the bad year? The Rothschild houses asked those questions in the 1830s. Their answer built half the trunk network of the continent.",
      },
    ],
    tags: [
      "Railways",
      "Industrial finance",
      "19th century",
      "Infrastructure",
    ],
    waMessage:
      "Hello, I just read 'Financing the Railway Age' and I have a question.",
    sourcesNote: (
      <>
        <strong>Sources.</strong> This article draws on Niall Ferguson’s{" "}
        <em>The House of Rothschild</em>, the Rothschild Archive’s published
        records, and standard histories of the Taunus, Nordbahn and
        Chemin de fer du Nord railways. Images via Wikimedia Commons.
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
        href: "/knowledge-centre/waterloo-the-legend-vs-the-record",
        label: "Waterloo: The Legend vs The Record",
        description: "The most famous Rothschild myth — against the documents.",
      },
      next: {
        href: "/knowledge-centre/gout-rothschild-the-great-houses",
        label: "Goût Rothschild: The Great Houses",
        description:
          "How the fortune became architecture — Waddesdon, Ferrières and Mentmore.",
      },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "gout-rothschild-the-great-houses",
    field: "archive",
    kicker: "Historical Archive — Estates",
    title: "Goût Rothschild: The Great Houses",
    shortTitle: "Goût Rothschild",
    lede: "Waddesdon, Ferrières, Mentmore — a handful of country houses built by cousins on two sides of the Channel, in a style so consistent the French gave it the family’s name. What the houses were actually for.",
    description:
      "Waddesdon, Ferrières, Mentmore — the family’s architectural legacy, and how a banking fortune became a way of living.",
    byline: {
      author: "the Editorial Team",
      date: "1 December 2026",
      readTime: "7 minute read",
    },
    publishedAt: "2026-12-01",
    heroImage: {
      src: "/images/waddesdon-manor.jpg",
      alt: "Waddesdon Manor in Buckinghamshire",
      width: 1200,
      height: 563,
    },
    heroCaption: (
      <>
        Waddesdon Manor, Buckinghamshire — a French château on an English
        hilltop, built for entertaining on a diplomatic scale.{" "}
        <span className="credit">Image: Wikimedia Commons.</span>
      </>
    ),
    sections: [
      { id: "gh-1", num: "01", title: "A style with a surname" },
      { id: "gh-2", num: "02", title: "Mentmore and Ferrières" },
      { id: "gh-3", num: "03", title: "Waddesdon: the theatre" },
      { id: "gh-4", num: "04", title: "What the houses were for" },
    ],
    body: [
      {
        kind: "p",
        lead: true,
        children:
          "There is a moment in the 1870s when you could have dined under a Boucher ceiling, from Sèvres porcelain, on a Savonnerie carpet, in Buckinghamshire — and the host would have been a banker whose grandfather had been born in a walled lane in Frankfurt. The French had a phrase for the manner of it: goût Rothschild, the Rothschild taste. It was the most imitated interior style of its century, and it was invented, essentially, by cousins decorating for each other.",
      },
      {
        kind: "h2",
        id: "gh-1",
        children: "A style with a surname",
      },
      {
        kind: "p",
        children:
          "The ingredients were strict: French eighteenth-century furniture and panelling, tapestries, gilt in disciplined layers, Old Master paintings hung as family portraits hang — densely, domestically, for pleasure rather than display. The discipline was the point. In an age of industrial money competing to build bigger and more eclectic piles, the Rothschild taste ran stubbornly against fashion, buying the best of one century only. Consistency, at that level of expenditure, read as seriousness — the same seriousness a counterparty wanted to see in the bank.",
      },
      {
        kind: "h2",
        id: "gh-2",
        children: "Mentmore and Ferrières",
      },
      {
        kind: "p",
        children:
          "The English branch started first. Mentmore Towers in Buckinghamshire, designed by Joseph Paxton and his son-in-law G. H. Stokes, was built in the early 1850s for Baron Mayer Amschel de Rothschild — a house so crammed with treasures that the sale of its contents in 1977 became a byword. Across the Channel, his brother-in-law Baron James de Rothschild answered with Ferrières, near Paris, raised in the same years for the head of the French house: a vast, confident château built to entertain an empire, its park visible proof that the family had arrived — and intended to stay.",
      },
      {
        kind: "figure",
        image: {
          src: "/images/waddesdon-red-drawing-room.jpg",
          alt: "The Red Drawing Room at Waddesdon Manor",
          width: 1200,
          height: 800,
        },
        caption: (
          <>
            The Red Drawing Room at Waddesdon — eighteenth-century French
            interiors, hung and furnished with bankerly precision.{" "}
            <span className="credit">Image: Wikimedia Commons.</span>
          </>
        ),
      },
      {
        kind: "h2",
        id: "gh-3",
        children: "Waddesdon: the theatre",
      },
      {
        kind: "p",
        children: (
          <>
            Then came the masterpiece. Ferdinand de Rothschild, of the Viennese
            line, inherited a fortune and a problem: he was a Rothschild in
            England without an English seat. His answer, from 1874, was
            Waddesdon Manor — designed by the French architect
            Gabriel-Hippolyte Destailleur as a Renaissance château, complete
            with towers, on a hill in Buckinghamshire. Waddesdon had a
            wine cellar modelled on the great chais of Bordeaux, central
            heating ahead of most palaces, and a guest list that included the
            Prince of Wales as a regular. The French called the style of it
            all after the family; the family called Saturday to Monday at
            Waddesdon simply what they did.
          </>
        ),
      },
      {
        kind: "quote",
        children:
          "A house like this is a set of promises kept in public: to guests, of comfort; to counterparties, of permanence; to the family, of memory.",
        cite: "— From the article",
      },
      {
        kind: "h2",
        id: "gh-4",
        children: "What the houses were for",
      },
      {
        kind: "p",
        children:
          "It is easy — and lazy — to read the great houses as pure display. Read the guest lists instead. Waddesdon and Ferrières were diplomatic instruments: places where a banker could host a prince, a minister and a rival in the same week, over three days of comfort, without ever leaving home ground. Nineteenth-century statesmen were courted as much at dinner as in offices. The houses were also insurance — fortunes in land, art and architecture that no single market shock could wipe out at once. And finally, deliberately, they were gift: Waddesdon passed to the National Trust in 1957 and remains open today, its cellar still holding the family’s wine, its archive one of the finest in Europe.",
      },
      {
        kind: "ul",
        items: [
          <>
            <strong>Display with discipline beats display with money.</strong>{" "}
            One century, bought thoroughly, outshone the competition’s
            everything-from-everywhere.
          </>,
          <>
            <strong>Entertainment is infrastructure.</strong> The houses
            moved politics and business the way the trains moved freight —
            steadily, and at scale.
          </>,
          <>
            <strong>Permanence is a strategy.</strong> Trusting a family
            across generations was easier when the family visibly intended to
            last, and gave the results away.
          </>,
        ],
      },
    ],
    tags: [
      "Waddesdon Manor",
      "Architecture",
      "Goût Rothschild",
      "Collections",
    ],
    waMessage:
      "Hello, I just read 'Goût Rothschild: The Great Houses' and I have a question.",
    sourcesNote: (
      <>
        <strong>Sources.</strong> This article draws on the Rothschild
        Archive and Waddesdon Manor’s published research, Michael Hall’s
        studies of the family houses, and standard architectural references
        for Mentmore, Ferrières and Waddesdon. Images via Wikimedia Commons.
      </>
    ),
    related: [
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
        href: "/knowledge-centre/financing-the-railway-age",
        label: "Financing the Railway Age",
        description: "How the houses underwrote Europe’s first networks.",
      },
      next: {
        href: "/knowledge-centre/lafite-mouton-and-the-cellars-at-waddesdon",
        label: "Lafite, Mouton and the Cellars",
        description: "Two Bordeaux estates and the family that owned them.",
      },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "lafite-mouton-and-the-cellars-at-waddesdon",
    field: "archive",
    kicker: "Historical Archive — Wine",
    title: "Lafite, Mouton and the Cellars at Waddesdon",
    shortTitle: "Lafite, Mouton, Waddesdon",
    lede: "Two châteaux, three generations, one obsession with quality — the family’s wine chapter is a case study in how a purchase becomes an institution.",
    description:
      "How two Bordeaux estates became family institutions — and why the wine world still speaks the family’s name.",
    byline: {
      author: "the Editorial Team",
      date: "27 November 2026",
      readTime: "6 minute read",
    },
    publishedAt: "2026-11-27",
    heroImage: {
      src: "/images/chateau-lafite.jpg",
      alt: "The château at Lafite Rothschild vineyard",
      width: 1200,
      height: 800,
    },
    heroCaption: (
      <>
        The château at Lafite — bought in 1868, still in the family, still
        the reference point for what patient ownership means in wine.{" "}
        <span className="credit">Image: Wikimedia Commons.</span>
      </>
    ),
    sections: [
      { id: "wn-1", num: "01", title: "Buying the best" },
      { id: "wn-2", num: "02", title: "Mouton and the Baron" },
      { id: "wn-3", num: "03", title: "The cellars at Waddesdon" },
      { id: "wn-4", num: "04", title: "What wine teaches" },
    ],
    body: [
      {
        kind: "p",
        lead: true,
        children:
          "The family bought its first great vineyard the way it did everything: late, deliberately, and at the top of the market. In 1853 Nathaniel de Rothschild of the London branch purchased Brane-Mouton, a classified estate in Pauillac, and renamed it Mouton Rothschild. In 1868 his uncle James, head of the Paris house, answered with the most famous name of all: Château Lafite, which the family holds to this day.",
      },
      {
        kind: "h2",
        id: "wn-1",
        children: "Buying the best",
      },
      {
        kind: "p",
        children: (
          <>
            Lafite had been a star since the eighteenth century — Thomas
            Jefferson’s cellar notes praised it — but by the 1860s its
            ownership needed capital and continuity, the two things the
            Rothschilds had in endless supply. The purchase was characteristic:
            not a speculative trade but a <strong>dynastic asset</strong>,
            bought to be kept. Under the family, Lafite’s reputation
            hardened into its modern form: the reference point at the top of
            Bordeaux, the wine against which other wines are graded.
          </>
        ),
      },
      {
        kind: "h2",
        id: "wn-2",
        children: "Mouton and the Baron",
      },
      {
        kind: "p",
        children: (
          <>
            Mouton’s great chapter came later, and it is the best story in
            wine. The 1855 classification of Bordeaux had placed Mouton in
            the second rank, and for over a century it stayed there — until
            Philippe de Rothschild (1902–1988) took charge of the estate in
            the 1920s and set out to close the gap by force of quality. He
            pioneered château bottling — insisting the estate bottle and
            label its own wine, guaranteeing provenance in an era of
            unregulated blending — then, after the Second World War, began
            commissioning an artist’s label for each vintage, turning every
            bottle into a small object of art. In 1973 the classification
            was amended: Mouton became a first growth, the only change ever
            made to the 1855 list. The estate’s new motto was the most
            elegant victory lap in the industry: <em>“Premier je suis,
            second je fus, Mouton ne change.”</em> First I am, second I
            was; Mouton does not change.
          </>
        ),
      },
      {
        kind: "quote",
        children:
          "Château bottling was a trust technology: the signature on the label became a promise the market could price.",
        cite: "— From the article",
      },
      {
        kind: "h2",
        id: "wn-3",
        children: "The cellars at Waddesdon",
      },
      {
        kind: "p",
        children:
          "The English branch matched the estates with the cellars. At Waddesdon Manor, Ferdinand de Rothschild built wine accommodation on the scale of the great chais of Bordeaux — thousands of bottles laid down by vintage, cared for across generations, and served to guests that included the future Edward VII. Wine at Waddesdon was not decoration; it was part of the house’s working machinery of hospitality, and the cellars still operate today under the National Trust, the family’s connection to Lafite still written into the estate’s life.",
      },
      {
        kind: "figure",
        image: {
          src: "/images/fig-wine-cellar.jpg",
          alt: "Rows of oak barrels in an old wine cellar",
          width: 1200,
          height: 800,
        },
        caption: (
          <>
            Patience in oak — the cellars at Waddesdon were laid down by
            vintage, to be opened across generations, not seasons.
          </>
        ),
      },
      {
        kind: "h2",
        id: "wn-4",
        children: "What wine teaches",
      },
      {
        kind: "ul",
        items: [
          <>
            <strong>Quality is a compounding asset.</strong> Mouton’s rise
            took fifty years of stubborn standards — and then the ranking
            changed for good.
          </>,
          <>
            <strong>Provenance is marketable.</strong> Once the label
            guaranteed the producer, buyers could pay for what they actually
            valued.
          </>,
          <>
            <strong>Buy to hold.</strong> The family’s great purchases were
            never trades. Time in the family, not timing, created the
            value.
          </>,
          <>
            <strong>Markets reward patience, but only if you show up every
            year.</strong> A great vintage follows a poor one; the estate
            that keeps standards through both owns the average.
          </>,
        ],
      },
      {
        kind: "p",
        children:
          "A bottle of Lafite and a bottle of Mouton sit at the top of the same classification, made by two branches of the same family, purchased fifteen years apart in the 1850s and 1860s. If you want one sentence about how the Rothschilds built everything — houses, banks, railways — it is on the label: the same commitment, kept so long the market stopped arguing with it.",
      },
    ],
    tags: [
      "Lafite Rothschild",
      "Mouton Rothschild",
      "Bordeaux",
      "Wine history",
    ],
    waMessage:
      "Hello, I just read 'Lafite, Mouton and the Cellars at Waddesdon' and I have a question.",
    sourcesNote: (
      <>
        <strong>Sources.</strong> This article draws on the published
        histories of Château Lafite Rothschild and Château Mouton
        Rothschild, the Rothschild Archive, and Waddesdon Manor’s cellar
        records. Images via Wikimedia Commons.
      </>
    ),
    related: [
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
    ],
    continue: {
      prev: {
        href: "/knowledge-centre/gout-rothschild-the-great-houses",
        label: "Goût Rothschild: The Great Houses",
        description: "The great estates — and what they were actually for.",
      },
      next: {
        href: "/knowledge-centre/giving-as-strategy-the-familys-philanthropy",
        label: "Giving as Strategy",
        description:
          "How the family turned philanthropy into one of its most lasting works.",
      },
    },
  },
];
