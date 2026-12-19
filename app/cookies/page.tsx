import Link from "next/link";
import { Breadcrumb } from "@/app/components/Breadcrumb";
import { buildMetadata } from "@/app/lib/seo";

export const metadata = buildMetadata({
  title: "Cookie Policy",
  description: "The few cookies we use, the consent you control, and the trackers we never set.",
  path: "/cookies",
});

export default function CookiesPage() {
  return (
    <main id="main">
      {/* ================= PAGE HERO ================= */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Cookie Policy" }]} />
          <p className="kicker">Legal</p>
          <h1>Cookie Policy</h1>
          <p
            className="legal-meta"
            style={{
              color: "rgba(247,243,232,.7)",
              fontSize: ".85rem",
              marginTop: "6px",
            }}
          >
            Last updated: December 2026 · Written in plain language on purpose
          </p>
        </div>
      </section>

      {/* ================= BODY ================= */}
      <section className="section bridge-from-dark" aria-label="Policy text">
        <div className="container">
          <div className="legal-grid">
            <aside>
              <nav className="legal-toc" aria-label="Contents">
                <p className="side-nav-title">Contents</p>
                <a href="#ck-1">
                  <span className="legal-toc-num">1</span>What cookies are
                </a>
                <a href="#ck-2">
                  <span className="legal-toc-num">2</span>Essential cookies
                  (always on)
                </a>
                <a href="#ck-3">
                  <span className="legal-toc-num">3</span>Analytics cookies
                  (only with your consent)
                </a>
                <a href="#ck-4">
                  <span className="legal-toc-num">4</span>Marketing cookies
                  (only with your consent)
                </a>
                <a href="#ck-5">
                  <span className="legal-toc-num">5</span>What we never do
                </a>
                <a href="#ck-6">
                  <span className="legal-toc-num">6</span>Managing your choice
                </a>
              </nav>
            </aside>
            <div className="legal-body">
              <h2 id="ck-1">1. What cookies are</h2>

              <p>
                Cookies are small files a site stores in your browser. We use
                as few as possible, and the choice about the optional ones is
                yours — made in the banner you saw on arrival, changeable any
                time from the “Cookie Settings” link in the footer.
              </p>
              <h2 id="ck-2">2. Essential, always-on storage</h2>

              <ul>
                <li>
                  <strong>Your consent decision</strong> — stored in your
                  browser (localStorage, not even a cookie) so the banner does
                  not reappear on every page. Without it the site cannot
                  remember your choice.
                </li>
              </ul>
              <p>
                These exist so the site functions properly; no profiling
                takes place.
              </p>
              <h2 id="ck-3">3. Analytics cookies (only with your consent)</h2>

              <ul>
                <li>
                  <strong>Google Analytics 4</strong> — aggregated statistics
                  such as which articles are read and which sections lead to
                  conversations, to improve the site. GA4 boots with all
                  tracking consent <em>denied</em>; it only sets its cookies
                  after you enable Analytics in the banner — with “Accept
                  all” or a custom choice.
                </li>
              </ul>
              <p>
                When accepted, GA4 sets:
              </p>
              <ul>
                <li>
                  <code>_ga</code> and <code>_ga_&lt;container-id&gt;</code> —
                  distinguish visitors (2 years, or up to 14 months depending
                  on browser). IP addresses are anonymised.
                </li>
              </ul>
              <p>
                If you reject — or later withdraw — analytics stays denied:
                Google receives no identifier and no cookies are written. The
                site works fully either way.
              </p>
              <h2 id="ck-4">4. Marketing cookies (only with your consent)</h2>

              <p>
                While we run advertising (for example Google Ads), the site
                may load Google Tag Manager so the advertising specialist can
                measure whether ads bring visitors who actually interact —
                read, message us on WhatsApp, or send the contact form.
                Marketing cookies (ad storage, ad user data, ad
                personalization in Google’s Consent Mode) stay
                <em>denied by default</em> and are only enabled if you turn
                on Marketing in the banner. If you decline, advertising
                measurement is limited (fewer reported conversions), and
                nothing about your visit is used to tailor ads to you.
              </p>
              <h2 id="ck-5">5. What we never do</h2>

              <p>
                No selling of data. No cross-site profiling. No social-media
                pixels following you around the web. Marketing cookies, when
                you allow them, exist only to measure our own campaigns —
                never to track you elsewhere.
              </p>
              <h2 id="ck-6">6. Managing your choice</h2>

              <p>
                You can change your cookie choice at any time via “Cookie
                Settings” in the footer, or clear cookies in your browser
                settings. Rejecting non-essential cookies never blocks your
                access to content. For more on data handling generally, see
                the <Link className="link-inline" href="/privacy">Privacy Policy</Link>.
              </p>
              <p
                style={{
                  marginTop: "2.4rem",
                  paddingTop: "1.4em",
                  borderTop: "1px solid var(--line)",
                  fontSize: ".88rem",
                  color: "var(--grey)",
                }}
              >
                Questions about this policy? <Link className="link-inline" href="/contact">Contact us</Link> — or read
                our <Link className="link-inline" href="/transparency">Transparency page</Link> for the wider picture.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
