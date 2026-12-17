"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { Brand } from "./Brand";
import { MobileNav } from "./MobileNav";
import { primaryNav } from "@/content/site";

/**
 * Site header — brand, primary navigation, enquiry CTA, burger (mobile).
 *
 * The drawer (MobileNav) renders AFTER </header>, matching the approved
 * mockup's structure: the header's backdrop-filter would otherwise become
 * the containing block for the drawer's position:fixed, trapping it in a
 * header-sized strip instead of the full viewport.
 */
export function SiteHeader() {
  const [navOpen, setNavOpen] = useState(false);
  // Stable identity: MobileNav closes on route change via an effect keyed
  // on this callback — an inline arrow would re-fire it on every render.
  const closeNav = useCallback(() => setNavOpen(false), []);

  return (
    <>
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
          <button
            className="nav-toggle"
            aria-expanded={navOpen}
            aria-controls="mobile-nav"
            aria-label={navOpen ? "Close menu" : "Open menu"}
            onClick={() => setNavOpen((value) => !value)}
          >
            <span className="nav-toggle-line" />
            <span className="nav-toggle-line" />
          </button>
        </div>
      </header>
      <MobileNav open={navOpen} onClose={closeNav} />
    </>
  );
}
