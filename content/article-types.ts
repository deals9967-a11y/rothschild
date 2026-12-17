/* ==========================================================================
   ARTICLE TYPES — content/article-types.ts

   Shared types for the Knowledge Centre content files: article cards,
   full articles and the body-block model the [slug] route renders.
   Split from content/articles.tsx so card files and body files can import
   the types without cycles.
   ========================================================================== */
import type { ReactNode } from "react";

export type ArticleImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type FieldKey =
  | "archive"
  | "financial"
  | "entrepreneurship"
  | "personal";

export const fieldHrefs: Record<FieldKey, string> = {
  archive: "/historical-archive",
  financial: "/financial-literacy",
  entrepreneurship: "/entrepreneurship",
  personal: "/personal-development",
};

export const fieldLabels: Record<FieldKey, string> = {
  archive: "Historical Archive",
  financial: "Financial Literacy",
  entrepreneurship: "Entrepreneurship",
  personal: "Personal Development",
};

export type ArticleCard = {
  /** Set when a full article page exists — the card then links to it. */
  slug?: string;
  field: FieldKey;
  fieldLabel: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  image: ArticleImage;
};

/** Where an article card points: the article route, or its field page. */
export function articleHref(card: Pick<ArticleCard, "slug" | "field">): string {
  return card.slug ? `/knowledge-centre/${card.slug}` : fieldHrefs[card.field];
}

export type ArticleSection = {
  /** Anchor id used by the side-nav and the h2. */
  id: string;
  num: string;
  title: string;
};

export type ArticleBlock =
  | { kind: "p"; lead?: boolean; children: ReactNode }
  | { kind: "h2"; id: string; children: ReactNode }
  | { kind: "ul"; items: ReactNode[] }
  | { kind: "figure"; image: ArticleImage; caption: ReactNode }
  | { kind: "quote"; children: ReactNode; cite: string };

export type Article = {
  slug: string;
  /** Which field of study the article belongs to — drives the breadcrumb,
   * the related-section heading and the field link on the article page. */
  field: FieldKey;
  /** Kicker above the title. */
  kicker: string;
  title: string;
  /** Short name for the breadcrumb. */
  shortTitle: string;
  lede: string;
  description: string; // meta description
  byline: { author: string; date: string; readTime: string };
  /** ISO date (YYYY-MM-DD) for structured data — the visible date stays
   * in byline.date. */
  publishedAt?: string;
  heroImage: ArticleImage;
  heroCaption: ReactNode;
  sections: ArticleSection[];
  body: ArticleBlock[];
  tags: string[];
  /** Article-specific WhatsApp message (Ask About This Article). */
  waMessage: string;
  /** Side note in the article rail — sources, credits, caveats. */
  sourcesNote: ReactNode;
  related: ArticleCard[];
  continue: {
    prev: { href: string; label: string; description: string };
    next: { href: string; label: string; description: string };
  };
};
