"use client";

import { useEffect, useMemo, useState } from "react";
import type { DashboardData } from "@/app/lib/admin-analytics";

/* ==========================================================================
   OWNER DASHBOARD — client view
   app/admin/Dashboard.tsx

   Fetches /api/admin/analytics?days=N and renders the whole dashboard
   in the site's visual language (ivory surfaces, navy ink, gold data).
   No chart library — the two charts are hand-built SVG so the dashboard
   stays dependency-free and pixel-identical to the brand.
   ========================================================================== */

type Payload = DashboardData | { ok: false; reason: string; message: string };

const PERIODS = [
  { days: 7, label: "Last 7 days" },
  { days: 28, label: "Last 28 days" },
  { days: 90, label: "Last 90 days" },
] as const;

const numberFormat = new Intl.NumberFormat("en-US");

function formatCount(value: number): string {
  if (Math.abs(value) >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (Math.abs(value) >= 10_000) return `${Math.round(value / 1000)}k`;
  return numberFormat.format(Math.round(value));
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

/* ---- the dashboard ---------------------------------------------------- */

export function Dashboard() {
  const [days, setDays] = useState<7 | 28 | 90>(7);
  /* `data` pairs the payload with the period it belongs to, so the
     skeleton shows while a different period is loading. */
  const [data, setData] = useState<{ days: number; payload: Payload | null }>({
    days: 0,
    payload: null,
  });
  const payload = data.payload;
  const loading = payload === null || data.days !== days;

  useEffect(() => {
    let active = true;
    fetch(`/api/admin/analytics?days=${days}`, { cache: "no-store" })
      .then((response) => response.json() as Promise<Payload>)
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
  }, [days]);

  const generatedLabel = useMemo(() => {
    if (!payload || !payload.ok) return "";
    return new Date(payload.generatedAt).toLocaleString("en-GB", {
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  }, [payload]);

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
          <h2>{payload.reason === "not-configured" ? "Google Analytics is not connected yet" : "Could not read Google Analytics"}</h2>
          <p>{payload.message}</p>
          {payload.reason === "not-configured" && (
            <ol className="admin-error-steps">
              <li>In Google Analytics: <strong>Admin → Property access management</strong> — add the service account email as <strong>Viewer</strong>.</li>
              <li>In your hosting environment variables, set <code>GA4_PROPERTY_ID</code>, <code>GA_SERVICE_ACCOUNT_EMAIL</code> and <code>GA_PRIVATE_KEY</code>.</li>
              <li>Redeploy, then open this page again. The full guide is in <code>GO-LIVE-GUIDE.md</code> → “Admin dashboard”.</li>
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
        </>
      )}
    </div>
  );
}
