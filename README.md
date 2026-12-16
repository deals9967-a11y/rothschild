# Rothschild Brotherhood — Website

The production site for the Rothschild Brotherhood educational platform
(historical research, financial literacy, entrepreneurship, leadership and
personal development). Built from the approved mockups in `design/` (see
`design/README.md` for the design inventory and `design/CREDITS.md` for the
image licence record).

**Stack**: Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4
· pnpm

## Getting started

```bash
pnpm install
bash scripts/fetch-images.sh   # one-time: self-host every image (licence record: design/CREDITS.md)
pnpm dev                       # http://localhost:3000
```

```bash
pnpm build && pnpm start       # production build
pnpm lint
```

## Project structure

```
app/
├── layout.tsx            # shell: self-hosted fonts (next/font), header, footer,
│                        #   WhatsApp float, mobile action bar, cookie banner
├── page.tsx             # Home
├── styles/              # the approved design CSS, ported 1:1 (design/assets/css)
├── components/           # SiteHeader, SiteFooter, MobileNav, CookieBanner,
│                        #   WhatsAppFloat, MobileActionBar, ContinueBand, …
├── lib/consent.ts       # cookie-consent storage (GA4 Consent Mode hooks in later)
├── about/ community/ contact/ thank-you/ transparency/
├── historical-archive/  # timeline, key figures, record vs legend
├── knowledge-centre/    # library hub + [slug] article route
├── financial-literacy/ entrepreneurship/ personal-development/
└── privacy/ terms/ refund/ disclaimer/ cookies/     # legal pages
content/
├── site.ts              # navigation, footer, WhatsApp channel, reading chain
└── articles.tsx         # article cards + full article bodies (typed content)
public/images/           # self-hosted images (scripts/fetch-images.sh)
scripts/fetch-images.sh  # downloads/refreshes every image asset
```

## Content editing (Phase 1 CMS)

All content lives in **typed content files** — no component changes needed:

- `content/site.ts` — navigation, footer links, the WhatsApp number and
  per-context pre-filled messages, the independence statement.
- `content/articles.tsx` — article cards (per field) and full article bodies;
  the `/knowledge-centre/[slug]` route and the hub render from here.
  Adding an article: add a card with `slug` + an entry in `articles`.

## Placeholders pending client input (do not launch without)

- `site.whatsappNumber` — `0000000000` until the client's number arrives
  (one value updates every WhatsApp link site-wide).
- Author shown as "Editorial Team" (real author name pending).
- Contact form `action` points at `/thank-you` until the connection phase
  wires the real enquiry endpoint (see the comment in `app/contact/page.tsx`).

## Connection phase (next step — intentionally not in this branch)

Responsive QA pass, HTTPS/deploy, sitemap + robots.txt + llms.txt, GA4 with
Consent Mode v2 (gate on `app/lib/consent.ts`), the live form endpoint,
self-hosted OG images, metadata polish.
