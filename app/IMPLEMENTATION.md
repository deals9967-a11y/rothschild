# Implementation Guide — mockups → Next.js pages

This guide documents every convention already established on the
`feat/nextjs-implementation` branch. Follow it exactly so all pages look and
behave identically. Read it fully before writing any page.

## Source of truth

- **Design**: `design/<page>.html` + `design/assets/css/*.css` (already
  ported to `app/styles/` — do not modify the CSS).
- **Behaviour**: `design/assets/js/ui.js` behaviours are now React components
  (already built — see below).
- The mockups are approved by the client: **content, wording, class names and
  DOM structure must be carried over 1:1.** Do not redesign, reword or
  "improve" content. Fix only what is clearly a mockup artefact (see
  "Link mapping" and "Placeholders").

## File layout

```
app/
├── layout.tsx              # root: fonts, header, footer, WhatsApp, cookie banner (done)
├── page.tsx                # Home (done — reference example)
├── globals.css             # imports tailwind + design-system.css + pages.css (done)
├── styles/                 # ported design CSS (do not edit)
├── components/             # shared components (done — APIs below)
├── lib/consent.ts          # cookie consent storage (done)
├── about/page.tsx
├── historical-archive/page.tsx
├── knowledge-centre/page.tsx
├── knowledge-centre/[slug]/page.tsx     # article template route
├── financial-literacy/page.tsx
├── entrepreneurship/page.tsx
├── personal-development/page.tsx
├── community/page.tsx
├── programmes/page.tsx
├── contact/page.tsx
├── thank-you/page.tsx
├── transparency/page.tsx
├── privacy/page.tsx … (terms, refund, disclaimer, cookies)
└── content/
    ├── site.ts             # nav, footer, WhatsApp, reading chain (do not edit)
    └── articles.ts         # article content (typed) — created for the article route
public/images/              # self-hosted images (see mapping below)
scripts/fetch-images.sh     # downloads all images (run once)
```

## Shared component APIs

All in `app/components/`. Import server components freely; client components
are marked.

```tsx
import { ContinueBand } from "@/app/components/ContinueBand";
// Prev/up-next band. Most pages just pass the current route:
<ContinueBand current="/historical-archive" />
// Pages outside the chain (About, articles) pass explicit targets:
<ContinueBand
  prev={{ href: "/knowledge-centre", label: "Knowledge Centre", description: "…" }}
  next={{ href: "/historical-archive", label: "…", description: "…" }}
/>
// `tint` adds the alternate background used on the article page.

import { WhatsAppIcon } from "@/app/components/icons";   // <WhatsAppIcon /> inside gold/outline buttons
// ArrowLeftIcon / ArrowRightIcon are used by ContinueBand already.

import { waLink, waMessages } from "@/content/site";
<a className="btn btn--outline-light btn--lg" href={waLink(waMessages.programmes)} target="_blank" rel="noopener">
  <WhatsAppIcon /> Chat on WhatsApp
</a>
// Shell elements (header CTA, hero, footer, wa-float, mobile bar) use waLink() with NO argument.
// Page-specific CTAs use the message that page's mockup uses — copy it exactly from the mockup href.
```

Already in the root layout (do NOT add again): `SiteHeader`, `SiteFooter`,
`WhatsAppFloat`, `MobileActionBar`, `CookieBanner`, skip link.

## Page skeleton

Every page renders its own `<main id="main">` (the skip link targets it):

```tsx
import type { Metadata } from "next";
import { ContinueBand } from "@/app/components/ContinueBand";

export const metadata: Metadata = {
  title: "<Page> — Rothschild Brotherhood",   // copy <title> from the mockup
  description: "<meta description text>",     // copy from the mockup
};

export default function SomePage() {
  return (
    <main id="main">
      {/* page hero … sections … */}
      <ContinueBand current="/some-page" />
      {/* closing CTA … */}
    </main>
  );
}
```

