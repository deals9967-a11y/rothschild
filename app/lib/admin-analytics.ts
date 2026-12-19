/* ==========================================================================
   ADMIN DASHBOARD DATA — one assembled payload for /api/admin/analytics
   app/lib/admin-analytics.ts

   Runs the GA4 reports the dashboard needs (overview with previous-period
   comparison, time series, top pages / events / channels / devices /
   countries, and a realtime snapshot), then shapes them for the UI.
   Results are cached in memory for 10 minutes so several opens of the
   dashboard do not re-spend Google's API quota.
   ========================================================================== */

import { gaConfigured, runReport, runRealtimeReport, type GaError } from "./ga4";

export type DashboardError = GaError | { ok: false; reason: "not-configured"; message: string };

export type DashboardData = {
  ok: true;
  generatedAt: string;
  days: number;
  overview: {
    activeUsers: number;
    newUsers: number;
    sessions: number;
    engagedSessions: number;
    screenPageViews: number;
    keyEvents: number;
    averageSessionDuration: number;
    bounceRate: number;
    /** Percent change vs the previous period, null when no baseline. */
    deltas: Partial<Record<OverviewKey, number | null>>;
  };
  timeseries: { date: string; label: string; activeUsers: number; sessions: number; screenPageViews: number }[];
  pages: { title: string; path: string; views: number; users: number }[];
  events: { name: string; count: number; keyEvents: number }[];
  channels: { name: string; sessions: number; users: number }[];
  /** Sources (sessionSourceMedium) follow the selected period. */
  sources: { name: string; sessions: number; users: number; keyEvents: number }[];
  /** Campaigns (sessionCampaignName) follow the selected period. Rows for
      direct/not-set traffic are filtered out — this table is about
      campaigns, not about generic traffic. */
  campaigns: {
    name: string;
    sessions: number;
    users: number;
    keyEvents: number;
    adClicks: number | null;
    adCost: number | null;
    costPerKeyEvent: number | null;
  }[];
  /** False when Google Ads cost metrics were unavailable for this
      property (no Ads link yet) — the cost columns are hidden. */
  campaignAdsMetrics: boolean;
  devices: { name: string; sessions: number; share: number }[];
  countries: { name: string; users: number }[];
  realtime: { activeUsers: number; screens: { name: string; users: number }[] };
};

type OverviewKey =
  | "activeUsers"
  | "sessions"
  | "screenPageViews"
  | "keyEvents"
  | "engagedSessions"
  | "averageSessionDuration";

const CACHE_TTL_MS = 10 * 60 * 1000;
const cache = new Map<number, { at: number; data: DashboardData }>();

/* ---- helpers ------------------------------------------------------------- */

function isoDaysAgo(days: number): string {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() - days);
  return date.toISOString().slice(0, 10);
}

