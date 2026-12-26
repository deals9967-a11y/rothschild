/* ==========================================================================
   ADMIN SETTINGS STORE — Vercel Global Config over HTTP
   app/lib/site-settings.ts

   The persistent home of the two client-editable settings:
   - admin_password  (PBKDF2 record, see app/lib/admin-password.ts)
   - gtm_id          (Google Tag Manager container id, e.g. GTM-ABC1234)

   Storage is a Vercel Global Config store (formerly Edge Config):
   - READS  go through the connection string in EDGE_CONFIG — the same
     URL the @vercel/global-config SDK uses. It is served from Vercel's
     edge cache, so reads stay fast everywhere, including in proxy.ts
     (Edge runtime). This module therefore uses plain fetch only — no
     Node-only APIs — so it is safe in every runtime.
   - WRITES go through the Vercel REST API
     (PATCH /v1/global-config/{id}/items) with a server-side token that
     has Global Config scope. The read SDK is deliberately not used for
     writes; the REST API is the documented write path.

   Environment:
   - EDGE_CONFIG                 — connection string Vercel injects when a
                                  Global Config store is connected to the
                                  project (https://…/ecfg_…?token=…).
   - GLOBAL_CONFIG_WRITE_TOKEN   — Vercel access token with Global Config
                                  scope, used for writes. SECRET.
   - VERCEL_TEAM_ID              — only when the store belongs to a team.
   ========================================================================== */

import { isValidGtmId } from "./settings-policy";

/* ---- stored shapes ------------------------------------------------------ */

/** The persisted password record. Never contains the plaintext password. */
export type StoredAdminPassword = {
  alg: "PBKDF2-SHA256";
  /** Random 16-byte salt, base64. */
  salt: string;
  /** PBKDF2 digest, base64. */
  hash: string;
  iterations: number;
  /** Bumped on every password change; invalidates older sessions. */
  gen: number;
  updatedAt: string;
};

export type StoredSettings = {
  adminPassword: StoredAdminPassword | null;
  gtmId: string | null;
};

export type SettingsRead =
  | { ok: true; settings: StoredSettings }
  | { ok: false; reason: "not-configured" | "unreachable"; message: string };

export type SettingsWrite =
  | { ok: true }
  | { ok: false; reason: "not-configured" | "error"; message: string };

/* ---- connection parsing -------------------------------------------------- */

type Connection = { baseUrl: string; id: string; token: string };

let cachedConnection: Connection | null | undefined;

/**
 * Parse the first connection string inside EDGE_CONFIG. The variable may
 * hold a comma-separated list (multi-store setups); the SDK reads the
 * first one as the default, so we do the same.
 */
export function connection(): Connection | null {
  if (cachedConnection !== undefined) return cachedConnection;
  cachedConnection = null;

  const raw = (process.env.EDGE_CONFIG ?? "").trim();
  if (!raw) return cachedConnection;
  const first = raw.split(",")[0].trim();
  if (!first) return cachedConnection;

  try {
    const url = new URL(first);
    const id = url.pathname.replace(/^\/+/, "").split("/")[0];
    const token = url.searchParams.get("token") ?? "";
    if (id && token) {
      cachedConnection = { baseUrl: url.origin, id, token };
    }
  } catch {
    /* malformed EDGE_CONFIG → treated as not configured */
  }
  return cachedConnection;
}

/** True when a Global Config store is reachable through EDGE_CONFIG. */
export function httpStoreConfigured(): boolean {
  return connection() !== null;
}

/** True when the environment can also WRITE settings (REST token present). */
export function httpWriteConfigured(): boolean {
  return httpStoreConfigured() && Boolean(process.env.GLOBAL_CONFIG_WRITE_TOKEN?.trim());
}

/* ---- defensive parsing of stored items ----------------------------------- */

function asPassword(value: unknown): StoredAdminPassword | null {
  if (typeof value !== "object" || value === null) return null;
  const record = value as Record<string, unknown>;
  const { alg, salt, hash, iterations, gen, updatedAt } = record;
  if (alg !== "PBKDF2-SHA256") return null;
  if (typeof salt !== "string" || typeof hash !== "string") return null;
  if (typeof iterations !== "number" || !Number.isFinite(iterations) || iterations < 1) return null;
  if (typeof gen !== "number" || !Number.isFinite(gen) || gen < 0) return null;
  return {
    alg,
    salt,
    hash,
    iterations: Math.floor(iterations),
    gen: Math.floor(gen),
    updatedAt: typeof updatedAt === "string" ? updatedAt : new Date(0).toISOString(),
  };
}

