"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { waLink, waMessageForPath } from "@/content/site";
import { WhatsAppIcon } from "./icons";

/**
 * Floating WhatsApp button (desktop) — fades in after 5 s of reading
 * or once the visitor scrolls ~25 % down the page (mockup behaviour).
 * The pre-filled message adapts to the current page, as in the mockups.
 */
export function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let ticking = false;
    const check = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? window.scrollY / docHeight : 0;
      if (window.scrollY > 480 || progress >= 0.25) setVisible(true);
      ticking = false;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(check);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    check();
    const timer = window.setTimeout(() => setVisible(true), 5000);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <a
      className={`wa-float${visible ? " is-visible" : ""}`}
      href={waLink(waMessageForPath(pathname))}
      target="_blank"
      rel="noopener"
      aria-label="Chat on WhatsApp"
    >
      <WhatsAppIcon />
    </a>
  );
}
