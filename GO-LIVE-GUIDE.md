# Rothschild Brotherhood — Go-Live Guide

**Branch:** `feat/connection-phase` (delivered as `rothschild-site-connection-phase.patch`)
**Base:** `feat/nextjs-implementation` (the approved 18-page implementation)
**Date:** 17 December 2026

All the code is done. What remains for you is **plug and play**: apply the patch, create three free accounts, paste five values into the hosting dashboard. This guide walks each step in order — no coding.

> **Update — final delivery (articles + owner dashboard):** the latest patch
> completes the Knowledge Centre (all 31 articles — every "Coming soon"
> module is now a full article) and adds the private **owner dashboard** at
> `/admin`: the client signs in with one password and sees every GA4
> number — visitors, top articles, WhatsApp clicks, enquiries, countries,
> live visitors — without ever opening Google Analytics. Setup is one
> service account + three environment variables: **step 3b** below.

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
| `GA4_PROPERTY_ID` | Numeric property id from step 3b | With the owner dashboard (step 3b) |
| `GA_SERVICE_ACCOUNT_EMAIL` | Service-account email from step 3b | With the owner dashboard |
| `GA_PRIVATE_KEY` | Service-account private key from step 3b (a SECRET) | With the owner dashboard |
| `ADMIN_PASSWORD` | The client's dashboard password (a SECRET — choose a long one) | With the owner dashboard |
| `ADMIN_SESSION_SECRET` | Any long random string, 32+ chars (a SECRET) | With the owner dashboard |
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

## 3b. The owner dashboard at `/admin` (15 minutes, one-time)

The client's private analytics view — branded like the site, one password, no Google interface ever needed. It reads the same GA4 property through Google's official **Analytics Data API** (service account, read-only).

**Step 1 — Create the service account (in the same Google Cloud project GA4 uses):**

1. Go to **console.cloud.google.com** with the client's business Google account (the same account that owns the GA4 property).
2. If there is no project yet: create one, name it `Rothschild Brotherhood`. Google may create one automatically when GA4 was set up — use that.
3. Menu → **IAM & Admin → Service Accounts → Create service account** → name it `website-dashboard` → Create and Continue → Done.
4. Open the new service account → **Keys → Add key → Create new key → JSON** → a `.json` file downloads. **Treat this file like a password** — it is the only copy.

**Step 2 — Give the service account read access to the property:**

1. In **Google Analytics** (analytics.google.com) → Admin → **Property access management** → the + button → **Add users**.
2. Paste the service account's email (it looks like `website-dashboard@project-id.iam.gserviceaccount.com` — it is in the JSON file as `client_email`).
3. Role: **Viewer** → Notify by email OFF → Add.

**Step 3 — Set the five dashboard variables in Vercel:**

From the downloaded JSON file and the GA4 property page:

| Variable | Where to get it |
|---|---|
| `GA4_PROPERTY_ID` | GA4 → Admin → Property details → the **Property ID** (a number like `395192746`, *not* the `G-…` measurement ID) |
| `GA_SERVICE_ACCOUNT_EMAIL` | the JSON file's `client_email` value |
| `GA_PRIVATE_KEY` | the JSON file's `private_key` value — paste it as-is, newlines and all |
| `ADMIN_PASSWORD` | the password you give the client — make it long (a passphrase, not a word) |
| `ADMIN_SESSION_SECRET` | any long random string, 32+ characters — e.g. run `openssl rand -hex 32` once and paste the output |

Redeploy, then open **`your-domain.com/admin`** → sign in with the password once, bookmark it, done.

**What the client sees (all automatic):**

- **Right now** — live visitors in the last 30 minutes and what they are reading
- **The numbers** — users, sessions, page views, key events, engaged sessions, average visit time, bounce rate — each with the change vs the previous period (7 / 28 / 90-day switch)
- **Visitors & sessions per day** — the trend chart
- **Most-read pages** — which articles actually get read, top of the list first
- **Tracked events** — `whatsapp_click`, `contact_form_submit`, `article_read_75` plus GA4's automatic events (page_view, scroll, outbound click…), with "key" badges on the ones that matter
- **Where visitors come from** — channels, devices, countries

