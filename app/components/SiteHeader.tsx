import Link from "next/link";
import { Brand } from "./Brand";
import { MobileNav } from "./MobileNav";
import { ThemeToggle } from "./ThemeToggle";
import { primaryNav } from "@/content/site";

/** Site header — brand, primary navigation, theme switch, enquiry CTA, burger (mobile). */
export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <nav className="main-nav" aria-label="Primary">
          <ul>
            {primaryNav.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link className="btn btn--primary btn--sm header-cta" href="/contact">
          <span className="header-cta-full">Make an Enquiry</span>
          <span className="header-cta-short">Enquiry</span>
        </Link>
        <ThemeToggle />
        <MobileNav />
      </div>
    </header>
  );
}