- Home has **no** Continue band; Contact and Thank-you have **none**; legal
  pages have **none**. About and the article pass explicit prev/next (see the
  mockup's page-next block).
- Every inner page ends with the dark closing CTA section (`.cta.on-dark`)
  exactly as in its mockup.

## Links

Mockup `foo.html` → route href:

| Mockup | Route |
|---|---|
| `home.html` | `/` |
| `about.html` | `/about` |
| `historical-archive.html` | `/historical-archive` |
| `knowledge-centre.html` | `/knowledge-centre` |
| `article.html` | `/knowledge-centre/from-the-judengasse-to-five-capitals` |
| `financial-literacy.html` | `/financial-literacy` |
| `entrepreneurship.html` | `/entrepreneurship` |
| `personal-development.html` | `/personal-development` |
| `community.html` | `/community` |
| `programmes.html` | `/programmes` |
| `contact.html` | `/contact` |
| `thank-you.html` | `/thank-you` |
| `transparency.html` | `/transparency` |
| `privacy.html` | `/privacy` |
| `terms.html` | `/terms` |
| `refund.html` | `/refund` |
| `disclaimer.html` | `/disclaimer` |
| `cookies.html` | `/cookies` |

Internal links: `import Link from "next/link"` and use `<Link href="…">`.
External links (`wa.me`, external sources in credits) stay `<a target="_blank" rel="noopener">`.

## Images

All mockup images are **self-hosted** — never use the mockup URLs. Use
`next/image` (`import Image from "next/image"`), keep the mockup's
`width`/`height` attributes and `alt` text, add `loading="lazy"` where the
mockup has it (except hero: `priority` + `fill` + `sizes="100vw"`, see Home).

URL mapping (mockup URL contains → `/images/<file>`):

| Mockup URL fragment | Local file |
|---|---|
| `Kloster_Wiblingen_Bibliothekssaal` | `/images/wiblingen-library-hall.jpg` |
| `Mayer_Amschel_Rothschild.jpg` | `/images/mayer-amschel-rothschild.jpg` |
| `Great_coat_of_arms` | `/images/rothschild-coat-of-arms.png` |
| `Frankfurt_Taunusbahnhof_1850` | `/images/frankfurt-taunusbahnhof-1850.jpg` |
| `Waddesdon_Manor_north_west` | `/images/waddesdon-manor.jpg` |
| `Haus_der_Rothschilds_in_der_Frankfurter_Judengasse` | `/images/judengasse-house.jpg` |
| `Moritz_Daniel_Oppenheim` | `/images/elector-hesse-treasure.jpg` |
| `Nathan_Mayer_de_Rothschild` (`250px-`) | `/images/nathan-mayer-rothschild-250.jpg` |
| `Nathan_Mayer_de_Rothschild` (`500px-`) | `/images/nathan-mayer-rothschild-500.jpg` |
| `Château_Lafite-Rothschild` | `/images/chateau-lafite.jpg` |
| `Lionel_de_Rothschild_HOC` | `/images/lionel-rothschild.jpg` |
| `WalterRothschildWithZebras` | `/images/walter-rothschild-zebras.jpg` |
| `New_Court_Rothschild_Building` | `/images/new-court.jpg` |
| `KnessetBuildingNov152022` | `/images/knesset.jpg` |
| `Red_Drawing_Room_at_Waddesdon` | `/images/waddesdon-red-drawing-room.jpg` |
| `James_de_Rothschild_(1792-1868)` | `/images/james-de-rothschild.jpg` |
| `Edmond_James_de_Rothschild` | `/images/edmond-james-de-rothschild.jpg` |
| `Walter_Rothschild,_2nd_Baron` | `/images/walter-2nd-baron-rothschild.jpg` |
| `Jacob_Rothschild_Amana` | `/images/jacob-rothschild.jpg` |
| `photo-1460925895917-afdab827c52f` | `/images/unsplash-1460925895917-afdab827c52f.jpg` |
| `photo-1522071820081-009f0129c71c` | `/images/unsplash-1522071820081-009f0129c71c.jpg` |
| `photo-1554224155-6726b3ff858f` | `/images/unsplash-1554224155-6726b3ff858f.jpg` |
| `photo-1579621970563-ebec7560ff3e` | `/images/unsplash-1579621970563-ebec7560ff3e.jpg` |
| `photo-1454165804606-c3d57bc86b40` | `/images/unsplash-1454165804606-c3d57bc86b40.jpg` |
| `photo-1517048676732-d65bc937f952` | `/images/unsplash-1517048676732-d65bc937f952.jpg` |
| `photo-1495474472287-4d71bcdd2085` | `/images/unsplash-1495474472287-4d71bcdd2085.jpg` |
| `photo-1450101499163-c8848c66ca85` | `/images/unsplash-1450101499163-c8848c66ca85.jpg` |
| `photo-1529156069898-49953e39b3ac` | `/images/unsplash-1529156069898-49953e39b3ac.jpg` |
| `photo-1434030216411-0b793f4b4173` | `/images/unsplash-1434030216411-0b793f4b4173.jpg` |
| `photo-1461749280684-dccba630e2f6` | `/images/unsplash-1461749280684-dccba630e2f6.jpg` |
| `photo-1516534775068-ba3e7458af70` | `/images/unsplash-1516534775068-ba3e7458af70.jpg` |

`fetchpriority="high"` on a page hero becomes `priority` on `next/image`
(use `fill` + `sizes="100vw"` for background-style heroes — see `app/page.tsx`).

## Conventions (strict)

1. **Class names and DOM structure** mirror the mockup exactly — the ported
   CSS depends on them. Keep nesting identical (e.g. `figure.era-media > img`,
   `div.card.pillar-card > .pillar-top + h3 + p + a.link-arrow`).
2. **Typography characters**: keep the exact typographic characters from the
   mockup (’ — – &amp;). JSX: use `&amp;` as `&` inside JSX text, real — – ’
   characters are fine in strings.
3. **FAQ accordions** are native `<details>/<summary>` — server components,
   no JS needed. Copy the structure from the mockup (`div.faq > details >
   summary.faq-q + div.faq-answer`).
4. **Placeholders that stay** (tracked in `design/CREDITS.md`): WhatsApp
   number (`waLink()` handles it), author "Editorial Team". **Never** invent
   an email address, phone number or postal address — if the mockup shows
   none, the page shows none.
5. **No Next.js scaffolding classes** (no Tailwind utilities for layout).
   The design CSS owns all styling — JSX only sets the mockup's classes.
   Inline `style` attributes from the mockup (e.g. `style="padding-top:0"`)
   are carried over as JSX `style` objects.
6. **Self-closing / void tags**: `<img>` becomes `<Image … />`;
   `<br>`/`<hr>` become `<br />`/`<hr />`.
7. Server components by default. `"use client"` ONLY where interactivity is
   required (contact form). Everything else stays server-rendered.
8. Accessibility from the mockup is preserved: `aria-label`, `aria-hidden`,
   `sr-only` (Tailwind provides the class), `role` attributes, focusable
   controls.
9. Do not touch: `app/layout.tsx`, `app/globals.css`, `app/styles/`,
   `app/components/*`, `content/site.ts`, `next.config.ts`.
10. Do not run `pnpm build`/`pnpm dev` — the coordinator builds centrally.

## Continue band descriptions (canonical)

When the band's target is in the chain, `ContinueBand` fills descriptions
automatically from the page map. Pass `current` and it resolves prev/next
from the site reading chain:
Home → Knowledge Centre → Historical Archive → Financial Literacy →
Entrepreneurship → Personal Development → Community → Programmes → Contact.

Check the mockup's `page-next` block: if it uses the canonical descriptions,
`<ContinueBand current="…" />` is enough; if it differs (About, article),
pass explicit `prev`/`next` copying the mockup text.
