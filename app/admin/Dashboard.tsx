"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { DashboardData } from "@/app/lib/admin-analytics";
import {
  GTM_ID_PATTERN,
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
} from "@/app/lib/settings-policy";

/* ==========================================================================
   OWNER DASHBOARD — client view
   app/admin/Dashboard.tsx

   Fetches /api/admin/analytics?days=N and renders the whole dashboard
   in the site's visual language (ivory surfaces, navy ink, gold data).
   No chart library — the two charts are hand-built SVG so the dashboard
   stays dependency-free and pixel-identical to the brand.

   Below the reports sits the settings area the owner manages alone:
   the sign-in password (Security) and the Google Tag Manager / Google
   Ads connection (Tracking).
   ========================================================================== */

type Payload = DashboardData | { ok: false; reason: string; message: string };

type SettingsPayload =
  | { ok: false; reason: string; message?: string }
  | {
      ok: true;
      gtmId: string | null;
      storeConfigured: boolean;
      canSave: boolean;
      passwordConfigured: boolean;
    };

const PERIODS = [
  { days: 7, label: "Last 7 days" },
  { days: 28, label: "Last 28 days" },
  { days: 90, label: "Last 90 days" },
] as const;

const numberFormat = new Intl.NumberFormat("en-US");
const costFormat = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function formatCount(value: number): string {
  if (Math.abs(value) >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (Math.abs(value) >= 10_000) return `${Math.round(value / 1000)}k`;
  return numberFormat.format(Math.round(value));
}

/** Ad costs arrive as plain numbers in the Ads account currency. */
function formatCost(value: number | null): string {
  if (value === null) return "—";
  return costFormat.format(value);
}

function formatDuration(seconds: number): string {
  const total = Math.max(0, Math.round(seconds));
  const minutes = Math.floor(total / 60);
  const rest = total % 60;
  if (minutes === 0) return `${rest}s`;
  return `${minutes}m ${rest}s`;
}

function formatDelta(delta: number | null | undefined): string {
  if (delta === null || delta === undefined) return "";
  const sign = delta >= 0 ? "+" : "−";
  return `${sign}${Math.abs(delta).toFixed(0)}%`;
}

/** A 401 means the session is gone (expired or password changed) —
    the cleanest response is the sign-in page, not an error card. */
function useSignInAgain(): () => void {
  const router = useRouter();
  return useCallback(() => {
    router.push("/admin/login");
  }, [router]);
}

/* --------------------------------------------------------------------- */

function KpiCard({
  label,
  value,
  delta,
  hint,
}: {
  label: string;
  value: string;
  delta?: number | null;
  hint?: string;
}) {
  const hasDelta = delta !== null && delta !== undefined;
  const up = (delta ?? 0) >= 0;
  return (
    <div className="admin-kpi">
      <p className="admin-kpi-label">{label}</p>
      <p className="admin-kpi-value">{value}</p>
      <p className="admin-kpi-foot">
        {hasDelta && (
          <span className={`admin-delta ${up ? "admin-delta--up" : "admin-delta--down"}`}>
            {up ? "▲" : "▼"} {formatDelta(delta)}
          </span>
        )}
        {hint && <span className="admin-kpi-hint">{hint}</span>}
      </p>
    </div>
  );
}

/* ---- the users/sessions chart ---------------------------------------- */

function TrendChart({ data }: { data: DashboardData["timeseries"] }) {
  const width = 720;
  const height = 240;
  const pad = { top: 16, right: 14, bottom: 30, left: 46 };
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;

  const points = data.length > 0 ? data : [];
  const maxValue = Math.max(
    1,
    ...points.map((point) => Math.max(point.activeUsers, point.sessions)),
  );
  const niceMax = Math.ceil(maxValue / 4) * 4 || 4;
  const stepX = points.length > 1 ? innerW / (points.length - 1) : 0;

  const x = (index: number) => pad.left + index * stepX;
  const y = (value: number) => pad.top + innerH - (value / niceMax) * innerH;

  const line = (key: "activeUsers" | "sessions") =>
    points.map((point, index) => `${index === 0 ? "M" : "L"}${x(index).toFixed(1)},${y(point[key]).toFixed(1)}`).join(" ");

  const area =
    points.length > 0
      ? `${line("activeUsers")} L${x(points.length - 1).toFixed(1)},${(pad.top + innerH).toFixed(1)} L${x(0).toFixed(1)},${(pad.top + innerH).toFixed(1)} Z`
      : "";

  const labelIndexes = points
    .map((_, index) => index)
    .filter(
      (index) =>
        index === 0 ||
        index === points.length - 1 ||
        (points.length > 6 && index === Math.floor(points.length / 2)),
    );

  return (
    <svg
      className="admin-chart"
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Visitors and sessions per day"
    >
      {[0.25, 0.5, 0.75, 1].map((fraction) => (
        <g key={fraction}>
          <line
            x1={pad.left}
            x2={width - pad.right}
            y1={pad.top + innerH * (1 - fraction)}
            y2={pad.top + innerH * (1 - fraction)}
            className="admin-chart-grid"
          />
          <text x={pad.left - 8} y={pad.top + innerH * (1 - fraction) + 4} className="admin-chart-tick" textAnchor="end">
            {formatCount(niceMax * fraction)}
          </text>
        </g>
      ))}
      {area && <path d={area} className="admin-chart-area" />}
      {points.length > 0 && <path d={line("activeUsers")} className="admin-chart-line admin-chart-line--gold" />}
      {points.length > 0 && <path d={line("sessions")} className="admin-chart-line admin-chart-line--navy" />}
      {labelIndexes.map((index) => (
        <text key={index} x={x(index)} y={height - 8} className="admin-chart-tick" textAnchor={index === 0 ? "start" : index === points.length - 1 ? "end" : "middle"}>
          {points[index].label}
        </text>
      ))}
    </svg>
  );
}

/* ---- horizontal bar lists ------------------------------------------- */

function BarList({
  rows,
  emptyText,
}: {
  rows: { name: string; value: number; meta?: string }[];
  emptyText: string;
}) {
  if (rows.length === 0) {
    return <p className="admin-empty">{emptyText}</p>;
  }
  const max = Math.max(...rows.map((row) => row.value), 1);
  return (
    <ul className="admin-bars">
      {rows.map((row) => (
        <li key={row.name}>
          <span className="admin-bar-head">
            <span className="admin-bar-name">{row.name}</span>
            <span className="admin-bar-value">
              {formatCount(row.value)}
              {row.meta ? ` · ${row.meta}` : ""}
            </span>
          </span>
          <span className="admin-bar-track">
            <span className="admin-bar-fill" style={{ width: `${Math.max(2, (row.value / max) * 100)}%` }} />
          </span>
        </li>
      ))}
    </ul>
  );
}

/* ---- settings: Security (password change) --------------------------- */

function SecurityCard({ passwordConfigured }: { passwordConfigured: boolean | null }) {
  const signInAgain = useSignInAgain();
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<{ tone: "ok" | "err"; text: string } | null>(null);
  /* Once a password has been set from here, the “default password” note
     is gone for this visit — no reload needed. */
  const [ownPasswordActive, setOwnPasswordActive] = useState(false);
  const showDefaultNote = passwordConfigured === false && !ownPasswordActive;

  const clientValid =
    current.length > 0 &&
    next.length >= PASSWORD_MIN_LENGTH &&
    next === confirm &&
    next !== current;

  const submit = async () => {
    setBusy(true);
    setNote(null);
    try {
      const response = await fetch("/api/admin/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword: current,
          newPassword: next,
          confirmPassword: confirm,
        }),
      });
      const json = (await response.json()) as {
        ok: boolean;
        reason?: string;
        message?: string;
      };
      if (
        response.status === 401 &&
        json.reason === "unauthorized" &&
        !json.message?.includes("incorrect")
      ) {
        /* Session expired (wrong-current-password errors stay inline). */
        signInAgain();
        return;
      }
      if (json.ok) {
        setCurrent("");
        setNext("");
        setConfirm("");
        setOwnPasswordActive(true);
        setNote({ tone: "ok", text: json.message ?? "Password updated." });
      } else {
        setNote({ tone: "err", text: json.message ?? "The password could not be updated." });
      }
    } catch {
      setNote({ tone: "err", text: "Could not reach the server. Please try again." });
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="card admin-panel admin-setting-card" aria-labelledby="admin-security">
      <div className="admin-panel-head">
        <h2 id="admin-security">Security — sign-in password</h2>
      </div>
      {showDefaultNote && (
        <p className="admin-setup" role="note">
          You are using the default password. Set your own now — it takes
          effect immediately and this browser stays signed in.
        </p>
      )}
      <form
        className="admin-form"
        onSubmit={(event) => {
          event.preventDefault();
          if (clientValid && !busy) void submit();
        }}
      >
        <div className="admin-field">
          <label className="admin-label" htmlFor="pw-current">
            Current password
          </label>
          <input
            id="pw-current"
            className="admin-input"
            type="password"
            autoComplete="current-password"
            value={current}
            onChange={(event) => setCurrent(event.target.value)}
            maxLength={PASSWORD_MAX_LENGTH}
            required
          />
        </div>
        <div className="admin-field">
          <label className="admin-label" htmlFor="pw-next">
            New password
          </label>
          <input
            id="pw-next"
            className="admin-input"
            type="password"
            autoComplete="new-password"
            value={next}
            onChange={(event) => setNext(event.target.value)}
            minLength={PASSWORD_MIN_LENGTH}
            maxLength={PASSWORD_MAX_LENGTH}
            required
          />
          <p className="admin-hint">At least {PASSWORD_MIN_LENGTH} characters.</p>
        </div>
        <div className="admin-field">
          <label className="admin-label" htmlFor="pw-confirm">
            Confirm new password
          </label>
          <input
            id="pw-confirm"
            className="admin-input"
            type="password"
            autoComplete="new-password"
            value={confirm}
            onChange={(event) => setConfirm(event.target.value)}
            maxLength={PASSWORD_MAX_LENGTH}
            required
          />
        </div>
        {note && <p className={`admin-msg admin-msg--${note.tone}`} role="status">{note.text}</p>}
        <div className="admin-btn-row">
          <button
            className="admin-btn admin-btn--primary"
            type="submit"
            disabled={busy || !clientValid}
          >
            {busy ? "Saving…" : "Update password"}
          </button>
        </div>
      </form>
    </section>
  );
}

