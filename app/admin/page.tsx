import type { Metadata } from "next";
import { Dashboard } from "./Dashboard";
import "./admin.css";

export const metadata: Metadata = {
  title: "Owner Dashboard",
  robots: { index: false, follow: false },
};

/**
 * /admin — the private analytics dashboard. The proxy (proxy.ts)
 * redirects here without a valid session cookie; the page itself only
 * renders the client dashboard, which loads its data from
 * /api/admin/analytics (same session check).
 *
 * Google Analytics is not loaded on /admin pages (app/components/GA4.tsx
 * skips them), so the owner's own visits never pollute the reports.
 */
export default function AdminPage() {
  return (
    <main id="main" className="admin-shell">
      <Dashboard />
    </main>
  );
}
