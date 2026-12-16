import Image from "next/image";
import Link from "next/link";
import {
  articleHref,
  type ArticleCard as ArticleCardData,
} from "@/content/articles";

/**
 * Article card — used by the Knowledge Centre hub, the article page's
 * "related" grid and anywhere article teasers appear.
 * Links to the article route when the card has a slug, otherwise to its
 * field page (cards link somewhere real at all times).
 */
export function ArticleCard({ card }: { card: ArticleCardData }) {
  return (
    <article className="card article-card">
      <figure>
        <Image
          className="article-media"
          src={card.image.src}
          alt={card.image.alt}
          width={card.image.width}
          height={card.image.height}
          loading="lazy"
        />
      </figure>
      <div className="article-body">
        <span className="badge badge--gold">{card.fieldLabel}</span>
        <h3>
          <Link href={articleHref(card)}>{card.title}</Link>
        </h3>
        <p className="article-excerpt">{card.excerpt}</p>
        <p className="article-meta">
          {card.author} <span className="sep">·</span> {card.date}{" "}
          <span className="sep">·</span> {card.readTime}
        </p>
      </div>
    </article>
  );
}
