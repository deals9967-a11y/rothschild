import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ContinueBand } from "@/app/components/ContinueBand";
import { ArticleCard } from "@/app/components/ArticleCard";
import { WhatsAppIcon } from "@/app/components/icons";
import {
  articles,
  getArticle,
  type Article,
  type ArticleBlock,
} from "@/content/articles";
import { waLink } from "@/content/site";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return {
    title: article.shortTitle,
    description: article.description,
  };
}

/** Render one typed body block with the article-page DOM. */
function Block({ block }: { block: ArticleBlock }) {
  switch (block.kind) {
    case "p":
      return block.lead ? (
        <p className="prose-lead">{block.children}</p>
      ) : (
        <p>{block.children}</p>
      );
    case "h2":
      return <h2 id={block.id}>{block.children}</h2>;
    case "ul":
      return (
        <ul>
          {block.items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      );
    case "figure":
      return (
        <figure className="figure">
          <Image
            src={block.image.src}
            alt={block.image.alt}
            width={block.image.width}
            height={block.image.height}
            loading="lazy"
          />
          <figcaption>{block.caption}</figcaption>
        </figure>
      );
    case "quote":
      return (
        <blockquote className="pull-quote">
          {block.children}
          <cite>{block.cite}</cite>
        </blockquote>
      );
  }
}

async function ArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article: Article | undefined = getArticle(slug);
  if (!article) notFound();

  return (
    <>
      {/* ================= ARTICLE HERO ================= */}
      <section className="page-hero page-hero--media">
        <div className="container page-hero-inner">
          <div>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span className="crumb-sep">/</span>
              <Link href="/knowledge-centre">Knowledge Centre</Link>
              <span className="crumb-sep">/</span>
              <Link href="/historical-archive">Historical Archive</Link>
              <span className="crumb-sep">/</span>
              <span aria-current="page">{article.shortTitle}</span>
            </nav>
            <p className="kicker">{article.kicker}</p>
            <h1>{article.title}</h1>
            <p className="lede">{article.lede}</p>
            <p
              className="article-meta"
              style={{
                borderTop: 0,
                paddingTop: 0,
                color: "rgba(247,243,232,.72)",
                marginTop: "18px",
              }}
            >
              By {article.byline.author} <span className="sep">·</span>{" "}
              {article.byline.date} <span className="sep">·</span>{" "}
              {article.byline.readTime}
            </p>
            <div className="page-hero-actions">
              <a
                className="btn btn--outline-light btn--lg"
                href={waLink(article.waMessage)}
                target="_blank"
                rel="noopener"
              >
                <WhatsAppIcon />
                Ask About This Article
              </a>
            </div>
          </div>
          <figure className="page-hero-media">
            <Image
              src={article.heroImage.src}
              alt={article.heroImage.alt}
              width={article.heroImage.width}
              height={article.heroImage.height}
              loading="lazy"
            />
            <figcaption>{article.heroCaption}</figcaption>
          </figure>
        </div>
      </section>

      {/* ================= ARTICLE BODY ================= */}
      <section className="section bridge-from-dark" aria-label="Article body">
        <div className="container content-grid">
          <aside>
            <nav className="side-nav" aria-label="On this page">
              <p className="side-nav-title">On this page</p>
              {article.sections.map((section) => (
                <a key={section.id} href={`#${section.id}`}>
                  <span className="side-num">{section.num}</span>
                  {section.title}
                </a>
              ))}
            </nav>
            <p className="side-note">
              <strong>Sources.</strong> This article draws on Niall Ferguson’s{" "}
              <em>The House of Rothschild</em>, the Rothschild Archive’s
              published records and standard reference works. Images via
              Wikimedia Commons.
            </p>
          </aside>

          <article className="prose prose--drop-cap">
            {article.body.map((block, index) => (
              <Block key={index} block={block} />
            ))}

            <footer className="article-footer">
              <ul className="tag-list">
                {article.tags.map((tag) => (
                  <li key={tag} className="tag">
                    {tag}
                  </li>
                ))}
              </ul>
              <a
                className="link-arrow"
                href={waLink(article.waMessage)}
                target="_blank"
                rel="noopener"
              >
                Discuss on WhatsApp
              </a>
            </footer>
          </article>
        </div>
      </section>

      {/* ================= RELATED ================= */}
      <section className="section section--tint" aria-labelledby="related-title">
        <div className="container">
          <div className="articles-head">
            <div className="section-head">
              <p className="kicker">Keep Reading</p>
              <h2 id="related-title">Related from the Archive</h2>
            </div>
            <Link className="link-arrow" href="/historical-archive">
              All archive topics
            </Link>
          </div>
          <div className="articles-grid">
            {article.related.map((card) => (
              <ArticleCard key={card.title} card={card} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= CONTINUE ================= */}
      <ContinueBand
        tint
        prev={article.continue.prev}
        next={article.continue.next}
      />
    </>
  );
}

function ArticleFallback() {
  return (
    <>
      <section className="page-hero page-hero--media">
        <div className="container page-hero-inner">
          <div>
            <p className="kicker">Knowledge Centre</p>
            <h1>Loading article</h1>
          </div>
        </div>
      </section>
      <section className="section bridge-from-dark">
        <div className="container content-grid">
          <p className="prose-lead" role="status">
            Loading article content…
          </p>
        </div>
      </section>
    </>
  );
}

export default function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main id="main">
      <Suspense fallback={<ArticleFallback />}>
        <ArticleContent params={params} />
      </Suspense>
    </main>
  );
}