Notes for the technically curious:

- The dashboard is excluded from GA4 tracking itself, and excluded from search engines (`robots.txt`, `noindex`, `X-Robots-Tag`).
- Login is rate-limited (5 wrong tries → 15-minute lock per IP), the session cookie is HttpOnly + signed with HMAC-SHA256, and every API call re-verifies it.
- GA data is cached for 10 minutes per period so the client can refresh freely without hitting Google's quota.

**Optional but recommended — mark the key events in GA4** (once, so they also stand out inside GA4 itself): GA4 → Admin → Events → find `whatsapp_click`, `contact_form_submit` and `article_read_75` → toggle each **"Mark as key event"**. The dashboard shows them as key events automatically either way.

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

## 6. Final QA checklist (30 minutes, on the production URL)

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

**SEO + performance**
- [ ] `your-domain.com/sitemap.xml`, `/robots.txt`, `/llms.txt` load; sitemap has 0 errors in GSC
- [ ] Share a page link on WhatsApp/social → the branded card (navy, gold, tagline) shows
- [ ] Google Rich Results Test on an article page → Article + Breadcrumb detected
- [ ] PageSpeed Insights (mobile) on the homepage: expect Performance ≥ 90 (report the number to the client; Core Web Vitals field data appears in GSC after 2–3 weeks of traffic)

**Responsive spot-check**
- [ ] 360 px, 768 px, 1280 px: header, hero, articles, forms, cookie banner, action bar
- [ ] Mobile menu opens and closes with Escape

**Owner dashboard (`/admin`)**
- [ ] `your-domain.com/admin` redirects to the sign-in page when not logged in
- [ ] Sign in with the client's password → the dashboard loads with real GA4 numbers
- [ ] Wrong password 5× → temporary lock message (wait 15 min, or restart by succeeding after it clears)
- [ ] "Sign out" returns to the sign-in page; `/admin` now redirects again
- [ ] The dashboard never appears in Google (robots.txt blocks `/admin`)

---

## 7. What is intentionally not in this phase

- **Content management** — content stays in `content/site.ts` + `content/article-bodies/*.tsx` (typed files, no component edits needed). The Knowledge Centre is now **complete: 31 full articles** — all modules on every field page link to a real article. The private owner dashboard (analytics) shipped in this phase; a future phase could add editing screens if ever needed.
- **Payments** — not assessed, per instruction.
- **Legal review** — the policy texts must still be reviewed by qualified counsel for the US + EU (Sweden/Norway/Denmark) before any paid offering; the refund page describes the current free site and needs updating when paid programmes launch.
- **Author name** — articles still show "the Editorial Team"; send the real name and it is a one-file change.
- **Backups** — git repository (code + content) + Vercel's immutable deployment history. An optional weekly GitHub Actions archive can be added later.
- **Domain name + Google Search Console** — next purchases: the domain (step 1.5 above covers DNS), then step 4 (GSC needs the live domain to verify).

---

## Quick reference — who does what

| Step | Who | Time |
|---|---|---|
| Apply patch, push branch | You | 5 min |
| Vercel project + deploy | You | 10 min |
| Domain purchase + DNS (Vercel, GSC TXT, Resend SPF/DKIM) | You + client | 30 min |
| Resend signup + API key | You | 10 min |
| GA4 property + Measurement ID | You | 15 min |
| Dashboard service account + 5 variables (step 3b) | You | 15 min |
| GSC verification + sitemap | You | 15 min |
| WhatsApp Business app on the owner's phone | Client | 10 min |
| Final QA checklist | You | 30 min |

Anything unclear, or a step behaves differently than described — send me the exact screen/message and I will resolve it.