function parseNumber(value: string): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function delta(current: number, previous: number): number | null {
  if (previous === 0) return current > 0 ? null : 0;
  return ((current - previous) / previous) * 100;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function labelForDate(yyyymmdd: string): string {
  const month = MONTHS[Number(yyyymmdd.slice(4, 6)) - 1] ?? "";
  return `${Number(yyyymmdd.slice(6, 8))} ${month}`;
}

/* ---- report builders ------------------------------------------------------ */

async function report(body: Record<string, unknown>) {
  return runReport(body);
}

async function fetchOverview(days: number) {
  const metrics = [
    { name: "activeUsers" },
    { name: "newUsers" },
    { name: "sessions" },
    { name: "engagedSessions" },
    { name: "screenPageViews" },
    { name: "keyEvents" },
    { name: "averageSessionDuration" },
    { name: "bounceRate" },
  ];
  // One report, two date ranges → row 0 = current period, row 1 = previous.
  const result = await report({
    metrics,
    dateRanges: [
      { startDate: isoDaysAgo(days - 1), endDate: "today" },
      { startDate: isoDaysAgo(2 * days - 1), endDate: isoDaysAgo(days) },
    ],
  });
  if (!result.ok) return result;
  const rows = result.rows;
  const current = rows[0]?.metrics ?? [];
  const previous = rows[1]?.metrics ?? [];
  const currentNums = current.map(parseNumber);
  const previousNums = previous.map(parseNumber);

  return {
    ok: true as const,
    overview: {
      activeUsers: currentNums[0] ?? 0,
      newUsers: currentNums[1] ?? 0,
      sessions: currentNums[2] ?? 0,
      engagedSessions: currentNums[3] ?? 0,
      screenPageViews: currentNums[4] ?? 0,
      keyEvents: currentNums[5] ?? 0,
      averageSessionDuration: currentNums[6] ?? 0,
      bounceRate: currentNums[7] ?? 0,
    },
    previous: {
      activeUsers: previousNums[0] ?? 0,
      sessions: previousNums[2] ?? 0,
      screenPageViews: previousNums[4] ?? 0,
      keyEvents: previousNums[5] ?? 0,
      engagedSessions: previousNums[3] ?? 0,
      averageSessionDuration: previousNums[6] ?? 0,
    },
  };
}

async function fetchTimeseries(days: number) {
  const result = await report({
    dimensions: [{ name: "date" }],
    metrics: [
      { name: "activeUsers" },
      { name: "sessions" },
      { name: "screenPageViews" },
    ],
    dateRanges: [{ startDate: isoDaysAgo(days - 1), endDate: "today" }],
    orderBys: [{ dimension: { dimensionName: "date" } }],
    limit: 400,
  });
  if (!result.ok) return result;
  return {
    ok: true as const,
    timeseries: result.rows.map((row) => ({
      date: row.dims[0] ?? "",
      label: labelForDate(row.dims[0] ?? ""),
      activeUsers: parseNumber(row.metrics[0]),
      sessions: parseNumber(row.metrics[1]),
      screenPageViews: parseNumber(row.metrics[2]),
    })),
  };
}

async function fetchPages() {
  const result = await report({
    dimensions: [{ name: "pageTitle" }, { name: "pagePath" }],
    metrics: [{ name: "screenPageViews" }, { name: "activeUsers" }],
    dateRanges: [{ startDate: isoDaysAgo(27), endDate: "today" }],
    orderBys: [{ metric: { metricName: "screenPageViews" }, desc: true }],
    limit: 8,
  });
  if (!result.ok) return result;
  return {
    ok: true as const,
    pages: result.rows.map((row) => ({
      title: (row.dims[0] || row.dims[1] || "—").slice(0, 80),
      path: row.dims[1] ?? "",
      views: parseNumber(row.metrics[0]),
      users: parseNumber(row.metrics[1]),
    })),
  };
}

async function fetchEvents() {
  const result = await report({
    dimensions: [{ name: "eventName" }],
    metrics: [{ name: "eventCount" }, { name: "keyEvents" }],
    dateRanges: [{ startDate: isoDaysAgo(27), endDate: "today" }],
    orderBys: [{ metric: { metricName: "eventCount" }, desc: true }],
    limit: 12,
  });
  if (!result.ok) return result;
  return {
    ok: true as const,
    events: result.rows.map((row) => ({
      name: row.dims[0] ?? "",
      count: parseNumber(row.metrics[0]),
      keyEvents: parseNumber(row.metrics[1]),
    })),
  };
}

async function fetchChannels() {
  const result = await report({
    dimensions: [{ name: "sessionDefaultChannelGroup" }],
    metrics: [{ name: "sessions" }, { name: "activeUsers" }],
    dateRanges: [{ startDate: isoDaysAgo(27), endDate: "today" }],
    orderBys: [{ metric: { metricName: "sessions" }, desc: true }],
    limit: 8,
  });
  if (!result.ok) return result;
  return {
    ok: true as const,
    channels: result.rows.map((row) => ({
      name: row.dims[0] ?? "",
      sessions: parseNumber(row.metrics[0]),
      users: parseNumber(row.metrics[1]),
    })),
  };
}

/** Traffic sources (sessionSourceMedium) for the selected period — the
    detailed “where do visitors come from” view, e.g. google / organic,
    google / cpc (Google Ads), whatsapp / referral, direct / none. */
async function fetchSources(days: number) {
  const result = await report({
    dimensions: [{ name: "sessionSourceMedium" }],
    metrics: [{ name: "sessions" }, { name: "activeUsers" }, { name: "keyEvents" }],
    dateRanges: [{ startDate: isoDaysAgo(days - 1), endDate: "today" }],
    orderBys: [{ metric: { metricName: "sessions" }, desc: true }],
    limit: 10,
  });
  if (!result.ok) return result;
  return {
    ok: true as const,
    sources: result.rows.map((row) => ({
      name: row.dims[0] ?? "—",
      sessions: parseNumber(row.metrics[0]),
      users: parseNumber(row.metrics[1]),
      keyEvents: parseNumber(row.metrics[2]),
    })),
  };
}

/* Campaign rows that are not really campaigns. "(direct)" and "(not set)"
   carry no campaign information — they are noise in this table. */
const NON_CAMPAIGNS = new Set(["(direct)", "(not set)"]);

/** Campaign performance for the selected period. Google Ads campaigns
    appear automatically once the Ads account is linked to GA4 and
    auto-tagging is on; manual UTM campaigns appear from their
    utm_campaign values. Cost metrics are requested too, but not every
    property can return them (no Ads link yet) — in that case the table
    degrades to sessions/users/key events instead of failing. */
async function fetchCampaigns(days: number) {
  const dimension = [{ name: "sessionCampaignName" }];
  const dateRange = { startDate: isoDaysAgo(days - 1), endDate: "today" };
  const order = { metric: { metricName: "sessions" }, desc: true } as const;

  const full = await report({
    dimensions: dimension,
    metrics: [
      { name: "sessions" },
      { name: "activeUsers" },
      { name: "keyEvents" },
      { name: "advertiserAdClicks" },
      { name: "advertiserAdCost" },
      { name: "advertiserAdCostPerKeyEvent" },
    ],
    dateRanges: [dateRange],
    orderBys: [order],
    limit: 12,
  });

  let rows: { dims: string[]; metrics: string[] }[];
  let adsMetrics = true;
  if (full.ok) {
    rows = full.rows;
  } else {
    /* Retry without the Ads cost metrics — most commonly the property
       simply has no Google Ads link yet. */
    const basic = await report({
      dimensions: dimension,
      metrics: [{ name: "sessions" }, { name: "activeUsers" }, { name: "keyEvents" }],
      dateRanges: [dateRange],
      orderBys: [order],
      limit: 12,
    });
    if (!basic.ok) return basic;
    rows = basic.rows;
    adsMetrics = false;
  }

  const campaigns = rows
    .map((row) => ({
      name: row.dims[0] ?? "",
      sessions: parseNumber(row.metrics[0]),
      users: parseNumber(row.metrics[1]),
      keyEvents: parseNumber(row.metrics[2]),
      adClicks: adsMetrics ? parseNumber(row.metrics[3]) : null,
      adCost: adsMetrics ? parseNumber(row.metrics[4]) : null,
      costPerKeyEvent: adsMetrics ? parseNumber(row.metrics[5]) : null,
    }))
    .filter((row) => !NON_CAMPAIGNS.has(row.name))
    .slice(0, 8);

  return { ok: true as const, campaigns, adsMetrics };
}

async function fetchDevices() {
  const result = await report({
    dimensions: [{ name: "deviceCategory" }],
    metrics: [{ name: "sessions" }],
    dateRanges: [{ startDate: isoDaysAgo(27), endDate: "today" }],
    orderBys: [{ metric: { metricName: "sessions" }, desc: true }],
    limit: 3,
  });
  if (!result.ok) return result;
  const devices = result.rows.map((row) => ({
    name: row.dims[0] ?? "",
    sessions: parseNumber(row.metrics[0]),
    share: 0,
  }));
  const total = devices.reduce((sum, device) => sum + device.sessions, 0);
  for (const device of devices) device.share = total > 0 ? (device.sessions / total) * 100 : 0;
  return { ok: true as const, devices };
}

async function fetchCountries() {
  const result = await report({
    dimensions: [{ name: "country" }],
    metrics: [{ name: "activeUsers" }],
    dateRanges: [{ startDate: isoDaysAgo(27), endDate: "today" }],
    orderBys: [{ metric: { metricName: "activeUsers" }, desc: true }],
    limit: 8,
  });
  if (!result.ok) return result;
  return {
    ok: true as const,
    countries: result.rows.map((row) => ({
      name: row.dims[0] ?? "",
      users: parseNumber(row.metrics[0]),
    })),
  };
}

async function fetchRealtime() {
  const screens = await runRealtimeReport({
    dimensions: [{ name: "unifiedScreenName" }],
    metrics: [{ name: "activeUsers" }],
    orderBys: [{ metric: { metricName: "activeUsers" }, desc: true }],
    limit: 6,
  });
  if (!screens.ok) return screens;
  const countries = await runRealtimeReport({
    dimensions: [{ name: "country" }],
    metrics: [{ name: "activeUsers" }],
    limit: 50,
  });
  const activeUsers = countries.ok
    ? countries.rows.reduce((sum, row) => sum + parseNumber(row.metrics[0]), 0)
    : screens.rows.reduce((sum, row) => sum + parseNumber(row.metrics[0]), 0);
  return {
    ok: true as const,
    realtime: {
      activeUsers,
      screens: screens.rows.map((row) => ({
        name: (row.dims[0] ?? "").slice(0, 60),
        users: parseNumber(row.metrics[0]),
      })),
    },
  };
}

/* ---- assembly ------------------------------------------------------------ */

export async function getDashboardData(
  days: number,
): Promise<DashboardData | DashboardError> {
  if (!gaConfigured()) {
    return {
      ok: false,
      reason: "not-configured",
      message:
        "Google Analytics is not connected yet. Set GA4_PROPERTY_ID, GA_SERVICE_ACCOUNT_EMAIL " +
        "and GA_PRIVATE_KEY in the environment variables (see GO-LIVE-GUIDE.md).",
    };
  }

  const cached = cache.get(days);
  if (cached && Date.now() - cached.at < CACHE_TTL_MS) {
    return cached.data;
  }

  const [overview, timeseries, pages, events, channels, sources, campaigns, devices, countries, realtime] =
    await Promise.all([
      fetchOverview(days),
      fetchTimeseries(days),
      fetchPages(),
      fetchEvents(),
      fetchChannels(),
      fetchSources(days),
      fetchCampaigns(days),
      fetchDevices(),
      fetchCountries(),
      fetchRealtime(),
    ]);

  /* Every report must succeed — one Google error surfaces to the UI. */
  if (!overview.ok) return overview;
  if (!timeseries.ok) return timeseries;
  if (!pages.ok) return pages;
  if (!events.ok) return events;
  if (!channels.ok) return channels;
  if (!sources.ok) return sources;
  /* Campaigns are the one exception: without a Google Ads link the cost
     metrics can be unavailable — the report already degraded to basic
     metrics, and if even those fail the panel shows its empty state
     instead of failing the whole dashboard. */
  if (!devices.ok) return devices;
  if (!countries.ok) return countries;
  if (!realtime.ok) return realtime;

  const data: DashboardData = {
    ok: true,
    generatedAt: new Date().toISOString(),
    days,
    overview: {
      ...overview.overview,
      deltas: {
        activeUsers: delta(overview.overview.activeUsers, overview.previous.activeUsers),
        sessions: delta(overview.overview.sessions, overview.previous.sessions),
        screenPageViews: delta(overview.overview.screenPageViews, overview.previous.screenPageViews),
        keyEvents: delta(overview.overview.keyEvents, overview.previous.keyEvents),
        engagedSessions: delta(overview.overview.engagedSessions, overview.previous.engagedSessions),
        averageSessionDuration: delta(
          overview.overview.averageSessionDuration,
          overview.previous.averageSessionDuration,
        ),
      },
    },
    timeseries: timeseries.timeseries,
    pages: pages.pages,
    events: events.events,
    channels: channels.channels,
    sources: sources.sources,
    campaigns: campaigns.ok ? campaigns.campaigns : [],
    campaignAdsMetrics: campaigns.ok ? campaigns.adsMetrics : false,
    devices: devices.devices,
    countries: countries.countries,
    realtime: realtime.realtime,
  };

  cache.set(days, { at: Date.now(), data });
  return data;
}
