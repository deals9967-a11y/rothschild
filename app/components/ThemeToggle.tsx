"use client";

import { useSyncExternalStore } from "react";
import {
  THEME_CHANGED_EVENT,
  applyTheme,
  currentTheme,
  writeTheme,
} from "@/app/lib/theme";
import { site } from "@/content/site";
import { MoonIcon, SunIcon } from "./icons";

/**
 * Theme switch — "dark" is the approved editorial design, "light" is the
 * white theme. The choice is remembered per browser (localStorage) and
 * applied before first paint by the boot script in app/layout.tsx.
 *
 * The icon state subscribes to the theme attribute via
 * useSyncExternalStore: no hydration mismatch, and the correct icon shows
 * immediately after the boot script has run.
 *
 * `labeled` renders the wide variant used at the bottom of the mobile
 * drawer; the default renders the compact icon button in the header.
 */
export function ThemeToggle({ labeled = false }: { labeled?: boolean }) {
  const theme = useSyncExternalStore(
    (onChange) => {
      window.addEventListener(THEME_CHANGED_EVENT, onChange);
      return () => window.removeEventListener(THEME_CHANGED_EVENT, onChange);
    },
    currentTheme,
    () => site.defaultTheme, /* server snapshot — matches the pre-boot HTML */
  );

  const isLight = theme === "light";

  const toggle = () => {
    const next = isLight ? "dark" : "light";
    writeTheme(next);
    applyTheme(next); /* also fires THEME_CHANGED_EVENT → icon updates */
  };

  const label = isLight ? "Switch to the dark theme" : "Switch to the white theme";

  return (
    <button
      type="button"
      className={`theme-toggle${labeled ? " theme-toggle--labeled" : ""}`}
      onClick={toggle}
      aria-label={label}
      aria-pressed={isLight}
      title={label}
    >
      {isLight ? <MoonIcon /> : <SunIcon />}
      {labeled && <span>{isLight ? "Switch to dark theme" : "Switch to white theme"}</span>}
    </button>
  );
}
