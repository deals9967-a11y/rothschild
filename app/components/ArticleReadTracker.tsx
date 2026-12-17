"use client";

import { useEffect } from "react";
import { trackArticleRead } from "@/app/lib/analytics";

/**
 * Fires `article_read_75` once, when the visitor has scrolled three
 * quarters of the article. Renders nothing.
 */
export function ArticleReadTracker({ slug }: { slug: string }) {
  useEffect(() => {
    let fired = false;

    const onScroll = () => {
      if (fired) return;
      const doc = document.documentElement;
      const progress = (window.scrollY + window.innerHeight) / doc.scrollHeight;
      if (progress >= 0.75) {
        fired = true;
        trackArticleRead(slug);
        window.removeEventListener("scroll", onScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [slug]);

  return null;
}
