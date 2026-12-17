/* ==========================================================================
   GA4 DATA API CLIENT — read-only, service-account authentication
   app/lib/ga4.ts

   Talks to the Google Analytics Data API v1 (runReport + runRealtimeReport)
   on behalf of the owner's dashboard:

     POST https://analyticsdata.googleapis.com/v1beta/properties/{id}:runReport
     POST https://analyticsdata.googleapis.com/v1beta/properties/{id}:runRealtimeReport

   Authentication follows Google's server-to-server OAuth 2.0 flow
   (https://developers.google.com/identity/protocols/oauth2/service-account):
   a JWT (RS256) signed with the service account's private key is
   exchanged for an access token at https://oauth2.googleapis.com/token.
   Implemented with Web Crypto only — no Google client dependency.

   Environment (see GO-LIVE-GUIDE.md for the 5-minute setup):
   - GA4_PROPERTY_ID          — numeric GA4 property id (Admin → Property
                                details), e.g. 123456789
   - GA_SERVICE_ACCOUNT_EMAIL — the service account's email address
   - GA_PRIVATE_KEY           — the service account JSON key's
                                "private_key" value (PEM, \n escapes OK)
   ========================================================================== */

const TOKEN_URL = "https://oauth2.googleapis.com/token";
const SCOPE = "https://www.googleapis.com/auth/analytics.readonly";
const API_BASE = "https://analyticsdata.googleapis.com/v1beta/properties";

export type GaConfigError = { ok: false; reason: "not-configured" | string };
export type GaRows = { dims: string[]; metrics: string[] }[];

export type GaError = {
  ok: false;
  reason: "auth" | "permission" | "quota" | "network" | "api";
  message: string;
};

const encoder = new TextEncoder();

function base64UrlFromBytes(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64UrlFromString(value: string): string {
  return base64UrlFromBytes(encoder.encode(value));
}

function base64Decode(value: string): Uint8Array<ArrayBuffer> {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(normalized + "=".repeat((4 - (normalized.length % 4)) % 4));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

/* -------------------------------------------------------------- config --- */

export function gaConfigured(): boolean {
  return Boolean(
    process.env.GA4_PROPERTY_ID &&
    process.env.GA_SERVICE_ACCOUNT_EMAIL &&
    process.env.GA_PRIVATE_KEY,
  );
}

/* --------------------------------------------------------------- token --- */

let cachedToken: { token: string; expiresAt: number } | null = null;

/** Exchange the service-account JWT for a bearer token (cached ~55 min). */
async function getAccessToken(): Promise<string> {
  const now = Date.now();
  if (cachedToken && cachedToken.expiresAt - 5 * 60_000 > now) {
    return cachedToken.token;
  }

  const clientEmail = process.env.GA_SERVICE_ACCOUNT_EMAIL as string;
  const rawKey = (process.env.GA_PRIVATE_KEY as string).replace(/\\n/g, "\n");
  const pemBody = rawKey
    .replace("-----BEGIN PRIVATE KEY-----", "")
    .replace("-----END PRIVATE KEY-----", "")
    .replace(/\s+/g, "");

  const header = { alg: "RS256", typ: "JWT" };
  const issuedAt = Math.floor(Date.now() / 1000);
  const claims = {
    iss: clientEmail,
    scope: SCOPE,
    aud: TOKEN_URL,
    iat: issuedAt,
    exp: issuedAt + 3600,
  };
  const unsigned = `${base64UrlFromString(JSON.stringify(header))}.${base64UrlFromString(
    JSON.stringify(claims),
  )}`;

  const privateKey = await crypto.subtle.importKey(
    "pkcs8",
    base64Decode(pemBody),
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    privateKey,
    encoder.encode(unsigned),
  );
  const assertion = `${unsigned}.${base64UrlFromBytes(new Uint8Array(signature))}`;

  const response = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw Object.assign(new Error(detail.slice(0, 400)), { status: response.status });
  }
  const data = (await response.json()) as { access_token: string; expires_in: number };
  cachedToken = {
    token: data.access_token,
    expiresAt: now + (data.expires_in ?? 3600) * 1000,
  };
  return data.access_token;
}

/* -------------------------------------------------------------- report --- */

async function callApi(
  method: "runReport" | "runRealtimeReport",
  body: Record<string, unknown>,
): Promise<Record<string, unknown>> {
  const propertyId = process.env.GA4_PROPERTY_ID as string;
  let response: Response;
  try {
    response = await fetch(`${API_BASE}/${propertyId}:${method}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${await getAccessToken()}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      cache: "no-store",
    });
  } catch (error) {
    throw Object.assign(new Error(`Could not reach Google Analytics: ${error}`), {
      reason: "network",
    });
  }
  if (!response.ok) {
    const status = response.status;
    const detail = (await response.text()).slice(0, 400);
    if (status === 401 || status === 400) {
      throw Object.assign(new Error(`Google rejected the credentials. ${detail}`), {
        reason: "auth",
      });
    }
    if (status === 403) {
      throw Object.assign(
        new Error(
          `The service account has no access to property ${propertyId}. ` +
            "Share the property with the service account email (Viewer).",
        ),
        { reason: "permission" },
      );
    }
    if (status === 429) {
      throw Object.assign(new Error("Google Analytics quota reached — retry in a minute."), {
        reason: "quota",
      });
    }
    throw Object.assign(new Error(detail || `Google Analytics error ${status}`), {
      reason: "api",
    });
  }
  return (await response.json()) as Record<string, unknown>;
}

type RunReportResponse = {
  rows?: { dimensionValues?: { value?: string }[]; metricValues?: { value?: string }[] }[];
};

/** Run a standard report; returns parallel arrays of dimensions + metrics. */
export async function runReport(
  body: Record<string, unknown>,
): Promise<{ ok: true; rows: GaRows } | GaError> {
  try {
    const json = (await callApi("runReport", body)) as RunReportResponse;
    return {
      ok: true,
      rows: (json.rows ?? []).map((row) => ({
        dims: (row.dimensionValues ?? []).map((d) => d.value ?? ""),
        metrics: (row.metricValues ?? []).map((m) => m.value ?? "0"),
      })),
    };
  } catch (error) {
    const reason =
      typeof (error as { reason?: string }).reason === "string"
        ? ((error as { reason: string }).reason as GaError["reason"])
        : "api";
    return { ok: false, reason, message: (error as Error).message };
  }
}

/** Run a realtime report (last 30 minutes). */
export async function runRealtimeReport(
  body: Record<string, unknown>,
): Promise<{ ok: true; rows: GaRows } | GaError> {
  try {
    const json = (await callApi("runRealtimeReport", body)) as RunReportResponse;
    return {
      ok: true,
      rows: (json.rows ?? []).map((row) => ({
        dims: (row.dimensionValues ?? []).map((d) => d.value ?? ""),
        metrics: (row.metricValues ?? []).map((m) => m.value ?? "0"),
      })),
    };
  } catch (error) {
    const reason =
      typeof (error as { reason?: string }).reason === "string"
        ? ((error as { reason: string }).reason as GaError["reason"])
        : "api";
    return { ok: false, reason, message: (error as Error).message };
  }
}