/* ---- settings: Tracking (Google Tag Manager / Ads) ------------------- */

function TrackingCard({ settings }: { settings: SettingsPayload | null }) {
  const [gtmId, setGtmId] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<{ tone: "ok" | "err"; text: string } | null>(null);

  /* loadedSettings is the successful GET payload (null while loading or
     on error); the error card below handles the failure shape. */
  const loadedSettings = settings && settings.ok ? settings : null;
  const savedId = loadedSettings ? loadedSettings.gtmId : null;

  /* When a fresh settings payload arrives, adopt its id into the field —
     the React "adjust state during render" pattern (setState during
     render is the documented way to mirror prop-derived resets). */
  const [seenSettings, setSeenSettings] = useState<SettingsPayload | null>(settings);
  if (settings !== seenSettings) {
    setSeenSettings(settings);
    if (settings && settings.ok) setGtmId(settings.gtmId ?? "");
  }

  const clientValid = gtmId.trim() === "" || GTM_ID_PATTERN.test(gtmId.trim());
  const dirty = loadedSettings !== null && gtmId.trim() !== (savedId ?? "");

  const save = async () => {
    setBusy(true);
    setNote(null);
    try {
      const response = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ gtmId: gtmId.trim() }),
      });
      const json = (await response.json()) as { ok: boolean; message?: string };
      if (json.ok) {
        setNote({ tone: "ok", text: json.message ?? "Saved." });
      } else {
        setNote({ tone: "err", text: json.message ?? "Could not save the Tag Manager id." });
      }
    } catch {
      setNote({ tone: "err", text: "Could not reach the server. Please try again." });
    } finally {
      setBusy(false);
    }
  };

  if (settings && !settings.ok) {
    return (
      <section className="card admin-panel admin-setting-card" aria-labelledby="admin-tracking">
        <div className="admin-panel-head">
          <h2 id="admin-tracking">Tracking &amp; Google Ads</h2>
        </div>
        <p className="admin-setup" role="alert">
          {settings.reason === "store"
            ? (settings.message ?? "The settings store is unavailable right now.")
            : "Tracking settings could not be loaded. Please refresh the page."}
        </p>
      </section>
    );
  }

  return (
    <section className="card admin-panel admin-setting-card" aria-labelledby="admin-tracking">
      <div className="admin-panel-head">
        <h2 id="admin-tracking">Tracking &amp; Google Ads</h2>
        {savedId && <span className="admin-panel-note admin-status admin-status--on">Connected</span>}
      </div>
      <p className="admin-setting-copy">
        Paste the Google Tag Manager container id (looks like{" "}
        <code>GTM-ABC1234</code>). Once saved, the container loads on every
        public page — your advertising specialist then manages conversion
        tags and triggers inside{" "}
        <a
          className="link-inline"
          href="https://tagmanager.google.com/"
          target="_blank"
          rel="noreferrer noopener"
        >
          Google Tag Manager
        </a>{" "}
        without touching the website. Verify the setup with{" "}
        <a
          className="link-inline"
          href="https://tagassistant.google.com/"
          target="_blank"
          rel="noreferrer noopener"
        >
          Tag Assistant
        </a>
        .
      </p>
      {loadedSettings && !loadedSettings.canSave && (
        <p className="admin-setup" role="note">
          Saving needs a one-time setup on the hosting side: connect a
          Global Config store to the project and set{" "}
          <code>EDGE_CONFIG</code> plus <code>GLOBAL_CONFIG_WRITE_TOKEN</code>{" "}
          (see the delivery notes), then this field unlocks.
        </p>
      )}
      <form
        className="admin-form"
        onSubmit={(event) => {
          event.preventDefault();
          if (clientValid && !busy && loadedSettings?.canSave) void save();
        }}
      >
        <div className="admin-field">
          <label className="admin-label" htmlFor="gtm-id">
            Google Tag Manager container id
          </label>
          <input
            id="gtm-id"
            className="admin-input"
            type="text"
            placeholder="GTM-ABC1234"
            value={gtmId}
            onChange={(event) => setGtmId(event.target.value)}
            maxLength={20}
            aria-invalid={!clientValid || undefined}
          />
          {!clientValid && (
            <p className="admin-msg admin-msg--err" role="alert">
              A container id looks like GTM-ABC1234 — letters and digits only.
            </p>
          )}
          <p className="admin-hint">
            Leave empty and save to remove the container from the site.
          </p>
        </div>
        {note && <p className={`admin-msg admin-msg--${note.tone}`} role="status">{note.text}</p>}
        <div className="admin-btn-row">
          <button
            className="admin-btn admin-btn--primary"
            type="submit"
            disabled={busy || !clientValid || !loadedSettings?.canSave || !dirty}
          >
            {busy ? "Saving…" : savedId ? "Update container" : "Connect Tag Manager"}
          </button>
        </div>
      </form>
    </section>
  );
}

