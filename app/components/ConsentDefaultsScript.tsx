/* ==========================================================================
   CONSENT DEFAULTS — inline script that must run before any Google tag
   app/components/ConsentDefaultsScript.tsx

   Google Consent Mode v2 requires the default state (all denied) to be
   declared before gtag.js or Google Tag Manager boot, so the banner has
   a real chance to grant or deny first. This component renders a tiny
   inline script in the document — it executes while the page parses,
   which is always before the client-side loaders (app/components/GA4
   and app/components/GTM) can inject their library scripts.

   Rendered by the root layout whenever GA4 or GTM is configured. The
   shared dataLayer is initialized here in the same shape gtag() uses.
   ========================================================================== */

const CONSENT_DEFAULTS_SCRIPT = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  wait_for_update: 500
});
`.trim();

export function ConsentDefaultsScript() {
  return (
    <script
      dangerouslySetInnerHTML={{ __html: CONSENT_DEFAULTS_SCRIPT }}
      data-rb-consent="defaults"
    />
  );
}
