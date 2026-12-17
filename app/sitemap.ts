import type { MetadataRoute } from "next";
import { articles } from "@/content/articles";
import { site } from "@/content/site";

/* Generated at build time from the route list + article slugs — adding an
   article to content/articles.tsx adds it to the sitemap automatically. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const routes: MetadataRoute.Sitemap = [
    { url: site.url, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/knowledge-centre`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/historical-archive`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/financial-literacy`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/entrepreneurship`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/personal-development`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/community`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/programmes`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/about`, lastModified, changeFrequency: "yearly", priority: 0.6 },
    { url: `${site.url}/transparency`, lastModified, changeFrequency: "yearly", priority: 0.5 },
    { url: `${site.url}/contact`, lastModified, changeFrequency: "yearly", priority: 0.7 },
    // Legal pages — linked in the footer, indexed for name searches
    { url: `${site.url}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/terms`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/refund`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/disclaimer`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/cookies`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];

  const articleRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${site.url}/knowledge-centre/${article.slug}`,
    lastModified: article.publishedAt ? new Date(article.publishedAt) : lastModified,
    changeFrequency: "yearly",
    priority: 0.8,
  }));

  return [...routes, ...articleRoutes];
}
