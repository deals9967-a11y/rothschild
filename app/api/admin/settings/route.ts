/* ==========================================================================
   ADMIN TRACKING SETTINGS — GET/POST /api/admin/settings
   app/api/admin/settings/route.ts

   The dashboard's "Tracking & Google Ads" card reads and writes exactly
   one setting: the Google Tag Manager container id (GTM-XXXXXXX) that
   loads on every public page once saved. The value is validated with the
   same pattern on the client and here — nothing else (no HTML, no
   scripts, no URLs) can be stored, so the dashboard can never become an
   arbitrary-code-injection channel.

   GET  → { ok, gtmId, storeConfigured, canSave, passwordConfigured }
   POST { gtmId } → { ok, gtmId, message }
        (empty gtmId removes the container from the site)
   ========================================================================== */

import { NextResponse } from "next/server";
import { z } from "zod";
import { requireValidSession } from "@/app/lib/admin-guard";
import { readAdminSettings, settingsWritable, writeAdminSettings } from "@/app/lib/site-settings-node";
import { httpStoreConfigured, httpWriteConfigured } from "@/app/lib/site-settings";
import { GTM_ID_PATTERN } from "@/app/lib/settings-policy";

const postSchema = z.object({
  gtmId: z
    .string()
    .trim()
    .max(20)
    .refine((value) => value === "" || GTM_ID_PATTERN.test(value), {
      message: "That does not look like a Google Tag Manager id — it should look like GTM-ABC1234.",
    }),
});

export async function GET(): Promise<Response> {
  const guard = await requireValidSession();
  if (!guard.ok) {
    if (guard.reason === "unauthorized") {
      return NextResponse.json({ ok: false, reason: "unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ ok: false, reason: "store", message: guard.message }, { status: 503 });
  }

  const store = await readAdminSettings();
  if (!store.ok) {
    if (store.reason === "not-configured") {
      /* Read-only mode: no store connected yet. The UI shows setup notes. */
      return NextResponse.json({
        ok: true,
        gtmId: null,
        storeConfigured: false,
        canSave: false,
        passwordConfigured: false,
      });
    }
    return NextResponse.json({ ok: false, reason: "store", message: store.message }, { status: 503 });
  }

  return NextResponse.json({
    ok: true,
    gtmId: store.settings.gtmId,
    storeConfigured: true,
    canSave: httpStoreConfigured() ? httpWriteConfigured() : settingsWritable(),
    passwordConfigured: Boolean(store.settings.adminPassword),
  });
}

export async function POST(request: Request): Promise<Response> {
  const guard = await requireValidSession();
  if (!guard.ok) {
    if (guard.reason === "unauthorized") {
      return NextResponse.json(
        { ok: false, reason: "unauthorized", message: "Your session has expired. Please sign in again." },
        { status: 401 },
      );
    }
    return NextResponse.json({ ok: false, reason: "store", message: guard.message }, { status: 503 });
  }

  const parsed = await request.json().catch(() => null);
  const input = postSchema.safeParse(parsed);
  if (!input.success) {
    return NextResponse.json(
      { ok: false, reason: "invalid", message: input.error.issues[0]?.message ?? "Invalid request." },
      { status: 400 },
    );
  }
  const gtmId = input.data.gtmId;

  const store = await readAdminSettings();
  if (!store.ok) {
    if (store.reason === "not-configured") {
      return NextResponse.json(
        {
          ok: false,
          reason: "store",
          message:
            "A settings store has not been connected yet, so the Tag Manager id cannot be saved. " +
            "Create a Global Config store in Vercel (Storage → Global Config), connect it to the " +
            "project and set EDGE_CONFIG + GLOBAL_CONFIG_WRITE_TOKEN, then try again.",
        },
        { status: 503 },
      );
    }
    return NextResponse.json({ ok: false, reason: "store", message: store.message }, { status: 503 });
  }

  /* Empty value removes the container; otherwise persist a validated id. */
  const write = gtmId === ""
    ? await writeAdminSettings([], ["gtm_id"])
    : await writeAdminSettings([{ key: "gtm_id", value: gtmId }]);

  if (!write.ok) {
    return NextResponse.json({ ok: false, reason: "store", message: write.message }, { status: 503 });
  }

  const message =
    gtmId === ""
      ? "Tag Manager removed. The tracking script no longer loads on the site."
      : "Tag Manager connected — the container now loads on every public page (this takes effect within a minute).";

  return NextResponse.json({ ok: true, gtmId: gtmId === "" ? null : gtmId, message });
}
