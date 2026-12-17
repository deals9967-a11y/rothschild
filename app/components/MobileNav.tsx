"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  mobileNavPrimary,
  secondaryNav,
  site,
  waLink,
} from "@/content/site";
import { ThemeToggle } from "./ThemeToggle";
import { WhatsAppIcon } from "./icons";

/**
 * Mobile navigation drawer — burger toggle (rendered in the header flow)
 * plus the fixed drawer. Mirrors the mockup behaviour: Escape closes,
 * links close, body scroll is locked while open.
 */
export function MobileNav() {
  const [open, setOpen] = useState(false);

  const close = useCallback(() => setOpen(false), []);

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
    <>
      <button
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="nav-toggle-line" />
        <span className="nav-toggle-line" />
      </button>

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
          <ThemeToggle labeled />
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
    </>
  );
}
