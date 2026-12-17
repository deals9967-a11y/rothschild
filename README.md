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

Copy `.env.example` to see the environment variables (site URL, GA4, Resend).
Everything is optional in development — with none set, the site runs fully,
analytics stays off, and the contact form shows its WhatsApp fallback.

## Project structure

```
app/
├── layout.tsx            # shell: self-hosted local fonts (app/fonts), theme boot
│                        #   script, header, footer, WhatsApp float, mobile action
│                        #   bar, cookie banner, GA4 (consent-gated), Organization
│                        #   + WebSite structured data
├── page.tsx             # Home
├── sitemap.ts           # /sitemap.xml — generated from routes + articles
├── robots.ts            # /robots.txt
├── llms.txt/route.ts    # /llms.txt — site inventory for AI assistants
├── not-found.tsx        # branded 404
├── styles/              # the approved design CSS + theme.css (white theme)
├── components/           # SiteHeader, SiteFooter, MobileNav, CookieBanner,
│                        #   WhatsAppFloat, MobileActionBar, ContinueBand,
│                        #   ThemeToggle, Breadcrumb (+ JSON-LD), GA4, …
├── lib/consent.ts       # cookie-consent storage → gates GA4 (Consent Mode v2)
├── lib/analytics.ts     # GA4 loader + whatsapp_click / form / read events
├── lib/seo.ts           # buildMetadata: canonical + OG + Twitter, one helper
├── lib/theme.ts         # dark / white theme storage (toggle in header+drawer)
├── fonts/               # vendored variable fonts (latin subset, no CDN)
├── about/ community/ contact/ thank-you/ transparency/
├── historical-archive/  # timeline, key figures, record vs legend
├── knowledge-centre/    # library hub + [slug] article route (Article JSON-LD)
├── financial-literacy/ entrepreneurship/ personal-development/
└── privacy/ terms/ refund/ disclaimer/ cookies/     # legal pages
content/
├── site.ts              # navigation, footer, WhatsApp number + per-context
│                        #   messages, theme default, independence statement
└── articles.tsx         # article cards + full article bodies (typed content)
app/contact/
├── actions.ts           # server action: zod validation, honeypot, time trap
├── email.ts             # Resend delivery + branded template (origin in subject)
├── ContactForm.tsx      # inline errors, pending state, origin tracking
└── state.ts             # shared form state (plain module, not "use server")
public/images/           # self-hosted images + og-default.jpg + brand-mark.png
scripts/fetch-images.sh  # downloads/refreshes every image asset
scripts/generate-og.py   # regenerates the OG card + brand mark
```

## Themes

Two themes ship: **dark** (default — the approved editorial design) and
**light** (the white theme). Visitors switch via the header button (or the
mobile drawer); the choice persists per browser and applies before first
paint (no flash). To make white the default, change `defaultTheme` to
`"light"` in `content/site.ts` — one line.

## Content editing (Phase 1 CMS)

All content lives in **typed content files** — no component changes needed:

- `content/site.ts` — navigation, footer links, the WhatsApp number and
  per-context pre-filled messages, the theme default, the independence
  statement.
- `content/articles.tsx` — article cards (per field) and full article bodies;
  the `/knowledge-centre/[slug]` route, the sitemap and llms.txt render
  from here. Adding an article: add a card with `slug` + an entry in
  `articles` (with `publishedAt` for structured data).

## Placeholders pending client input (do not launch without)

- `NEXT_PUBLIC_SITE_URL` — still the placeholder domain until the production
  domain is confirmed; set it in the hosting dashboard and every canonical,
  sitemap, OG and structured-data URL follows.
- Author shown as "the Editorial Team" (real author name pending).
- Contact form delivery needs `RESEND_API_KEY` (see `.env.example`); until
  it is set the form shows its WhatsApp fallback and nothing is lost.

## Go-live checklist (the console-side steps)

See **GO-LIVE-GUIDE.md** (delivered with this branch) for the step-by-step:
Vercel deploy + domain, Resend key + DNS, GA4 property, Search Console
verification + sitemap submission, and the final QA pass.
