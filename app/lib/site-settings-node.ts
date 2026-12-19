/* ==========================================================================
   ADMIN SETTINGS — Node-side resolver (server actions & route handlers)
   app/lib/site-settings-node.ts

   Chooses where settings live:
   1. Production: the Vercel Global Config store over HTTP (site-settings.ts).
   2. Local development without EDGE_CONFIG: a git-ignored JSON file, so
      the password-change and GTM flows can be developed and tested without
      any Vercel account. Never used in production — NODE_ENV=production
      disables the file store even if EDGE_CONFIG is missing, so a missing
      store on Vercel degrades to read-only "not configured", never to a
      pretend store.

   This module is only imported from Node-runtime entry points (server
   actions, /api/admin routes, the root layout) — never from proxy.ts.
   ========================================================================== */

import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { revalidateTag } from "next/cache";
import {
  httpStoreConfigured,
  readSettingsViaHttp,
  writeSettingsViaHttp,
  type SettingsRead,
  type SettingsWrite,
  type StoredAdminPassword,
} from "./site-settings";

const LOCAL_FILE = ".local-admin-settings.json";
const TRACKING_CACHE_TAG = "site-tracking";

/* ---- local development file store ------------------------------------------ */

function localFilePath(): string {
  return path.join(process.cwd(), LOCAL_FILE);
}

export function localStoreEnabled(): boolean {
  return process.env.NODE_ENV === "development" && !httpStoreConfigured();
}

async function readLocalStore(): Promise<SettingsRead> {
  try {
    const raw = await readFile(localFilePath(), "utf8");
    /* Same shape as the Global Config store: one key per setting. */
    const items = JSON.parse(raw) as Record<string, unknown>;
    const password = items.admin_password;
    return {
      ok: true,
      settings: {
        adminPassword:
          typeof password === "object" && password !== null
            ? (password as StoredAdminPassword)
            : null,
        gtmId: typeof items.gtm_id === "string" ? items.gtm_id : null,
      },
    };
  } catch {
    /* Missing or unreadable file → an empty store. */
    return { ok: true, settings: { adminPassword: null, gtmId: null } };
  }
}

async function writeLocalStore(
  upserts: { key: string; value: unknown }[],
  deletes: string[],
): Promise<SettingsWrite> {
  try {
    /* Rebuild the file from its current parsed shape, then apply changes. */
    const current = await readLocalStore();
    const next: Record<string, unknown> = {};
    if (current.ok && current.settings.adminPassword) next.admin_password = current.settings.adminPassword;
    if (current.ok && current.settings.gtmId) next.gtm_id = current.settings.gtmId;

    for (const upsert of upserts) next[upsert.key] = upsert.value;
    for (const key of deletes) delete next[key];

    await writeFile(localFilePath(), `${JSON.stringify(next, null, 2)}\n`, "utf8");
    return { ok: true };
  } catch {
    return { ok: false, reason: "error", message: "Could not save the settings file locally." };
  }
}

/* ---- unified API ------------------------------------------------------------- */

/**
 * The settings as they are right now — used by login (verify stored
 * password), the session generation check, and the settings endpoints.
 */
export async function readAdminSettings(): Promise<SettingsRead> {
  if (httpStoreConfigured()) return readSettingsViaHttp();
  if (localStoreEnabled()) return readLocalStore();
  return {
    ok: false,
    reason: "not-configured",
    message: "No settings store is configured. Connect a Vercel Global Config store to enable saving.",
  };
}

/**
 * Persist settings (and refresh the public tracking cache so a new GTM
 * id appears on the site without a redeploy).
 */
export async function writeAdminSettings(
  upserts: { key: string; value: unknown }[],
  deletes: string[] = [],
): Promise<SettingsWrite> {
  let result: SettingsWrite;
  if (httpStoreConfigured()) {
    result = await writeSettingsViaHttp(upserts, deletes);
  } else if (localStoreEnabled()) {
    result = await writeLocalStore(upserts, deletes);
  } else {
    result = {
      ok: false,
      reason: "not-configured",
      message: "No settings store is configured. Connect a Vercel Global Config store to enable saving.",
    };
  }
  if (result.ok) {
    /* New GTM id (or its removal) must be visible on the public pages
       immediately — invalidate the cached tracking settings (“max” keeps
       the freshly revalidated entry cached as long as possible). */
    try {
      revalidateTag(TRACKING_CACHE_TAG, "max");
    } catch {
      /* revalidation is best-effort; the cached value also expires on
         its own after the default window */
    }
  }
  return result;
}

/** True when the dashboard can save settings in this environment. */
export function settingsWritable(): boolean {
  return httpStoreConfigured() || localStoreEnabled();
}
