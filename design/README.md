# Design Mockups — Rothschild Brotherhood

This folder contains the **HTML/CSS design mockups** that are approved **before**
each page is implemented in Next.js (`app/`). Design first, then code.

## How to review a page

```bash
git pull
# then simply open the file in your browser:
open design/home.html        # macOS
# or on Windows:  start design\\home.html
# or on Linux:    xdg-open design/home.html
```

No build step and no dependencies — everything runs straight from the folder.
**Test at three widths**: 360–390 px (phone), 768 px (tablet), 1280 px+ (desktop),
with browser dev tools. Hover states, focus rings (keyboard Tab), the burger
menu, the cookie banner and the floating WhatsApp button are all interactive.

## Status

| # | Page | File | Status |
|---|------|------|--------|
| 1 | Home (+ design system, header, footer, WhatsApp, mobile bar, cookie banner) | `home.html` | Awaiting review |
| 2 | About Us | `about.html` | Pending |
| 3 | Historical Archive | `historical-archive.html` | Pending |
| 4 | Category template (Financial Literacy) | `category-financial-literacy.html` | Pending |
| 5 | Knowledge Centre + Article template | `knowledge-centre.html`, `article.html` | Pending |
| 6 | Community | `community.html` | Pending |
| 7 | Educational Programmes | `programmes.html` | Pending |
| 8 | Contact + Thank-you | `contact.html`, `thank-you.html` | Pending |
| 9 | Legal template | `legal.html` | Pending |

## File map

```
design/
├── home.html                  ← the page under review
├── assets/
│   ├── css/design-system.css  ← tokens, buttons, header, footer (all pages)
│   ├── css/home.css           ← home-specific layout
│   └── js/ui.js               ← shared mockup behaviours
├── README.md
└── CREDITS.md                 ← image sources and licences (required by the plan)
```

## Conventions locked in the design system

- **Palette** — ivory `#F7F3E8` (60 %), navy `#0B1F3A` (30 %), gold `#B8935A`
  (10 %, actions only). Never gold text on ivory for small text — `--gold-deep`
  is the AA-safe gold tone for light backgrounds.
- **Buttons** — always pill-shaped, one primary gold button per screen,
  required hover/active/focus/disabled states, 48 px minimum height.
- **Typography** — Playfair Display (headings) + Inter (body), self-hosted in
  production via `next/font`; mockups load Google Fonts for review only.
- **Sections** — 80–120 px desktop / 56–72 px mobile rhythm, 8 px grid.
- **WhatsApp** — official glyph, brand green, pre-filled message per page;
  floating button on desktop, fixed bottom bar on mobile (thumb zone).

## Placeholder policy (do not ship)

These appear in mockups and **must be replaced with client values** before
launch — tracked in CREDITS.md and the build plan:

- WhatsApp links: `wa.me/0000000000` (client number pending)
- “Every enquiry is answered within 48 hours” (client must confirm the promise)
- Author shown as “Editorial Team” (real author name pending)
- Business email/address (pending; not shown anywhere in mockups)

## Images in mockups

Mockups hotlink verified, licensed sources (Wikimedia Commons CC, Unsplash) so the
review is lightweight. Every image is recorded in `CREDITS.md`. During
implementation the images are fetched into the project and optimised with
`next/image` — the credits file remains the licence record.
