/* ==========================================================================
   ARTICLES — typed content index (Phase 1 CMS)
   content/articles.tsx

   Re-exports everything the app imports from one place:
   - Types + helpers        → content/article-types.ts
   - Article cards          → content/article-cards.tsx
   - Full article bodies    → content/article-bodies/*.tsx (one file per
                              field group, imported below)

   The [slug] route renders from `articles`; adding an article = add a
   card (with slug) + a body entry. Cards without a slug link to their
   field page until the article body exists.
   ========================================================================== */

/* Types & helpers ---------------------------------------------------------- */
import type { Article } from "./article-types";
export type {
  ArticleImage,
  FieldKey,
  ArticleCard,
  ArticleSection,
  ArticleBlock,
  Article,
} from "./article-types";
export { fieldHrefs, fieldLabels, articleHref } from "./article-types";

/* Cards -------------------------------------------------------------------- */
export {
  featuredCard,
  archiveCards,
  financialCards,
  entrepreneurshipCards,
  personalCards,
  relatedCards,
  archiveTopicCards,
} from "./article-cards";

/* Bodies -------------------------------------------------------------------- */
import { archiveBodiesA } from "./article-bodies/archive-a";
import { archiveBodiesB } from "./article-bodies/archive-b";
import { archiveBodiesC } from "./article-bodies/archive-c";
import { financialBodiesA } from "./article-bodies/financial-a";
import { financialBodiesB } from "./article-bodies/financial-b";
import { entrepreneurshipBodiesA } from "./article-bodies/entrepreneurship-a";
import { entrepreneurshipBodiesB } from "./article-bodies/entrepreneurship-b";
import { personalBodiesA } from "./article-bodies/personal-a";
import { personalBodiesB } from "./article-bodies/personal-b";

/** Every published article, in reading order: the archive first (the
 *  family story), then the three practice fields module by module. */
export const articles = [
  ...archiveBodiesA,
  ...archiveBodiesB,
  ...archiveBodiesC,
  ...financialBodiesA,
  ...financialBodiesB,
  ...entrepreneurshipBodiesA,
  ...entrepreneurshipBodiesB,
  ...personalBodiesA,
  ...personalBodiesB,
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
