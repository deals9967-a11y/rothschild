/* ==========================================================================
   PUBLIC TRACKING SETTINGS — the one value the public site needs
   app/lib/public-tracking.ts

   The root layout calls getPublicTracking() to decide whether a Google
   Tag Manager container should load on public pages. The read is wrapped
   in "use cache" (with the site-tracking tag), so:
   - normal page renders never touch the store — the cached value renders
     instantly and pages stay static;
   - saving the GTM id in the dashboard calls revalidateTag("site-tracking")
     (site-settings-node.ts), so the change goes live without a redeploy.

   Imported only from Node-runtime code (the root layout) — never from
   proxy.ts.
   ========================================================================== */

import { cacheTag } from "next/cache";
import { readAdminSettings } from "./site-settings-node";
import { isValidGtmId } from "./settings-policy";

export type PublicTracking = { gtmId: string | null };

export async function getPublicTracking(): Promise<PublicTracking> {
  "use cache";
  cacheTag("site-tracking");

  const stored = await readAdminSettings();
  if (!stored.ok) {
    /* Not configured, or the store is unreachable: no tracking script.
       The cached value also expires on its own, so a later recovery is
       picked up automatically. */
    return { gtmId: null };
  }
  /* Re-validate on the way out — the store is the only writer, but this
     guarantees the public site can never load an ID that is not a GTM
     container id. */
  const gtmId = stored.settings.gtmId;
  return { gtmId: gtmId && isValidGtmId(gtmId) ? gtmId : null };
}
