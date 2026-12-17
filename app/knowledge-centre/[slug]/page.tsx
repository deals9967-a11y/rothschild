import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Breadcrumb } from "@/app/components/Breadcrumb";
import { ArticleReadTracker } from "@/app/components/ArticleReadTracker";
import { ContinueBand } from "@/app/components/ContinueBand";
import { ArticleCard } from "@/app/components/ArticleCard";
import { JsonLd } from "@/app/components/JsonLd";
import { WhatsAppIcon } from "@/app/components/icons";
import { buildMetadata } from "@/app/lib/seo";
import {
  articles,
  getArticle,
  fieldHrefs,
  fieldLabels,
  type Article,
  type ArticleBlock,
} from "@/content/articles";
import { site, waLink } from "@/content/site";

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
  return buildMetadata({
    title: article.shortTitle,
    description: article.description,
    path: `/knowledge-centre/${article.slug}`,
    type: "article",
    image: article.heroImage.src,
  });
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

  const pageUrl = new URL(`/knowledge-centre/${article.slug}`, site.url).toString();
  const fieldHref = fieldHrefs[article.field];
  const fieldLabel = fieldLabels[article.field];

  return (
    <>
      {/* Article structured data — headline, author, dates, hero image */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.description,
          image: new URL(article.heroImage.src, site.url).toString(),
          mainEntityOfPage: pageUrl,
          author: {
            "@type": "Organization",
            name: article.byline.author,
            url: site.url,
          },
          publisher: {
            "@type": "Organization",
            name: site.name,
            logo: {
              "@type": "ImageObject",
              url: new URL("/images/brand-mark.png", site.url).toString(),
            },
          },
          ...(article.publishedAt
            ? {
                datePublished: article.publishedAt,
                dateModified: article.publishedAt,
              }
            : {}),
        }}
      />
      <ArticleReadTracker slug={article.slug} />
      {/* ================= ARTICLE HERO ================= */}
      <section className="page-hero page-hero--media">
        <div className="container page-hero-inner">
          <div>
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "Knowledge Centre", href: "/knowledge-centre" },
                { label: fieldLabel, href: fieldHref },
                { label: article.shortTitle },
              ]}
            />
            <p className="kicker">{article.kicker}</p>
            <h1>{article.title}</h1>
            <p className="lede">{article.lede}</p>
            <p className="article-meta article-meta--hero">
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
            <p className="side-note">{article.sourcesNote}</p>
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
              <h2 id="related-title">
                {article.field === "archive"
                  ? "Related from the Archive"
                  : `More from ${fieldLabel}`}
              </h2>
            </div>
            <Link className="link-arrow" href={fieldHref}>
              {article.field === "archive" ? "All archive topics" : "Explore the field"}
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