function asGtmId(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return isValidGtmId(trimmed) ? trimmed : null;
}

function parseItems(items: unknown): StoredSettings {
  const map = (typeof items === "object" && items !== null ? items : {}) as Record<string, unknown>;
  return {
    adminPassword: asPassword(map.admin_password),
    gtmId: asGtmId(map.gtm_id),
  };
}

/* ---- read ------------------------------------------------------------------ */

const READ_TIMEOUT_MS = 4_000;

/**
 * Read all settings straight from the Global Config store. Uncached on
 * purpose: callers that need freshness (login, session generation checks,
 * password changes) must see the live values.
 */
export async function readSettingsViaHttp(): Promise<SettingsRead> {
  const conn = connection();
  if (!conn) {
    return { ok: false, reason: "not-configured", message: "EDGE_CONFIG is not set." };
  }

  /* Cache-busting parameter + explicit no-cache headers, so the store
     is read live and never from a stale edge copy. /items first. */
  const bust = Date.now();
  const candidates = [
    `${conn.baseUrl}/${conn.id}/items?token=${encodeURIComponent(conn.token)}&_=${bust}`,
    `${conn.baseUrl}/${conn.id}?token=${encodeURIComponent(conn.token)}&_=${bust}`,
  ];

  let lastError = "";
  for (const url of candidates) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), READ_TIMEOUT_MS);
      const response = await fetch(url, {
        signal: controller.signal,
        cache: "no-store",
        headers: {
          Authorization: `Bearer ${conn.token}`,
          "Cache-Control": "no-cache",
        },
      });
      clearTimeout(timer);
      if (!response.ok) {
        lastError = `store answered ${response.status}`;
        console.log("[settings-read]", url.split("?")[0], response.status);
        continue;
      }
      const items = await response.json();
      console.log(
        "[settings-read]",
        url.split("?")[0],
        response.status,
        Object.keys((items ?? {}) as object),
      );
      return { ok: true, settings: parseItems(items) };
    } catch {
      lastError = "the settings store could not be reached";
    }
  }
  return {
    ok: false,
    reason: "unreachable",
    message: `The settings store is unavailable (${lastError}). Please try again shortly.`,
  };
}

/* ---- write ------------------------------------------------------------------ */

type WriteOperation =
  | { operation: "upsert"; key: string; value: unknown }
  | { operation: "delete"; key: string };

/**
 * Save settings through the Vercel REST API — the documented write path
 * for Global Config stores. Requires GLOBAL_CONFIG_WRITE_TOKEN.
 */
export async function writeSettingsViaHttp(
  upserts: { key: string; value: unknown }[],
  deletes: string[] = [],
): Promise<SettingsWrite> {
  const conn = connection();
  const token = process.env.GLOBAL_CONFIG_WRITE_TOKEN?.trim();
  if (!conn || !token) {
    return {
      ok: false,
      reason: "not-configured",
      message: "Settings cannot be saved yet — connect a Global Config store and set EDGE_CONFIG and GLOBAL_CONFIG_WRITE_TOKEN.",
    };
  }

  const items: WriteOperation[] = [
    ...upserts.map((item) => ({ operation: "upsert" as const, key: item.key, value: item.value })),
    ...deletes.map((key) => ({ operation: "delete" as const, key })),
  ];
  if (items.length === 0) return { ok: true };

  const body = JSON.stringify({ items });
  const teamId = process.env.VERCEL_TEAM_ID?.trim();
  /* Current API path first, the former Edge Config path as a fallback so
     older stores keep working. */
  const paths = ["/v1/global-config", "/v1/edge-config"];

  let lastError = "the write was rejected";
  for (const base of paths) {
    const url = new URL(`https://api.vercel.com${base}/${conn.id}/items`);
    if (teamId) url.searchParams.set("teamId", teamId);
    try {
      const response = await fetch(url, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body,
      });
      if (response.ok) return { ok: true };
      if (response.status === 404) {
        lastError = `endpoint ${base} answered 404`;
        continue; /* try the legacy path */
      }
      const detail = await response.text().catch(() => "");
      lastError = `the write was rejected (HTTP ${response.status}${detail ? `: ${detail.slice(0, 140)}` : ""})`;
      return { ok: false, reason: "error", message: `Could not save the settings — ${lastError}.` };
    } catch {
      lastError = "the write request could not be sent";
    }
  }
  return { ok: false, reason: "error", message: `Could not save the settings — ${lastError}.` };
}