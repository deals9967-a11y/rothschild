"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { waLink, waMessageForPath } from "@/content/site";
import { WhatsAppIcon } from "./icons";

/**
 * Mobile quick-action bar (thumb zone) — slides in after ~30 % scroll.
 * WhatsApp (primary conversion channel) plus the enquiry button; the
 * pre-filled message adapts to the current page, as in the mockups.
 */
export function MobileActionBar() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let ticking = false;
    const check = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? window.scrollY / docHeight : 0;
      setVisible(progress >= 0.3);
      ticking = false;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(check);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    check();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`mobile-bar${visible ? " is-visible" : ""}`}
      role="region"
      aria-label="Quick actions"
    >
      <a className="btn btn--wa" href={waLink(waMessageForPath(pathname))} target="_blank" rel="noopener">
        <WhatsAppIcon />
        WhatsApp
      </a>
      <Link className="btn btn--primary" href="/contact">
        Make an Enquiry
      </Link>
    </div>
  );
}
