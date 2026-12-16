import Link from "next/link";
import { readingChain } from "@/content/site";
import { ArrowLeftIcon, ArrowRightIcon } from "./icons";

type PnTarget = {
  href: string;
  label: string;
  description: string;
};

/** Canonical one-line descriptions used by the Continue band (design round 2). */
const pageDescriptions: Record<string, string> = {
  "/": "The starting point — who we are and how to take part.",
  "/knowledge-centre": "The library: every article, four fields of study.",
  "/historical-archive":
    "The family's documented story — timeline, key figures, myth vs record.",
  "/financial-literacy":
    "Money explained plainly — budgeting, assets, compounding, risk.",
  "/entrepreneurship": "How working businesses are actually built and run.",
  "/personal-development":
    "Discipline, character and the habits that compound.",
  "/community": "How members meet, discuss and learn together.",
  "/programmes": "Structured learning: paths, sessions and events.",
  "/contact": "Make an enquiry — clearly and without pressure.",
};

/**
 * Continue band — previous / up next, walking the site's reading chain.
 * With `current`, prev/next are derived from the chain; `prev`/`next`
 * override for pages outside the chain (About, articles).
 */
export function ContinueBand({
  current,
  prev,
  next,
  tint = false,
}: {
  current?: string;
  prev?: PnTarget;
  next?: PnTarget;
  tint?: boolean;
}) {
  let prevTarget = prev;
  let nextTarget = next;

  if (current && (!prev || !next)) {
    const index = readingChain.findIndex((page) => page.href === current);
    if (index > 0 && !prevTarget) {
      const page = readingChain[index - 1];
      prevTarget = {
        href: page.href,
        label: page.label,
        description:
          pageDescriptions[page.href] ?? "Continue your visit.",
      };
    }
    if (index >= 0 && index < readingChain.length - 1 && !nextTarget) {
      const page = readingChain[index + 1];
      nextTarget = {
        href: page.href,
        label: page.label,
        description:
          pageDescriptions[page.href] ?? "Continue your visit.",
      };
    }
  }

  if (!prevTarget && !nextTarget) return null;

  return (
    <nav
      className={`section page-next${tint ? " section--tint" : ""}`}
      aria-label="Continue exploring"
    >
      <div className="container page-next-inner">
        {prevTarget ? (
          <Link className="pn pn--prev" href={prevTarget.href}>
            <span className="pn-kicker">Previous</span>
            <span className="pn-title">
              <ArrowLeftIcon /> {prevTarget.label}
            </span>
            <span className="pn-desc">{prevTarget.description}</span>
          </Link>
        ) : (
          <span className="pn pn--ghost" aria-hidden="true" />
        )}
        {nextTarget ? (
          <Link className="pn pn--next" href={nextTarget.href}>
            <span className="pn-kicker">Up next</span>
            <span className="pn-title">
              {nextTarget.label} <ArrowRightIcon />
            </span>
            <span className="pn-desc">{nextTarget.description}</span>
          </Link>
        ) : (
          <span className="pn pn--ghost" aria-hidden="true" />
        )}
      </div>
    </nav>
  );
}
