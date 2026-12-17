# Rothschild Brotherhood — Go-Live Guide

**Branch:** `feat/connection-phase` (delivered as `rothschild-site-connection-phase.patch`)
**Base:** `feat/nextjs-implementation` (the approved 18-page implementation)
**Date:** 17 December 2026

All the code is done. What remains for you is **plug and play**: apply the patch, create three free accounts, paste five values into the hosting dashboard. This guide walks each step in order — no coding.

---

## 0. Apply the patch

In your local clone of `king-edco/rothschild-site`:

```bash
git checkout feat/nextjs-implementation
git checkout -b feat/connection-phase
git am rothschild-site-connection-phase.patch

# verify it runs locally
pnpm install
pnpm build && pnpm start   # http://localhost:3000
```

Then push the branch to GitHub (Vercel deploys from it in step 1):

```bash
git push -u origin feat/connection-phase
```

---

## 1. Vercel — hosting + HTTPS (15 minutes)

Everything code-side is ready: zero-config for Next.js 16 + pnpm.

1. **vercel.com** → sign up (free "Hobby" plan is enough) — GitHub login recommended.
2. **Add New… → Project** → find `king-edco/rothschild-site` → **Import**.
3. Framework preset and build command are auto-detected. Leave everything default.
4. **Deploy** — you immediately get a working `https://…vercel.app` URL. Check a few pages.
5. **Domain** (when the client confirms it): Project → **Settings → Domains** → Add → type the domain → follow the DNS instructions at the registrar (Vercel shows the exact records: `A 76.76.21.21` for the apex, or switch nameservers). HTTPS certificates are issued and renewed automatically — nothing to do.
6. Every future `git push` to `main` auto-deploys; other branches get preview URLs.

**Set the environment variables** (Project → Settings → Environment Variables → add each, for Production + Preview):

| Variable | Value | When |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://your-domain.com` (no trailing slash) | After the domain is connected — this one value feeds every canonical URL, the sitemap, robots.txt, llms.txt and all social-share cards |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | `G-…` from step 3 | After you create GA4 |
| `RESEND_API_KEY` | `re_…` from step 2 | After you create Resend |
| `CONTACT_TO_EMAIL` | `nathanielphilipderothschild5@gmail.com` | Already the code default — set it anyway so it is visible in one place |
| `RESEND_FROM` | `Rothschild Brotherhood <onboarding@resend.dev>` | Now; switch to the domain version after Resend DNS (step 2) |

Redeploy after adding variables (Deployments → ⋯ → Redeploy).

> Tip: while testing, open `your-project.vercel.app/contact` and submit — if the key is not set yet, the form shows "email service is not connected" with a WhatsApp fallback. That is the safety net, by design.

---

## 2. Resend — the contact form's email service (10 minutes)

1. **resend.com** → sign up (free: 3,000 emails/month, 100/day).
2. **API Keys** → Create API Key → copy `re_…` → paste into Vercel as `RESEND_API_KEY`.
3. Test: submit the contact form → an email arrives at `nathanielphilipderothschild5@gmail.com` within seconds, with the topic + the section the visitor came from in the subject, and **Reply-To = the visitor** (hit Reply to answer directly).
4. **Recommended (proper branding + deliverability)**: Resend → Domains → Add the site's domain → it shows two DNS records (SPF + DKIM) → add them at the registrar → verify. Then change `RESEND_FROM` in Vercel to `Rothschild Brotherhood <no-reply@your-domain.com>` and redeploy. Until you do this, `onboarding@resend.dev` works — with a limit: test sends only reach the Resend account's own email, so do the DNS step before announcing the site.

---

## 3. Google Analytics 4 (15 minutes)

**Create the property**

