import Link from "next/link";
import { Fragment } from "react";
import { site } from "@/content/site";
import { JsonLd } from "./JsonLd";

export type Crumb = { label: string; href?: string };

/**
 * Breadcrumb — the visible trail (same markup the mockups defined) plus
 * the matching BreadcrumbList structured data, so search engines show the
 * same trail in results.
 *
 * The last item without an href is the current page (aria-current).
 */
export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        {items.map((item, index) => (
          <Fragment key={`${item.label}-${index}`}>
            {index > 0 && <span className="crumb-sep">/</span>}
            {item.href ? (
              <Link href={item.href}>{item.label}</Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </Fragment>
        ))}
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.label,
            ...(item.href
              ? { item: new URL(item.href, site.url).toString() }
              : {}),
          })),
        }}
      />
    </>
  );
}
