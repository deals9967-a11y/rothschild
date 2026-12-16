import Link from "next/link";
import { Brand } from "./Brand";
import { CookieSettingsButton } from "./CookieSettingsButton";
import { footerGroups, legalLinks, site } from "@/content/site";

/** Site footer — brand block with the independence statement, link groups, legal bar. */
export function SiteFooter() {
  return (
    <footer className="site-footer on-dark">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Brand tone="footer" />
            <p className="footer-slogan">{site.tagline}</p>
            <p className="footer-note">{site.independence}</p>
          </div>

          {footerGroups.map((group) => (
            <nav
              key={group.title}
              aria-label={`Footer — ${group.title.toLowerCase()}`}
            >
              <h3 className="footer-title">{group.title}</h3>
              <ul className="footer-links">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 {site.name}. All rights reserved.</p>
          <ul className="footer-legal">
            {/* Mockup footer bar: Privacy, Terms, Refund, Disclaimer + Cookie Settings. */}
            {legalLinks
              .filter((link) => link.href !== "/cookies")
              .map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            <li>
              <CookieSettingsButton />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
