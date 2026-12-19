/* ==========================================================================
   SHARED SETTINGS POLICY — constants validated identically everywhere
   app/lib/settings-policy.ts

   Tiny module with no server-only code, so the dashboard's client
   components and the server routes validate GTM IDs and passwords with
   the exact same rules.
   ========================================================================== */

/** GTM container IDs look like GTM-ABC1234 (4–12 alphanumerics). */
export const GTM_ID_PATTERN = /^GTM-[A-Za-z0-9]{4,12}$/;

/** True for a well-formed GTM container ID (already trimmed). */
export function isValidGtmId(value: string): boolean {
  return GTM_ID_PATTERN.test(value);
}

/** Minimum length for a NEW dashboard password. */
export const PASSWORD_MIN_LENGTH = 12;

/** Maximum length accepted for any password field. */
export const PASSWORD_MAX_LENGTH = 200;
