import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContinueBand } from "@/app/components/ContinueBand";
import { WhatsAppIcon } from "@/app/components/icons";
import { waLink, waMessages } from "@/content/site";

export const metadata: Metadata = {
  title: "Historical Archive",
  description:
    "The documented story of the Rothschild banking family — timeline, topics and sources, with myths clearly labelled as myths.",
};

export default function HistoricalArchivePage() {
  return (
    <main id="main">
      {/* ================= PAGE HERO (media) ================= */}
      <section className="page-hero page-hero--media">
        <div className="container page-hero-inner">
          <div>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span className="crumb-sep">/</span>
              <span aria-current="page">Historical Archive</span>
            </nav>
            <p className="kicker">Historical Archive</p>
            <h1>The Documented Story of a Banking Family</h1>
            <p className="lede">
              From a single lane in Frankfurt to banking houses across Europe —
              the Rothschild family’s history, told from the record. Where myth
              and fact collide, we show you which is which.
            </p>
            <div className="page-hero-actions">
              <a className="btn btn--primary btn--lg" href="#figures">
                Meet the Key Figures
              </a>
              <a className="btn btn--outline-light btn--lg" href="#timeline">
                Read the Timeline
              </a>
              <a
                className="btn btn--outline-light btn--lg"
                href={waLink(waMessages.archive)}
                target="_blank"
                rel="noopener"
              >
                <WhatsAppIcon />
                Chat on WhatsApp
              </a>
            </div>
          </div>
          <figure className="page-hero-media">
            <Image
              src="/images/judengasse-house.jpg"
              alt="The Rothschild family's house in the Judengasse, Frankfurt's Jewish lane, as depicted in an early engraving"
              width={500}
              height={778}
              loading="lazy"
            />
            <figcaption>
              The family’s house in the Judengasse (Judengasse), Frankfurt —
              where the name began.{" "}
              <span className="credit">Image: Wikimedia Commons.</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ================= STAT STRIP ================= */}
      <section
        className="section bridge-from-dark"
        style={{ paddingBlock: "clamp(3rem,5vw,4.5rem)" }}
        aria-label="The family in figures"
      >
        <div className="container">
          <div className="stat-strip">
            <div className="stat">
              <figure>1744</figure>
              <span>
                Mayer Amschel Rothschild is born in Frankfurt’s Judengasse.
              </span>
            </div>
            <div className="stat">
              <figure>5 sons</figure>
              <span>
                Five brothers found banking houses in five European capitals.
              </span>
            </div>
            <div className="stat">
              <figure>41+</figure>
              <span>
                Palaces and great houses owned or built by 1900, at lowest
                estimates.
              </span>
            </div>
            <div className="stat">
              <figure>200 yrs</figure>
              <span>Of family banking — Rothschild & Co trades to this day.</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TIMELINE ================= */}
      <section
        className="section section--tint"
        id="timeline"
        aria-labelledby="timeline-title"
      >
        <div className="container">
          <div className="section-head">
            <p className="kicker">The Timeline</p>
            <h2 id="timeline-title">From Coins to Capital</h2>
            <p className="lede">
              Twelve moments that trace the family’s arc — every one anchored
              to the historical record.
            </p>
          </div>
          <div className="archive-timeline">
            <div className="tl-item">
              <span className="era-date">1744</span>
              <h3>A boy is born in the Judengasse</h3>
              <div className="tl-body">
                <p>
                  Mayer Amschel Rothschild is born in Frankfurt’s Jewish lane,
                  the son of a money changer. The family name comes from the
                  red shield (“zum rothen Schild”) on the house where his
                  ancestors lived.
                </p>
              </div>
            </div>
            <div className="tl-item">
              <span className="era-date">1760s</span>
              <h3>Court factor to Hesse</h3>
              <div className="tl-body">
                <p>
                  Mayer Amschel builds a coin-and-bullion business and becomes
                  court factor to the Landgraves of Hesse-Kassel — bankers to
                  princes, trusted with royal treasuries.
                </p>
              </div>
              <figure className="figure tl-figure">
                <Image
                  src="/images/elector-hesse-treasure.jpg"
                  alt="Painting by Moritz Daniel Oppenheim of the Elector of Hesse entrusting Mayer Amschel Rothschild with his treasure"
                  width={500}
                  height={411}
                  loading="lazy"
                />
                <figcaption>
                  The Elector of Hesse entrusts Mayer Amschel with his
                  treasure — painted c. 1830 by Moritz Daniel Oppenheim.{" "}
                  <span className="credit">
                    Image: Wikimedia Commons, National Trust.
                  </span>
                </figcaption>
              </figure>
            </div>
            <div className="tl-item">
              <span className="era-date">1798</span>
              <h3>Nathan sails for England</h3>
              <div className="tl-body">
                <p>
                  Mayer Amschel’s third son, Nathan Mayer Rothschild, sets up
                  a textile business in Manchester, then moves to London —
                  founding in 1811 what becomes N M Rothschild & Sons, at New
                  Court, St Swithin’s Lane, where the bank still stands.
                </p>
              </div>
            </div>
            <div className="tl-item">
              <span className="era-date">1813 – 1815</span>
              <h3>Financing Wellington’s armies</h3>
              <div className="tl-body">
                <p>
                  From London, Nathan organises the shipment of gold and
                  subsidies across war-torn Europe to the Duke of Wellington’s
                  armies and Britain’s allies. In 1815 alone, the family
                  provides £9.8&nbsp;million in subsidy loans.
                </p>
              </div>
              <figure className="figure tl-figure">
                <Image
                  src="/images/nathan-mayer-rothschild-500.jpg"
                  alt="Portrait of Nathan Mayer Rothschild, founder of the London banking house"
                  width={500}
                  height={600}
                  loading="lazy"
                />
                <figcaption>
                  Nathan Mayer Rothschild (1777–1836), the most famous of the
                  five brothers.{" "}
                  <span className="credit">Image: Wikimedia Commons.</span>
                </figcaption>
              </figure>
            </div>
            <div className="tl-item">
              <span className="era-date">1815 – 1817</span>
              <h3>The bold bond market move</h3>
              <div className="tl-body">
                <p>
                  After Waterloo’s outcome became public news, Nathan judged
                  that peace would lift British government bonds — and bought
                  heavily at what looked like too high a price. Two years
                  later he sold for a reported 40% profit. (No secret advance
                  knowledge involved — see “The Record vs The Legend” below.)
                </p>
              </div>
            </div>
            <div className="tl-item">
              <span className="era-date">29 Sept 1822</span>
              <h3>Five brothers, five baronies</h3>
              <div className="tl-body">
                <p>
                  Emperor Francis I of Austria raises all five brothers to
                  hereditary barons (Freiherr). Their arms show a clenched
                  fist holding five arrows — unity was the family’s business
                  model. The motto: <em>Concordia, Integritas, Industria</em> —
                  harmony, integrity, industry.
                </p>
              </div>
              <figure className="figure tl-figure">
                <Image
                  src="/images/rothschild-coat-of-arms.png"
                  alt="The great coat of arms of the Rothschild family with the fist holding five arrows"
                  width={500}
                  height={447}
                  loading="lazy"
                />
                <figcaption>
                  The great arms of the family: the fist with five arrows.{" "}
                  <span className="credit">Image: Wikimedia Commons.</span>
                </figcaption>
              </figure>
            </div>
            <div className="tl-item">
              <span className="era-date">1840 – 1845</span>
              <h3>The railway age</h3>
              <div className="tl-body">
                <p>
                  The family finances railways across Europe — from the Taunus
                  railway out of Frankfurt (one of Germany’s first, opened
                  1840) to the Chemin de Fer du Nord in France (1845).
                </p>
              </div>
              <figure className="figure tl-figure">
                <Image
                  src="/images/frankfurt-taunusbahnhof-1850.jpg"
                  alt="The Taunus railway terminus at Frankfurt in 1850"
                  width={500}
                  height={335}
                  loading="lazy"
                />
                <figcaption>
                  The Taunus railway terminus, Frankfurt, 1850.{" "}
                  <span className="credit">Image: Wikimedia Commons.</span>
                </figcaption>
              </figure>
            </div>
            <div className="tl-item">
              <span className="era-date">1863 – 1868</span>
              <h3>Wine, and a changing map</h3>
              <div className="tl-body">
                <p>
                  The Naples house closes in 1863 as Italy unifies; in 1868
                  Baron James Mayer de Rothschild buys Château Lafite in
                  Bordeaux for 4.4&nbsp;million francs. Wine estates become
                  part of the family story — Lafite and Mouton among the most
                  famous names in the world.
                </p>
              </div>
            </div>
            <div className="tl-item">
              <span className="era-date">1875</span>
              <h3>The Suez share purchase</h3>
              <div className="tl-body">
                <p>
                  Under Lionel de Rothschild, the London bank finances the
                  British government’s £4&nbsp;million purchase of Egypt’s
                  interest in the Suez Canal Company — one of the bank’s most
                  famous transactions.
                </p>
              </div>
              <figure className="figure tl-figure">
                <Image
                  src="/images/lionel-rothschild.jpg"
                  alt="Lionel de Rothschild in the House of Commons"
                  width={330}
                  height={215}
                  loading="lazy"
                />
                <figcaption>
                  Lionel de Rothschild (1808–1879), head of the London house
                  and first practising Jewish Member of Parliament.{" "}
                  <span className="credit">Image: Wikimedia Commons.</span>
                </figcaption>
              </figure>
            </div>
            <div className="tl-item">
              <span className="era-date">1901</span>
              <h3>The Frankfurt house closes</h3>
              <div className="tl-body">
                <p>
                  After more than a century, the founding Frankfurt bank
                  closes with the death of Wilhelm Rothschild, leaving no male
                  heirs. The Vienna and Paris houses carry the family’s
                  fortunes into the new century.
                </p>
              </div>
            </div>
            <div className="tl-item">
              <span className="era-date">1938 – 1945</span>
              <h3>War and seizure</h3>
              <div className="tl-body">
                <p>
                  Nazi Germany seizes the family’s Austrian and French assets.
                  Louis Rothschild is imprisoned for a year and released only
                  after a vast ransom. After the war, much of the Austrian
                  property is never recovered.
                </p>
              </div>
            </div>
            <div className="tl-item">
              <span className="era-date">1982 – Today</span>
              <h3>Rebuilding — and a modern bank</h3>
              <div className="tl-body">
                <p>
                  France nationalises the Paris bank in 1982; the family
                  rebuilds, and in 2003 the London and Paris houses merge under
                  one roof as Rothschild & Co — a family-controlled,
                  independent advisory bank active worldwide, delisted from the
                  Paris exchange in 2023 in the family’s seventh generation.
                </p>
              </div>
              <figure className="figure tl-figure">
                <Image
                  src="/images/new-court.jpg"
                  alt="The modern New Court Rothschild bank building in London"
                  width={330}
                  height={440}
                  loading="lazy"
                />
                <figcaption>
                  New Court, St Swithin’s Lane, London — the bank’s home since
                  1809. <span className="credit">Image: Wikimedia Commons.</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* ================= KEY FIGURES ================= */}
      <section className="section" id="figures" aria-labelledby="figures-title">
        <div className="container">
          <div className="section-head">
            <p className="kicker">The People</p>
            <h2 id="figures-title">Key Figures, Century by Century</h2>
            <p className="lede">
              A banking house is a family before it is a fortune. One or two
              figures from each century — who they were, what they actually
              built, and why the record remembers them.
            </p>
          </div>

          <div className="century-rule">
            <h3>
              <span>The 18th Century</span>The Founder
            </h3>
          </div>

          <article className="figure-profile">
            <figure className="figure-portrait">
              <Image
                src="/images/mayer-amschel-rothschild.jpg"
                alt="Portrait of Mayer Amschel Rothschild, founder of the family banking business"
                width={250}
                height={361}
                loading="lazy"
                decoding="async"
              />
            </figure>
            <div>
              <p className="figure-role">Founder — the Frankfurt house</p>
              <h4>Mayer Amschel Rothschild</h4>
              <p className="figure-dates">1744 – 1812 · Frankfurt am Main</p>
              <div className="prose">
                <p>
                  Born in Frankfurt’s Judengasse — the crowded, curfew-bound
                  Jewish lane where residence, trade and marriage were all
                  restricted by law — Mayer Amschel began as the son of a
                  money changer. He learned banking as a clerk in Hannover,
                  returned home and built a business from the humblest trade of
                  all: old coins and medals, sold to collectors at the courts
                  of Hesse.
                </p>
                <p>
                  Reliability moved him upward. In 1769 he was appointed court
                  factor to the Landgraves of Hesse-Kassel, entrusted with
                  royal payments — the Oppenheim painting in this archive shows
                  the moment the Elector hands over his treasure. From there
                  the family firm grew into court banking, state loans and,
                  with his sons, the five houses of Europe.
                </p>
                <p>
                  His last act was his most important: the family partnership
                  agreement of 1810, which bound the brothers to keep their
                  capital and their decision-making together. Unity — the five
                  arrows of the family crest — was written into the firm’s
                  legal structure, not just its motto.
                </p>
              </div>
              <p className="figure-lesson">
                <strong>Why he matters:</strong> he started with restricted
                rights, a counter and a reputation — and proved that in banking,
                trust is the original capital.
              </p>
            </div>
          </article>

          <div className="century-rule">
            <h3>
              <span>The 19th Century</span>The Builders
            </h3>
          </div>

          <article className="figure-profile">
            <figure className="figure-portrait">
              <Image
                src="/images/nathan-mayer-rothschild-250.jpg"
                alt="Portrait of Nathan Mayer Rothschild, founder of the London banking house"
                width={250}
                height={300}
                loading="lazy"
                decoding="async"
              />
            </figure>
            <div>
              <p className="figure-role">The London house — the operator</p>
              <h4>Nathan Mayer Rothschild</h4>
              <p className="figure-dates">1777 – 1836 · Manchester and London</p>
              <div className="prose">
                <p>
                  The third son, and the engine of the family’s rise. Sent to
                  England in 1798 to sell Manchester textiles, Nathan moved to
                  London and founded in 1811 what became N M Rothschild &
                  Sons — at New Court, St Swithin’s Lane, where the bank still
                  stands.
                </p>
                <p>
                  During the Napoleonic wars his network moved gold faster
                  than any rival: in 1815 alone the family provided
                  £9.8&nbsp;million in subsidy loans, shipping coin across a
                  war-torn continent to Wellington’s armies and Britain’s
                  allies. When the market panicked in 1825 and the Bank of
                  England itself nearly ran out of coin, it was Nathan who
                  supplied the gold that kept the system moving.
                </p>
                <p>
                  He worked relentlessly, checked every figure himself, and
                  treated a reputation for exact payment as a strategic asset.
                  Contemporaries on all sides accepted that in the London
                  money market of his day, Nathan stood first — and he had
                  earned the position deal by deal.
                </p>
              </div>
              <p className="figure-lesson">
                <strong>Why he matters:</strong> his edge was not secret
                knowledge but better logistics and faster information — speed,
                networks and credibility, executed at scale.
              </p>
            </div>
          </article>

          <article className="figure-profile">
            <figure className="figure-portrait">
              <Image
                src="/images/james-de-rothschild.jpg"
                alt="Portrait of James Mayer de Rothschild after Hippolyte Flandrin, founder of the Paris banking house"
                width={250}
                height={359}
                loading="lazy"
                decoding="async"
              />
            </figure>
            <div>
              <p className="figure-role">The Paris house — the statesman</p>
              <h4>James Mayer de Rothschild</h4>
              <p className="figure-dates">1792 – 1868 · Paris</p>
              <div className="prose">
                <p>
                  The youngest of the five brothers, James arrived in Paris in
                  1811 and founded de Rothschild Frères — the same year his
                  father died in Frankfurt. For more than half a century the
                  firm stood behind French state finance, funding wars,
                  reparations and railways, while James’s salon became, in the
                  words of contemporaries, a kind of real court of France.
                </p>
                <p>
                  He was the family’s industrialist: the Chemin de Fer du Nord,
                  built from 1845, carried coal and passengers across the north
                  of France and made the Paris house central to the country’s
                  industrialisation.
                </p>
                <p>
                  His last great purchase was a family asset, not a trade:
                  Château Lafite, bought in 1868 for 4.4&nbsp;million francs —
                  one of history’s most famous wine estates — and still run by
                  his descendants today. He died only months later.
                </p>
              </div>
              <p className="figure-lesson">
                <strong>Why he matters:</strong> patience as strategy — he
                built infrastructure and estates meant to pay off over
                generations, not quarters.
              </p>
            </div>
          </article>

          <div className="century-rule">
            <h3>
              <span>The 20th Century</span>Curiosity & Philanthropy
            </h3>
          </div>

          <article className="figure-profile">
            <figure className="figure-portrait">
              <Image
                src="/images/walter-2nd-baron-rothschild.jpg"
                alt="Portrait of Walter Rothschild, 2nd Baron Rothschild, the naturalist"
                width={250}
                height={334}
                loading="lazy"
                decoding="async"
              />
            </figure>
            <div>
              <p className="figure-role">The naturalist — science over banking</p>
              <h4>Walter Rothschild, 2nd Baron Rothschild</h4>
              <p className="figure-dates">1868 – 1937 · Tring, England</p>
              <div className="prose">
                <p>
                  The heir to the London bank’s name who cared nothing for
                  banking. Walter built a zoological museum at Tring at the age
                  of 24 and spent his life assembling one of the greatest
                  natural history collections ever made by one person —
                  millions of butterflies and moths, and bird skins by the
                  hundred thousand. When financial pressure forced him to sell
                  part of the bird collection, it went to the American Museum
                  of Natural History in New York; the museum at Tring and its
                  remaining collections passed to the nation and today form
                  the Natural History Museum at Tring.
                </p>
                <p>
                  He described many species new to science, kept kangaroos on
                  the lawn at Tring, and famously drove a carriage drawn by
                  zebras up to Buckingham Palace. And history remembers him for
                  another reason: it was to Lord Rothschild that the Balfour
                  Declaration was addressed in 1917, in his capacity as a
                  leader of the Jewish community in Britain.
                </p>
              </div>
              <p className="figure-lesson">
                <strong>Why he matters:</strong> the family’s capital was not
                only money. Organised curiosity, funded patiently, becomes
                science.
              </p>
            </div>
          </article>

          <article className="figure-profile">
            <figure className="figure-portrait">
              <Image
                src="/images/edmond-james-de-rothschild.jpg"
                alt="Portrait of Edmond James de Rothschild, the philanthropist known as the Great Benefactor"
                width={247}
                height={275}
                loading="lazy"
                decoding="async"
              />
            </figure>
            <div>
              <p className="figure-role">
                The Great Benefactor — philanthropy as strategy
              </p>
              <h4>Edmond James de Rothschild</h4>
              <p className="figure-dates">1845 – 1934 · Paris</p>
              <div className="prose">
                <p>
                  The youngest son of James of Paris — and the century’s most
                  consequential Rothschild philanthropist. From 1882 he
                  quietly funded struggling agricultural settlements in Ottoman
                  Palestine, beginning with Rishon LeZion and Zichron Ya’akov,
                  and went on to support dozens more: vineyards, wells, schools
                  and experimental farms, managed with the same ledgers and
                  patience he applied to banking. Settlers called him{" "}
                  <em>HaNadiv HaYadu’a</em> — the Known Benefactor.
                </p>
                <p>
                  He died in Paris in 1934; twenty years later his remains were
                  reinterred at Ramat Hanadiv, the memorial gardens above
                  Zichron Ya’akov. The foundations that carry his name still
                  operate today.
                </p>
              </div>
              <p className="figure-lesson">
                <strong>Why he matters:</strong> he treated giving the way his
                grandfather treated capital — long horizon, patient funding,
                professional management. Philanthropy, done properly, is an
                investment discipline.
              </p>
            </div>
          </article>

          <div className="century-rule">
            <h3>
              <span>The 21st Century</span>Stewardship & the Family Today
            </h3>
          </div>

          <article className="figure-profile">
            <figure className="figure-portrait">
              <Image
                src="/images/jacob-rothschild.jpg"
                alt="Jacob Rothschild, 4th Baron Rothschild, photographed at a National Library of Israel ceremony in 2008"
                width={250}
                height={403}
                loading="lazy"
                decoding="async"
              />
            </figure>
            <div>
              <p className="figure-role">The modern steward</p>
              <h4>Jacob Rothschild, 4th Baron Rothschild</h4>
              <p className="figure-dates">1936 – 2024 · London</p>
              <div className="prose">
                <p>
                  Raised between the family bank and Waddesdon Manor, Jacob
                  left N M Rothschild in 1980 to build his own firm —
                  J.&nbsp;Rothschild & Co — from which grew RIT Capital
                  Partners, one of the London market’s largest investment
                  trusts. The break was famous; the principle behind it was
                  old: capital follows competence, not just inheritance.
                </p>
                <p>
                  His lasting work was public. He chaired the trustees of the
                  National Gallery, then the new Heritage Lottery Fund as it
                  began distributing money to museums, churches and landscapes
                  across Britain. Through Yad Hanadiv, the family’s foundation
                  in Israel, he saw through major civic projects — among them
                  the Supreme Court building in Jerusalem and the renewal of
                  the National Library of Israel. At Waddesdon he led the
                  restoration and revival of the estate and opened its
                  archives to the public. He died in February 2024.
                </p>
              </div>
              <p className="figure-lesson">
                <strong>Why he matters:</strong> stewardship across generations
                — he managed inheritance as a responsibility to the public, not
                merely a fortune to be kept.
              </p>
            </div>
          </article>

          <article className="figure-profile">
            <figure className="figure-portrait">
              <Image
                src="/images/new-court.jpg"
                alt="The modern New Court Rothschild bank building in London"
                width={330}
                height={440}
                loading="lazy"
                decoding="async"
              />
            </figure>
            <div>
              <p className="figure-role">The seventh generation</p>
              <h4>The Family Today</h4>
              <p className="figure-dates">2003 – present · London and Paris</p>
              <div className="prose">
                <p>
                  The age of a single dominant patriarch is over. The fortune
                  and the name are spread across many branches — banking, wine
                  estates, farming, art and foundations — and the family’s
                  companies publish accounts like any other firm. Rothschild &
                  Co, the family-controlled advisory bank formed from the 2003
                  merger of the London and Paris houses, is led today by the
                  seventh generation and was taken private again in 2023;
                  Château Lafite remains family-run; the foundations and the
                  archive at Waddesdon keep the record open to researchers.
                </p>
                <p>
                  What the archive takes from this is a quiet lesson: what
                  survived 250 years was not a hidden fortune but visible
                  institutions — agreements, education and habits, renewed in
                  every generation.
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* ================= SEVEN TOPICS ================= */}
      <section className="section" aria-labelledby="topics-title">
        <div className="container">
          <div className="section-head">
            <p className="kicker">Study by Topic</p>
            <h2 id="topics-title">Seven Doors into the Story</h2>
            <p className="lede">
              The archive grows topic by topic. Start anywhere — each piece
              stands on its own, and each names its sources.
            </p>
          </div>
          <div className="articles-grid">
            <article className="card article-card">
              <figure>
                <Image
                  className="article-media"
                  src="/images/judengasse-house.jpg"
                  alt="The Judengasse in Frankfurt, where the Rothschild family lived"
                  width={500}
                  height={778}
                  loading="lazy"
                />
              </figure>
              <div className="article-body">
                <span className="badge badge--gold">Origins</span>
                <h3>
                  <Link href="/knowledge-centre/from-the-judengasse-to-five-capitals">
                    Life in the Judengasse: Frankfurt’s Jewish Lane
                  </Link>
                </h3>
                <p className="article-excerpt">
                  Crowded, curfew-bound and heavily taxed — the lane that
                  produced a banking dynasty, and what it tells us about
                  starting with nothing.
                </p>
                <p className="article-meta">
                  Editorial Team <span className="sep">·</span> 10 Dec 2026{" "}
                  <span className="sep">·</span> 8 min read
                </p>
              </div>
            </article>
            <article className="card article-card">
              <figure>
                <Image
                  className="article-media article-media--plate"
                  src="/images/rothschild-coat-of-arms.png"
                  alt="The five arrows coat of arms of the Rothschild family"
                  width={500}
                  height={447}
                  loading="lazy"
                />
              </figure>
              <div className="article-body">
                <span className="badge badge--gold">The Five Arrows</span>
                <h3>
                  <Link href="/knowledge-centre/from-the-judengasse-to-five-capitals">
                    From the Judengasse to Five Capitals
                  </Link>
                </h3>
                <p className="article-excerpt">
                  How one father’s plan placed five sons in five financial
                  centres — and why the family’s unity was its real edge.
                </p>
                <p className="article-meta">
                  Editorial Team <span className="sep">·</span> 14 Dec 2026{" "}
                  <span className="sep">·</span> 9 min read
                </p>
              </div>
            </article>
            <article className="card article-card">
              <figure>
                <Image
                  className="article-media"
                  src="/images/nathan-mayer-rothschild-500.jpg"
                  alt="Portrait of Nathan Mayer Rothschild"
                  width={500}
                  height={600}
                  loading="lazy"
                />
              </figure>
              <div className="article-body">
                <span className="badge badge--gold">War & Peace</span>
                <h3>
                  <Link href="/knowledge-centre/from-the-judengasse-to-five-capitals">
                    Waterloo: The Legend vs The Record
                  </Link>
                </h3>
                <p className="article-excerpt">
                  Did Nathan Rothschild crash the market with secret news of
                  victory? The documented answer is stranger — and more
                  instructive — than the myth.
                </p>
                <p className="article-meta">
                  Editorial Team <span className="sep">·</span> 13 Dec 2026{" "}
                  <span className="sep">·</span> 7 min read
                </p>
              </div>
            </article>
            <article className="card article-card">
              <figure>
                <Image
                  className="article-media"
                  src="/images/frankfurt-taunusbahnhof-1850.jpg"
                  alt="Early railway scene at the Taunus railway station in Frankfurt"
                  width={500}
                  height={335}
                  loading="lazy"
                />
              </figure>
              <div className="article-body">
                <span className="badge badge--gold">Industry</span>
                <h3>
                  <Link href="/knowledge-centre/from-the-judengasse-to-five-capitals">
                    Financing the Railway Age
                  </Link>
                </h3>
                <p className="article-excerpt">
                  From the Taunus line to the Nord railway, the family helped
                  underwrite the infrastructure of industrial Europe.
                </p>
                <p className="article-meta">
                  Editorial Team <span className="sep">·</span> 5 Dec 2026{" "}
                  <span className="sep">·</span> 6 min read
                </p>
              </div>
            </article>
            <article className="card article-card">
              <figure>
                <Image
                  className="article-media"
                  src="/images/waddesdon-manor.jpg"
                  alt="Waddesdon Manor, one of the great Rothschild houses"
                  width={500}
                  height={234}
                  loading="lazy"
                />
              </figure>
              <div className="article-body">
                <span className="badge badge--gold">Estates</span>
                <h3>
                  <Link href="/knowledge-centre/from-the-judengasse-to-five-capitals">
                    Goût Rothschild: The Great Houses
                  </Link>
                </h3>
                <p className="article-excerpt">
                  Waddesdon, Ferrières, Mentmore — the family’s architectural
                  legacy, and how a banking fortune became a way of living.
                </p>
                <p className="article-meta">
                  Editorial Team <span className="sep">·</span> 1 Dec 2026{" "}
                  <span className="sep">·</span> 7 min read
                </p>
              </div>
            </article>
            <article className="card article-card">
              <figure>
                <Image
                  className="article-media"
                  src="/images/chateau-lafite.jpg"
                  alt="The château at Lafite Rothschild vineyard"
                  width={500}
                  height={335}
                  loading="lazy"
                />
              </figure>
              <div className="article-body">
                <span className="badge badge--gold">Wine</span>
                <h3>
                  <Link href="/knowledge-centre/from-the-judengasse-to-five-capitals">
                    Lafite, Mouton and the Cellars at Waddesdon
                  </Link>
                </h3>
                <p className="article-excerpt">
                  How two Bordeaux estates became family institutions — and why
                  the wine world still speaks the family’s name.
                </p>
                <p className="article-meta">
                  Editorial Team <span className="sep">·</span> 27 Nov 2026{" "}
                  <span className="sep">·</span> 6 min read
                </p>
              </div>
            </article>
            <article className="card article-card">
              <figure>
                <Image
                  className="article-media"
                  src="/images/knesset.jpg"
                  alt="The Knesset building in Jerusalem"
                  width={250}
                  height={167}
                  loading="lazy"
                />
              </figure>
              <div className="article-body">
                <span className="badge badge--gold">Philanthropy</span>
                <h3>
                  <Link href="/knowledge-centre/from-the-judengasse-to-five-capitals">
                    Giving as Strategy: The Family’s Philanthropy
                  </Link>
                </h3>
                <p className="article-excerpt">
                  From Baron Edmond’s support for early Jewish settlement in
                  Palestine to the foundations that carry the name today.
                </p>
                <p className="article-meta">
                  Editorial Team <span className="sep">·</span> 22 Nov 2026{" "}
                  <span className="sep">·</span> 6 min read
                </p>
              </div>
            </article>
            <article className="card article-card">
              <figure>
                <Image
                  className="article-media"
                  src="/images/walter-rothschild-zebras.jpg"
                  alt="Walter Rothschild riding a carriage drawn by zebras"
                  width={500}
                  height={266}
                  loading="lazy"
                />
              </figure>
              <div className="article-body">
                <span className="badge badge--gold">Characters</span>
                <h3>
                  <Link href="/knowledge-centre/from-the-judengasse-to-five-capitals">
                    Walter Rothschild and His Zebras
                  </Link>
                </h3>
                <p className="article-excerpt">
                  The 2nd Lord Rothschild drove to Buckingham Palace in a
                  carriage pulled by zebras — and built one of history’s great
                  natural history collections.
                </p>
                <p className="article-meta">
                  Editorial Team <span className="sep">·</span> 15 Nov 2026{" "}
                  <span className="sep">·</span> 4 min read
                </p>
              </div>
            </article>
            <article className="card article-card">
              <figure>
                <Image
                  className="article-media"
                  src="/images/new-court.jpg"
                  alt="The modern New Court bank building in London"
                  width={330}
                  height={440}
                  loading="lazy"
                />
              </figure>
              <div className="article-body">
                <span className="badge badge--gold">Today</span>
                <h3>
                  <Link href="/knowledge-centre/from-the-judengasse-to-five-capitals">
                    The Family in the 21st Century
                  </Link>
                </h3>
                <p className="article-excerpt">
                  A rebuilt bank, a famous name, and the difference between a
                  dynasty’s reality and its reputation.
                </p>
                <p className="article-meta">
                  Editorial Team <span className="sep">·</span> 10 Nov 2026{" "}
                  <span className="sep">·</span> 8 min read
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ================= RECORD VS LEGEND ================= */}
      <section className="section section--tint" aria-labelledby="rvl-title">
        <div className="container">
          <div className="section-head">
            <p className="kicker">Myth vs Method</p>
            <h2 id="rvl-title">The Record vs The Legend</h2>
            <p className="lede">
              The Rothschild name attracts fables the way a magnet attracts
              iron. Here are three of the biggest — next to what the documents
              actually show.
            </p>
          </div>
          <div style={{ display: "grid", gap: "26px" }}>
            <div className="rvl-grid">
              <div className="rvl-card rvl-card--legend">
                <div className="rvl-head">
                  <svg
                    className="icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M12 8.5v5" />
                    <path d="M12 16.8v.01" />
                    <path d="M10.6 4.2 3.2 17.4a1.5 1.5 0 0 0 1.3 2.2h15a1.5 1.5 0 0 0 1.3-2.2L13.4 4.2a1.6 1.6 0 0 0-2.8 0z" />
                  </svg>
                  <h3>The Legend</h3>
                </div>
                <p>
                  Nathan Rothschild learned of the victory at Waterloo a day
                  early, crashed the London market by pretending defeat, then
                  bought everything cheap — the original insider coup.
                </p>
              </div>
              <div className="rvl-card rvl-card--record">
                <div className="rvl-head">
                  <svg
                    className="icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 3.5l6.8 2.6v5.2c0 4.1-2.8 7.3-6.8 9.4-4-2.1-6.8-5.3-6.8-9.4V6.1z" />
                    <path d="m9.2 11.8 2 2 3.6-3.8" />
                  </svg>
                  <h3>The Record</h3>
                </div>
                <p>
                  Nathan did receive the news early — and took it straight to
                  the government. His famous bond purchase came months later,
                  after the victory was public, as a considered bet on peace.
                  It paid roughly 40% over two years. The “market crash” story
                  was invented decades afterwards in an antisemitic pamphlet.
                </p>
                <p className="rvl-verdict">
                  <strong>Lesson:</strong> patience and information networks —
                  not secret plots — built the fortune. That is the version
                  worth studying.
                </p>
              </div>
            </div>

            <div className="rvl-grid">
              <div className="rvl-card rvl-card--legend">
                <div className="rvl-head">
                  <svg
                    className="icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M12 8.5v5" />
                    <path d="M12 16.8v.01" />
                    <path d="M10.6 4.2 3.2 17.4a1.5 1.5 0 0 0 1.3 2.2h15a1.5 1.5 0 0 0 1.3-2.2L13.4 4.2a1.6 1.6 0 0 0-2.8 0z" />
                  </svg>
                  <h3>The Legend</h3>
                </div>
                <p>
                  The family secretly owns the world’s central banks and
                  controls governments from behind the scenes.
                </p>
              </div>
              <div className="rvl-card rvl-card--record">
                <div className="rvl-head">
                  <svg
                    className="icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 3.5l6.8 2.6v5.2c0 4.1-2.8 7.3-6.8 9.4-4-2.1-6.8-5.3-6.8-9.4V6.1z" />
                    <path d="m9.2 11.8 2 2 3.6-3.8" />
                  </svg>
                  <h3>The Record</h3>
                </div>
                <p>
                  The five original houses were private banks — three
                  (Frankfurt, Vienna, Naples) closed in the 19th and 20th
                  centuries. Central banks are public institutions with
                  published governance. Rothschild & Co is a family-controlled
                  but completely visible advisory bank of ordinary corporate
                  scale.
                </p>
                <p className="rvl-verdict">
                  <strong>Lesson:</strong> when a claim can’t name its source,
                  distrust the claim. Demanding receipts is a habit worth more
                  than any conspiracy theory.
                </p>
              </div>
            </div>

            <div className="rvl-grid">
              <div className="rvl-card rvl-card--legend">
                <div className="rvl-head">
                  <svg
                    className="icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M12 8.5v5" />
                    <path d="M12 16.8v.01" />
                    <path d="M10.6 4.2 3.2 17.4a1.5 1.5 0 0 0 1.3 2.2h15a1.5 1.5 0 0 0 1.3-2.2L13.4 4.2a1.6 1.6 0 0 0-2.8 0z" />
                  </svg>
                  <h3>The Legend</h3>
                </div>
                <p>
                  The family’s wealth is “trillions” — invisible, inherited, and
                  untouchable, the fortune that never shrinks.
                </p>
              </div>
              <div className="rvl-card rvl-card--record">
                <div className="rvl-head">
                  <svg
                    className="icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 3.5l6.8 2.6v5.2c0 4.1-2.8 7.3-6.8 9.4-4-2.1-6.8-5.3-6.8-9.4V6.1z" />
                    <path d="m9.2 11.8 2 2 3.6-3.8" />
                  </svg>
                  <h3>The Record</h3>
                </div>
                <p>
                  The 19th-century fortune was the largest private one of its
                  age — then it was divided among many descendants, taxed,
                  seized in war, nationalised once, and partially rebuilt. The
                  family’s wealth today, while considerable, is spread across
                  many people and thoroughly public.
                </p>
                <p className="rvl-verdict">
                  <strong>Lesson:</strong> fortunes without structure rarely
                  last. What survives generations is governance — agreements,
                  education and habits. That is the teachable part.
                </p>
              </div>
            </div>
          </div>
          <p
            className="side-note"
            style={{ maxWidth: "68ch", marginTop: "2.5rem" }}
          >
            <strong>Sources & method.</strong> This archive draws on published
            scholarship (notably Niall Ferguson’s two-volume family history and
            the Rothschild Archive’s own records), contemporary documents and
            standard reference works. Myth boxes exist because the legends are
            still repeated today — separating them from the record is part of
            the education. Spotted an error?{" "}
            <Link className="link-inline" href="/contact">
              Tell us
            </Link>{" "}
            and we will correct it openly.
          </p>
        </div>
      </section>

      {/* ================= CONTINUE ================= */}
      <ContinueBand current="/historical-archive" tint />

      {/* ================= CTA ================= */}
      <section className="cta cta--from-tint on-dark" aria-labelledby="cta-title">
        <div className="container cta-inner">
          <p className="kicker kicker--center">Start the Conversation</p>
          <h2 id="cta-title">History Is Better in Conversation.</h2>
          <p className="lede">
            Ask us about a source, a story or an era — or tell us which topic
            the archive should open next.
          </p>
          <div className="cta-actions">
            <Link className="btn btn--primary btn--lg" href="/contact">
              Make an Enquiry
            </Link>
            <a
              className="btn btn--outline-light btn--lg"
              href={waLink(waMessages.archive)}
              target="_blank"
              rel="noopener"
            >
              <WhatsAppIcon />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
