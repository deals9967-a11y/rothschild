# Design Mockups — Rothschild Brotherhood

This folder contains the **HTML/CSS design mockups** for every page. Design
first — the Next.js implementation starts only after the client approves
these designs.

## How to review

```bash
git pull
# open any page directly in a browser:
open design/home.html                  # macOS
# Windows:  start design\home.html
# Linux:    xdg-open design/home.html
```

No build step, no dependencies. Open `home.html` first, then follow any link
— **every page and every link in the folder works** (that was a design
requirement). All historical images are hotlinked from Wikimedia Commons and
load live in the browser; full licence record in `CREDITS.md`.

**Test at three widths**: 360–390 px (phone), 768 px (tablet), 1280 px+
(desktop). Hover states, focus rings (Tab key), the burger menu, the FAQ
accordions and the cookie banner are all interactive.

## Page map — all 18 pages

| # | Page | File | Status |
|---|------|------|--------|
| 1 | Home | `home.html` | Awaiting review |
| 2 | About Us | `about.html` | Awaiting review |
| 3 | Historical Archive | `historical-archive.html` | Awaiting review |
| 4 | Financial Literacy (category) | `financial-literacy.html` | Awaiting review |
| 5 | Entrepreneurship (category) | `entrepreneurship.html` | Awaiting review |
| 6 | Personal Development (category) | `personal-development.html` | Awaiting review |
| 7 | Knowledge Centre (hub) | `knowledge-centre.html` | Awaiting review |
| 8 | Article template (example: “From the Judengasse to Five Capitals”) | `article.html` | Awaiting review |
| 9 | Community | `community.html` | Awaiting review |
| 10 | Educational Programmes | `programmes.html` | Awaiting review |
| 11 | Contact | `contact.html` | Awaiting review |
| 12 | Thank You | `thank-you.html` | Awaiting review |
| 13 | Transparency | `transparency.html` | Awaiting review |
| 14 | Privacy Policy | `privacy.html` | Awaiting review |
| 15 | Terms & Conditions | `terms.html` | Awaiting review |
| 16 | Refund Policy | `refund.html` | Awaiting review |
| 17 | Educational Disclaimer | `disclaimer.html` | Awaiting review |
| 18 | Cookie Policy | `cookies.html` | Awaiting review |

## File map

```
design/
├── home.html                       ← Home
├── about.html … cookies.html       ← all inner pages (see table above)
├── assets/
│   ├── css/design-system.css       ← tokens, buttons, header, footer,
│   │                                 shared cards, closing CTA, theme bridges
│   ├── css/pages.css               ← inner-page components: page hero,
│   │                                 breadcrumb, article prose, timeline,
│   │                                 record-vs-legend, forms, FAQ, legal
│   ├── css/home.css                ← home-specific layout (hero, pillars…)
│   └── js/ui.js                    ← shared mockup behaviours
├── README.md
└── CREDITS.md                      ← image sources, licences, download list
```

## Conventions locked in the design system

- **Palette** — ivory `#F7F3E8` (60 %), navy `#0B1F3A` (30 %), gold `#B8935A`
  (10 %, actions and fine rules only). Never gold text on ivory for small
  text — `--gold-deep` is the AA-safe gold tone for light backgrounds.
- **Buttons** — always pill-shaped, one primary gold button per screen,
  48 px minimum height, full hover/active/focus/disabled states.
- **Theme transitions** — a light section never slams into a dark one: the
  incoming section fades from the previous section's colour over ~80–110 px
  with a thin gold hairline seam at the junction (`.bridge-from-dark`,
  `.bridge-to-dark`, `.cta` gradients).
- **Typography** — Playfair Display (headings) + Inter (body), self-hosted in
  production via `next/font`; mockups load Google Fonts for review only.
- **Sections** — 64–120 px desktop / 48–72 px mobile rhythm, 8 px grid.
- **WhatsApp** — official glyph, brand green, pre-filled message per page;
  floating button on desktop, fixed bottom bar on mobile (thumb zone).
- **Independence statement** — kept off the homepage content; it lives in the
  small print of the footer, the mobile drawer and the dedicated
  Transparency page.

## Placeholder policy (do not ship)

These appear in mockups and **must be replaced with client values** before
launch — tracked in `CREDITS.md` and the build plan:

- WhatsApp links: `wa.me/0000000000` (client number pending)
- Author shown as “Editorial Team” (real author name pending)
- Business email/address (pending; not shown anywhere in mockups)
- Historical figures and dates on cards are real and sourced (see
  `CREDITS.md`); article texts marked in page bodies are editorial drafts.
