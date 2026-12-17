"use client";

import Link from "next/link";
import { useCallback, useEffect } from "react";
import {
  mobileNavPrimary,
  secondaryNav,
  site,
  waLink,
} from "@/content/site";
import { WhatsAppIcon } from "./icons";

/**
 * Mobile navigation drawer — rendered by SiteHeader AFTER </header> (the
 * approved mockup places it there too): the frosted header has a
 * backdrop-filter, which would make the header the containing block for
 * this drawer's position:fixed and squeeze it into a header-sized strip.
 *
 * Escape closes, links close, body scroll is locked while open.
 * The burger toggle lives in the header flow (SiteHeader).
 */
export function MobileNav({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const close = useCallback(() => onClose(), [onClose]);

  useEffect(() => {
    const body = document.body;
    body.classList.toggle("nav-open", open);
    body.style.overflow = open ? "hidden" : "";
    return () => {
      body.classList.remove("nav-open");
      body.style.overflow = "";
    };
  }, [open]);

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
