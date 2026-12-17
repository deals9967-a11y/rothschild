import type { Metadata } from "next";
import { LoginForm } from "./LoginForm";
import { Brand } from "@/app/components/Brand";
import "../admin.css";

export const metadata: Metadata = {
  title: "Dashboard Sign In",
  robots: { index: false, follow: false },
};

/**
 * Admin sign-in — the only public page of the dashboard. Reached via
 * /admin when no valid session cookie is present (proxy.ts redirects).
 */
export default function AdminLoginPage() {
  return (
    <main id="main" className="admin-login">
      <div className="admin-login-card">
        <Brand />
        <h1>Owner Dashboard</h1>
        <p className="admin-login-sub">
          Sign in to see how the website is performing — visitors, articles,
          enquiries and events, in one place.
        </p>
        <LoginForm />
        <p className="admin-login-note">
          This area is private. Only the site owner should hold the password.
        </p>
      </div>
    </main>
  );
}
