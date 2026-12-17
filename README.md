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

Copy `example.env` to see the environment variables (site URL, GA4, Resend).
Everything is optional in development — with none set, the site runs fully,
analytics stays off, and the contact form shows its WhatsApp fallback.

## Project structure

```
app/
├── layout.tsx            # shell: self-hosted local fonts (app/fonts), header,
│                        #   footer, WhatsApp float, mobile action bar,
│                        #   cookie banner, GA4 (consent-gated), Organization
│                        #   + WebSite structured data
├── page.tsx             # Home
├── proxy.ts             # route protection for /admin (Next.js 16 proxy:
│                        #   signed session cookie → redirect / 401)
├── sitemap.ts           # /sitemap.xml — generated from routes + articles
├── robots.ts            # /robots.txt (disallows /api/ + /admin)
├── llms.txt/route.ts    # /llms.txt — site inventory for AI assistants
├── not-found.tsx        # branded 404
├── styles/              # the approved design CSS
├── components/           # SiteHeader, SiteFooter, MobileNav, CookieBanner,
│                        #   WhatsAppFloat, MobileActionBar, ContinueBand,
│                        #   Breadcrumb (+ JSON-LD), GA4, …
├── lib/consent.ts       # cookie-consent storage → gates GA4 (Consent Mode v2)
├── lib/analytics.ts     # GA4 loader + whatsapp_click / form / read events
├── lib/seo.ts           # buildMetadata: canonical + OG + Twitter, one helper
├── lib/admin-session.ts # signed session tokens (Web Crypto HMAC-SHA256)
├── lib/ga4.ts           # GA4 Data API client (service account, read-only)
├── lib/admin-analytics.ts # assembles every dashboard report + cache
├── fonts/               # vendored variable fonts (latin subset, no CDN)
├── admin/               # private owner dashboard: login + analytics view
│   ├── login/            #   server action login, rate-limited, session cookie
│   ├── page.tsx          #   /admin — KPIs, charts, tables (noindex)
│   ├── Dashboard.tsx     #   client dashboard (SVG charts, palette-matched)
│   └── admin.css         #   dashboard styles (site tokens)
├── api/admin/           # analytics (GA4 Data API, session-checked) + logout
├── about/ community/ contact/ thank-you/ transparency/
├── historical-archive/  # timeline, key figures, record vs legend
├── knowledge-centre/    # library hub + [slug] article route (Article JSON-LD)
├── financial-literacy/ entrepreneurship/ personal-development/
└── privacy/ terms/ refund/ disclaimer/ cookies/     # legal pages
content/
├── site.ts              # navigation, footer, WhatsApp number + per-context
│                        #   messages, independence statement
├── article-types.ts     # shared article/card types + field helpers
├── article-cards.tsx    # article cards per field (every card has a slug)
└── article-bodies/      # full article bodies, one file per field group:
                         #   archive-{a,b,c}, financial-{a,b},
                         #   entrepreneurship-{a,b}, personal-{a,b}
                         #   (content/articles.tsx re-exports everything)
app/contact/
├── actions.ts           # server action: zod validation, honeypot, time trap
├── email.ts             # Resend delivery + branded template (origin in subject)
├── ContactForm.tsx      # inline errors, pending state, origin tracking
└── state.ts             # shared form state (plain module, not "use server")
public/images/           # self-hosted images + og-default.jpg + brand-mark.png
scripts/fetch-images.sh  # downloads/refreshes every image asset
scripts/generate-og.py   # regenerates the OG card + brand mark
```

## Content editing (Phase 1 CMS)

All content lives in **typed content files** — no component changes needed:

- `content/site.ts` — navigation, footer links, the WhatsApp number and
  per-context pre-filled messages, the independence statement.
- `content/article-cards.tsx` — the article cards every section shows.
- `content/article-bodies/*.tsx` — the 31 full articles, grouped by field
  (archive / financial / entrepreneurship / personal). The
  `/knowledge-centre/[slug]` route, the sitemap and llms.txt render from
  these files. Adding an article: add a card with `slug` in
  `article-cards.tsx` + a body entry in the matching field file (with
  `publishedAt` for structured data).

## The owner dashboard (`/admin`)

A private analytics view for the client — one password (`ADMIN_PASSWORD`),
GA4's numbers rendered in the site's own design, and nothing to do inside
Google Analytics. It reads the GA4 property through the official Data API
(read-only service account; see GO-LIVE-GUIDE.md step 3b for the 15-minute
setup). Security: signed HttpOnly session cookie (12 h), proxy-level
route protection, per-IP login rate limiting, `noindex` + robots-blocked,
and the dashboard's own visits are excluded from tracking.

## Placeholders pending client input (do not launch without)

- `NEXT_PUBLIC_SITE_URL` — still the placeholder domain until the production
  domain is confirmed; set it in the hosting dashboard and every canonical,
  sitemap, OG and structured-data URL follows.
- Author shown as "the Editorial Team" (real author name pending).
- Contact form delivery needs `RESEND_API_KEY` (see `example.env`); until
  it is set the form shows its WhatsApp fallback and nothing is lost.

## Go-live checklist (the console-side steps)

See **GO-LIVE-GUIDE.md** (delivered with this branch) for the step-by-step:
Vercel deploy + domain, Resend key + DNS, GA4 property, the owner
dashboard's service account (step 3b), Search Console verification +
sitemap submission, and the final QA pass.