1. Use the client's business Google account (a dedicated one, not a personal agency account — ownership follows the account). **analytics.google.com** → Admin (gear) → **Create → Property**.
2. Property name: `Rothschild Brotherhood`. Reporting timezone: `America/New York` (owner's timezone; reporting-only choice).
3. Business details: category **Education**; answer size honestly.
4. **Data stream** → Web → URL `https://your-domain.com`, name `Rothschild Brotherhood` → copy the **Measurement ID** `G-XXXXXXXXXX` → paste into Vercel as `NEXT_PUBLIC_GA_MEASUREMENT_ID` → redeploy.

**Recommended settings** (Admin → each in the property column):

- **Data retention**: 14 months (fine) — or "never expires" if the client wants long-term trends.
- **Google Signals**: **OFF** (Nordic market, consent).
- **Enhanced measurement**: ON (page views, scrolls, outbound clicks — all consent-gated by the code).
- **Data settings → Data filters**: add your office IP as internal traffic, so your own testing does not pollute reports.

**How consent works (already wired — nothing to configure):** GA4 boots with all tracking denied; it only sets cookies after the visitor presses **Accept** in the banner. Reject = no cookies, no identifier — GDPR/DMA-safe for Sweden/Norway/Denmark. "Cookie Settings" in the footer reopens the banner and the change applies live.

**The reports that answer "which content converts"** (already instrumented):

- `whatsapp_click` — every WhatsApp CTA, with `link_url` = the pre-filled message (so it names the section) and `location` (float / mobile-bar / inline).
- `contact_form_submit` — with `topic` + `origin` (the page the visitor came from).
- `article_read_75` — three-quarters-read articles.

See them under Reports → Realtime during testing, and Explorations → Free form for the weekly view (conversations by section).

---

## 4. Google Search Console (15 minutes)

1. **search.google.com/search-console** — sign in with the same Google account as GA4.
2. **Add property → Domain** → type the bare domain (`your-domain.com`) → Continue.
3. Copy the `google-site-verification=…` **TXT record** → add it at the domain registrar (same place you did the Vercel DNS) → back in GSC press **Verify**.
4. **Sitemaps** → enter `sitemap.xml` → Submit. Expect "Success".
5. URL Inspection → paste the homepage → **Request Indexing**. Repeat for the five main section pages (knowledge-centre, historical-archive, financial-literacy, entrepreneurship, personal-development).
6. Admin → Product links → link GA4 ↔ GSC so search queries appear inside GA4.

First real data takes a few days — that is normal indexing latency.

---

## 5. WhatsApp — what is already done + the recommendation

**Already live in the code:** every WhatsApp CTA on the site opens the owner's number **+1 919 579 7060** with a pre-filled message naming its section ("Hello, I'd like to know more about the Financial Literacy resources…"), so the owner always knows where the conversation started. The contact form does the same by email (origin in the subject).

**Recommendation for the owner (zero cost, 10 minutes):** install the **WhatsApp Business app** on that number — free, no migration. It unlocks a business profile, a greeting message, quick replies, and labels (e.g. label enquiries by section). The site's links work identically.

**The one WhatsApp limitation to know:** a form submission cannot *push* a WhatsApp notification *to* the owner's phone without Meta's WhatsApp Cloud API — `wa.me` links only open chats from the visitor's side. Launch with **email + push notifications on the Gmail app** (arrives on the phone instantly). If the client later wants automated WhatsApp pings, the Cloud API upgrade is a separate, well-scoped piece of work (Meta Business verification + per-conversation fees) — documented, deferred.

---

## 6. Themes — defaults and the one-line switch

The site ships with **two themes**: **dark** (the approved editorial design, default) and **light** (the white theme — white pages, navy text, gold accents, all sections converted). Visitors switch via the round button in the header (sun/moon) or the button in the mobile menu; the choice is remembered per browser.

To make the **white theme the default** instead: open `content/site.ts`, change:

```ts
defaultTheme: "dark" as "dark" | "light",
```

to `"light"` — one line, every first visit opens white.

---

## 7. Final QA checklist (30 minutes, on the production URL)

**Contact form**
- [ ] Submit a valid enquiry → branded email arrives at the owner's address; subject = topic + origin; Reply-To = the visitor's address
- [ ] Reply to the email → it goes to the visitor
- [ ] Submit with empty required fields → inline errors, nothing sent
- [ ] All WhatsApp CTAs open `wa.me/19195797060` with the section-specific message (test on a real phone)

**Consent + analytics (GA4 Realtime or DebugView)**
- [ ] Fresh visit → zero requests to googletagmanager until Accept
- [ ] Accept → Realtime shows your visit; `whatsapp_click` appears when you tap a WhatsApp CTA
- [ ] Reject → no GA cookies (check Application → Cookies); content fully usable
- [ ] Footer "Cookie Settings" reopens the banner; changing the decision applies live

**Theme**
- [ ] Toggle dark ↔ white on the homepage, an inner page and an article — no flash on reload (the stored theme applies before paint)
- [ ] Mobile menu opens, contains the theme button, closes with Escape

**SEO + performance**
- [ ] `your-domain.com/sitemap.xml`, `/robots.txt`, `/llms.txt` load; sitemap has 0 errors in GSC
- [ ] Share a page link on WhatsApp/social → the branded card (navy, gold, tagline) shows
- [ ] Google Rich Results Test on an article page → Article + Breadcrumb detected
- [ ] PageSpeed Insights (mobile) on the homepage: expect Performance ≥ 90 (report the number to the client; Core Web Vitals field data appears in GSC after 2–3 weeks of traffic)

**Responsive spot-check**
- [ ] 360 px, 768 px, 1280 px: header, hero, articles, forms, cookie banner, action bar

---

## 8. What is intentionally not in this phase

- **CMS / admin dashboard** — next phase as agreed; content stays in `content/site.ts` + `content/articles.tsx` (typed files, no component edits needed).
- **Payments** — not assessed, per instruction.
- **Legal review** — the policy texts must still be reviewed by qualified counsel for the US + EU (Sweden/Norway/Denmark) before any paid offering; the refund page describes the current free site and needs updating when paid programmes launch.
- **Author name** — articles still show "the Editorial Team"; send the real name and it is a one-file change.
- **Backups** — git repository (code + content) + Vercel's immutable deployment history. An optional weekly GitHub Actions archive can be added later.

---

## Quick reference — who does what

| Step | Who | Time |
|---|---|---|
| Apply patch, push branch | You | 5 min |
| Vercel project + deploy | You | 10 min |
| Domain purchase + DNS (Vercel, GSC TXT, Resend SPF/DKIM) | You + client | 30 min |
| Resend signup + API key | You | 10 min |
| GA4 property + Measurement ID | You | 15 min |
| GSC verification + sitemap | You | 15 min |
| WhatsApp Business app on the owner's phone | Client | 10 min |
| Final QA checklist | You | 30 min |

Anything unclear, or a step behaves differently than described — send me the exact screen/message and I will resolve it.
