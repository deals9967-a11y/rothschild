"use client";

import Link from "next/link";
import { useCallback, useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  mobileNavPrimary,
  secondaryNav,
  site,
  waLink,
} from "@/content/site";
import { Brand } from "./Brand";
import { WhatsAppIcon } from "./icons";

/**
 * Mobile navigation drawer — rendered by SiteHeader AFTER </header> (the
 * approved mockup places it there too): the frosted header has a
 * backdrop-filter, which would make the header the containing block for
 * this drawer's position:fixed and squeeze it into a header-sized strip.
 *
 * Because the drawer (z-58) paints over the real header (z-50), it carries
 * its own top bar: logo + close (X). Closes on Escape, link tap, logo tap,
 * any route change (browser back/forward included); body scroll is locked
 * while open. The burger toggle lives in the header flow (SiteHeader).
 */
export function MobileNav({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const close = useCallback(() => onClose(), [onClose]);
  const pathname = usePathname();

  useEffect(() => {
    const body = document.body;
    body.classList.toggle("nav-open", open);
    body.style.overflow = open ? "hidden" : "";
    return () => {
      body.classList.remove("nav-open");
      body.style.overflow = "";
    };
  }, [open]);

  // Close on any route change — covers logo tap, browser back/forward and
  // programmatic navigation (link taps already close via onClick).
  useEffect(() => {
    onClose();
  }, [pathname, onClose]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  return (
    <div className={`mobile-nav${open ? " is-open" : ""}`} id="mobile-nav">
      <div className="mobile-nav-bar on-dark">
        <Brand onClick={close} />
        <button
          type="button"
          className="mobile-nav-close"
          aria-label="Close menu"
          onClick={close}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path
              d="M6 6l12 12M18 6L6 18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
      <nav aria-label="Mobile">
        <ul className="mobile-nav-links">
          {mobileNavPrimary.map((link) => (
            <li key={link.href}>
              <Link href={link.href} onClick={close}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mobile-nav-secondary">
          {secondaryNav.map((link) => (
            <Link key={link.href} href={link.href} onClick={close}>
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
      <div className="mobile-nav-actions">
        <Link className="btn btn--primary btn--lg" href="/contact" onClick={close}>
          Make an Enquiry
        </Link>
        <a
          className="btn btn--outline-light btn--lg"
          href={waLink()}
          target="_blank"
          rel="noopener"
        >
          <WhatsAppIcon />
          Chat on WhatsApp
        </a>
        <p className="mobile-nav-note">{site.independence}</p>
      </div>
    </div>
  );
}
