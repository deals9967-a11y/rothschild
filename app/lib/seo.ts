/* ==========================================================================
   SEO — one metadata builder for every route.
   app/lib/seo.ts

   buildMetadata() produces, for any page: unique title + description,
   an absolute canonical URL, Open Graph tags (WhatsApp/social sharing
   cards) and a Twitter summary card — all from site.url (the single
   NEXT_PUBLIC_SITE_URL value set in the hosting environment).
   ========================================================================== */

import type { Metadata } from "next";
import { site } from "@/content/site";

export const OG_IMAGE = "/images/og-default.jpg";

export function absoluteUrl(path: string): string {
  return new URL(path, site.url).toString();
}

/**
 * @param path  page path, e.g. "/financial-literacy" (root: "/")
 * @param type  "website" for hub pages, "article" for article routes
 * @param image optional per-page image path (defaults to the brand card)
 */
export function buildMetadata({
  title,
  description,
  path,
  type = "website",
  image,
  robots,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  image?: string;
  robots?: Metadata["robots"];
}): Metadata {
  const pageUrl = absoluteUrl(path);
  const imageUrl = absoluteUrl(image ?? OG_IMAGE);
  const fullTitle = title === site.name ? title : `${title} ${site.titleSuffix}`;

  return {
    title,
    description,
    alternates: { canonical: pageUrl },
    ...(robots ? { robots } : {}),
    openGraph: {
      title: fullTitle,
      description,
      url: pageUrl,
      siteName: site.name,
      type,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${site.name} — independent educational platform`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [imageUrl],
    },
  };
}