/* ---- the dashboard ---------------------------------------------------- */

export function Dashboard() {
  const signInAgain = useSignInAgain();
  const [days, setDays] = useState<7 | 28 | 90>(7);
  /* `data` pairs the payload with the period it belongs to, so the
     skeleton shows while a different period is loading. */
  const [data, setData] = useState<{ days: number; payload: Payload | null }>({
    days: 0,
    payload: null,
  });
  const [settings, setSettings] = useState<SettingsPayload | null>(null);
  const payload = data.payload;
  const loading = payload === null || data.days !== days;

  useEffect(() => {
    let active = true;
    fetch(`/api/admin/analytics?days=${days}`, { cache: "no-store" })
      .then((response) => {
        if (response.status === 401) {
          signInAgain();
          throw new Error("unauthorized");
        }
        return response.json() as Promise<Payload>;
      })
      .then((json) => {
        if (active) setData({ days, payload: json });
      })
      .catch(() => {
        if (active) {
          setData({
            days,
            payload: {
              ok: false,
              reason: "network",
              message: "Could not load the dashboard data. Please refresh the page.",
            },
          });
        }
      });
    return () => {
      active = false;
    };
  }, [days, signInAgain]);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/settings", { cache: "no-store" })
      .then((response) => {
        if (response.status === 401) {
          signInAgain();
          throw new Error("unauthorized");
        }
        return response.json() as Promise<SettingsPayload>;
      })
      .then((json) => {
        if (active) setSettings(json);
      })
      .catch(() => {
        if (active) setSettings({ ok: false, reason: "network", message: "" });
      });
    return () => {
      active = false;
    };
  }, [signInAgain]);

  const generatedLabel = useMemo(() => {
    if (!payload || !payload.ok) return "";
    return new Date(payload.generatedAt).toLocaleString("en-GB", {
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  }, [payload]);

  const periodNote = `last ${days} days`;

  return (
    <div className="admin">
      {/* ===== header band ===== */}
      <div className="admin-head">
        <div>
          <p className="kicker kicker--center admin-head-kicker">Owner Dashboard</p>
          <h1 className="admin-head-title">How the website is performing</h1>
          <p className="admin-head-sub">
            {loading ? "Loading…" : payload?.ok ? `Data refreshed ${generatedLabel} · cached up to 10 minutes` : "Google Analytics connection issue"}
          </p>
        </div>
        <div className="admin-head-actions">
          <div className="admin-periods" role="group" aria-label="Date range">
            {PERIODS.map((period) => (
              <button
                key={period.days}
                type="button"
                className={`admin-period${days === period.days ? " is-active" : ""}`}
                onClick={() => setDays(period.days)}
              >
                {period.label}
              </button>
            ))}
          </div>
          <form action="/api/admin/logout" method="post">
            <button className="admin-logout" type="submit">Sign out</button>
          </form>
        </div>
      </div>

      {/* ===== error states ===== */}
      {payload && !payload.ok && (
        <div className="admin-error card" role="alert">
          <h2>
            {payload.reason === "not-configured"
              ? "Google Analytics is not connected yet"
              : payload.reason === "store-unavailable"
                ? "The settings store is unavailable"
                : "Could not read Google Analytics"}
          </h2>
          <p>{payload.message}</p>
          {payload.reason === "not-configured" && (
            <ol className="admin-error-steps">
              <li>In Google Analytics: <strong>Admin → Property access management</strong> — add the service account email as <strong>Viewer</strong>.</li>
              <li>In your hosting environment variables, set <code>GA4_PROPERTY_ID</code>, <code>GA_SERVICE_ACCOUNT_EMAIL</code> and <code>GA_PRIVATE_KEY</code>.</li>
              <li>Redeploy, then open this page again.</li>
            </ol>
          )}
        </div>
      )}

      {/* ===== loading skeleton ===== */}
      {loading && !payload?.ok && <div className="admin-skeleton" aria-hidden="true" />}

      {/* ===== dashboard body ===== */}
      {payload && payload.ok && (
        <>
          <div className="admin-realtime card">
            <div className="admin-realtime-dot" aria-hidden="true" />
            <div>
              <p className="admin-realtime-count">
                {formatCount(payload.realtime.activeUsers)}{" "}
                <span>
                  {payload.realtime.activeUsers === 1 ? "visitor" : "visitors"} on the site right now
                </span>
              </p>
              {payload.realtime.screens.length > 0 && (
                <p className="admin-realtime-screens">
                  Reading: {payload.realtime.screens.slice(0, 3).map((screen) => screen.name).join(" · ")}
                </p>
              )}
            </div>
            <span className="admin-realtime-badge">Live · last 30 minutes</span>
          </div>

          <div className="admin-kpis">
            <KpiCard label="Active users" value={formatCount(payload.overview.activeUsers)} delta={payload.overview.deltas.activeUsers} hint={`+${formatCount(payload.overview.newUsers)} new`} />
            <KpiCard label="Sessions" value={formatCount(payload.overview.sessions)} delta={payload.overview.deltas.sessions} hint={`${formatCount(payload.overview.engagedSessions)} engaged`} />
            <KpiCard label="Page views" value={formatCount(payload.overview.screenPageViews)} delta={payload.overview.deltas.screenPageViews} />
            <KpiCard label="Key events" value={formatCount(payload.overview.keyEvents)} delta={payload.overview.deltas.keyEvents} hint="WhatsApp, forms, reads" />
            <KpiCard label="Avg. session" value={formatDuration(payload.overview.averageSessionDuration)} delta={payload.overview.deltas.averageSessionDuration} />
            <KpiCard label="Bounce rate" value={`${Math.round(payload.overview.bounceRate * 100)}%`} hint="lower is better" />
          </div>

          <section className="card admin-panel admin-panel--wide" aria-labelledby="admin-trend">
            <div className="admin-panel-head">
              <h2 id="admin-trend">Visitors &amp; sessions per day</h2>
              <p className="admin-legend">
                <span className="admin-legend-swatch admin-legend-swatch--gold" /> Users
                <span className="admin-legend-swatch admin-legend-swatch--navy" /> Sessions
              </p>
            </div>
            <TrendChart data={payload.timeseries} />
          </section>

          <section className="card admin-panel" aria-labelledby="admin-pages">
            <div className="admin-panel-head">
              <h2 id="admin-pages">Most-read pages</h2>
              <span className="admin-panel-note">last 28 days</span>
            </div>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th scope="col">Page</th>
                    <th scope="col" className="admin-num">Views</th>
                    <th scope="col" className="admin-num">Readers</th>
                  </tr>
                </thead>
                <tbody>
                  {payload.pages.map((page) => (
                    <tr key={page.path + page.title}>
                      <td className="admin-td-title">
                        <span className="admin-page-title">{page.title}</span>
                        <span className="admin-page-path">{page.path}</span>
                      </td>
                      <td className="admin-num">{formatCount(page.views)}</td>
                      <td className="admin-num">{formatCount(page.users)}</td>
                    </tr>
                  ))}
                  {payload.pages.length === 0 && (
                    <tr>
                      <td colSpan={3} className="admin-empty">No page views recorded in this period yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <section className="card admin-panel" aria-labelledby="admin-events">
            <div className="admin-panel-head">
              <h2 id="admin-events">Tracked events</h2>
              <span className="admin-panel-note">last 28 days</span>
            </div>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th scope="col">Event</th>
                    <th scope="col" className="admin-num">Count</th>
                  </tr>
                </thead>
                <tbody>
                  {payload.events.map((event) => (
                    <tr key={event.name}>
                      <td>
                        {event.name}
                        {event.keyEvents > 0 && (
                          <span className="admin-key-badge" title="Marked as a key event in GA4">
                            key
                          </span>
                        )}
                      </td>
                      <td className="admin-num">{formatCount(event.count)}</td>
                    </tr>
                  ))}
                  {payload.events.length === 0 && (
                    <tr>
                      <td colSpan={2} className="admin-empty">No events recorded yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <section className="card admin-panel admin-panel--third" aria-labelledby="admin-channels">
            <div className="admin-panel-head">
              <h2 id="admin-channels">Where visitors come from</h2>
              <span className="admin-panel-note">last 28 days</span>
            </div>
            <BarList
              rows={payload.channels.map((channel) => ({
                name: channel.name,
                value: channel.sessions,
                meta: `${formatCount(channel.users)} users`,
              }))}
              emptyText="No traffic sources recorded in this period yet."
            />
          </section>

          <section className="card admin-panel admin-panel--third" aria-labelledby="admin-sources">
            <div className="admin-panel-head">
              <h2 id="admin-sources">Traffic sources</h2>
              <span className="admin-panel-note">{periodNote}</span>
            </div>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th scope="col">Source / Medium</th>
                    <th scope="col" className="admin-num">Sessions</th>
                    <th scope="col" className="admin-num">Key events</th>
                  </tr>
                </thead>
                <tbody>
                  {payload.sources.map((source) => (
                    <tr key={source.name}>
                      <td className="admin-td-title">
                        <span className="admin-page-title">{source.name}</span>
                        <span className="admin-page-path">{formatCount(source.users)} users</span>
                      </td>
                      <td className="admin-num">{formatCount(source.sessions)}</td>
                      <td className="admin-num">{formatCount(source.keyEvents)}</td>
                    </tr>
                  ))}
                  {payload.sources.length === 0 && (
                    <tr>
                      <td colSpan={3} className="admin-empty">
                        No traffic recorded in this period yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <section className="card admin-panel admin-panel--third" aria-labelledby="admin-devices">
            <div className="admin-panel-head">
              <h2 id="admin-devices">Devices</h2>
              <span className="admin-panel-note">last 28 days</span>
            </div>
            <BarList
              rows={payload.devices.map((device) => ({
                name: device.name,
                value: device.sessions,
                meta: `${Math.round(device.share)}%`,
              }))}
              emptyText="No device data recorded yet."
            />
          </section>

          <section className="card admin-panel admin-panel--third" aria-labelledby="admin-countries">
            <div className="admin-panel-head">
              <h2 id="admin-countries">Top countries</h2>
              <span className="admin-panel-note">last 28 days</span>
            </div>
            <BarList
              rows={payload.countries.map((country) => ({
                name: country.name,
                value: country.users,
              }))}
              emptyText="No countries recorded in this period yet."
            />
          </section>

          <section className="card admin-panel admin-panel--wide" aria-labelledby="admin-campaigns">
            <div className="admin-panel-head">
              <h2 id="admin-campaigns">Campaign performance</h2>
              <span className="admin-panel-note">{periodNote}</span>
            </div>
            <div className="admin-table-wrap">
              <table className="admin-table admin-table--wide">
                <thead>
                  <tr>
                    <th scope="col">Campaign</th>
                    <th scope="col" className="admin-num">Sessions</th>
                    <th scope="col" className="admin-num">Key events</th>
                    {payload.campaignAdsMetrics && (
                      <>
                        <th scope="col" className="admin-num">Ad clicks</th>
                        <th scope="col" className="admin-num">Ad cost</th>
                        <th scope="col" className="admin-num">Cost / key event</th>
                      </>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {payload.campaigns.map((campaign) => (
                    <tr key={campaign.name}>
                      <td className="admin-td-title">
                        <span className="admin-page-title">{campaign.name}</span>
                        <span className="admin-page-path">{formatCount(campaign.users)} users</span>
                      </td>
                      <td className="admin-num">{formatCount(campaign.sessions)}</td>
                      <td className="admin-num">{formatCount(campaign.keyEvents)}</td>
                      {payload.campaignAdsMetrics && (
                        <>
                          <td className="admin-num">{formatCount(campaign.adClicks ?? 0)}</td>
                          <td className="admin-num">{formatCost(campaign.adCost)}</td>
                          <td className="admin-num">{formatCost(campaign.costPerKeyEvent)}</td>
                        </>
                      )}
                    </tr>
                  ))}
                  {payload.campaigns.length === 0 && (
                    <tr>
                      <td colSpan={payload.campaignAdsMetrics ? 6 : 3} className="admin-empty">
                        No campaign traffic yet. Google Ads campaigns appear here automatically
                        once the Ads account is linked to Google Analytics — and links shared
                        with a campaign name (e.g. WhatsApp broadcasts) appear as well.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            {payload.campaignAdsMetrics && (
              <p className="admin-panel-note admin-cost-note">
                Ad cost figures are reported in your Google Ads account currency.
              </p>
            )}
          </section>
        </>
      )}

      {/* ===== settings area — available even without analytics ===== */}
      <div className="admin-settings-head">
        <p className="kicker kicker--center admin-head-kicker">Dashboard settings</p>
        <h2 className="admin-settings-title">Manage sign-in &amp; tracking</h2>
      </div>
      <div className="admin-setting-grid">
        <SecurityCard passwordConfigured={settings?.ok ? settings.passwordConfigured : null} />
        <TrackingCard settings={settings} />
      </div>
    </div>
  );
}
