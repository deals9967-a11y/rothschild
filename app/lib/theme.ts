/* ==========================================================================
   THEME — client-side helpers for the dark / light theme switch.
   app/lib/theme.ts

   "dark" is the approved editorial design (default); "light" is the white
   theme. The choice is persisted in localStorage and applied as a
   data-theme attribute on <html> — an inline script in the root layout
   applies it before first paint (no flash of the wrong theme).
   ========================================================================== */

import { site, type Theme } from "@/content/site";

export const THEME_STORAGE_KEY = "rb-theme";

export function isValidTheme(value: unknown): value is Theme {
  return value === "dark" || value === "light";
}

export function readTheme(): Theme {
  if (typeof window === "undefined") return site.defaultTheme;
  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isValidTheme(value) ? value : site.defaultTheme;
  } catch {
    return site.defaultTheme; /* storage unavailable — the default theme */
  }
}

export function writeTheme(theme: Theme): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    /* private mode — the toggle still works for this visit */
  }
}

export function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  window.dispatchEvent(new CustomEvent(THEME_CHANGED_EVENT));
}

/** Fires whenever the theme attribute changes (ThemeToggle + boot script). */
export const THEME_CHANGED_EVENT = "rb:theme-changed";

/** The theme currently applied to <html>. */
export function currentTheme(): Theme {
  const value = document.documentElement.dataset.theme;
  return value === "light" ? "light" : "dark";
}
