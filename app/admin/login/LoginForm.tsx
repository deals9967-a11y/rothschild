"use client";

import { useActionState } from "react";
import { adminLogin } from "./actions";
import { initialLoginState } from "./state";

/**
 * The sign-in form — a single password field, posted to the server
 * action (app/admin/login/actions.ts). Errors (wrong password, attempt
 * lockout, missing configuration) render inline; success redirects to
 * /admin from the action.
 */
export function LoginForm() {
  const [state, formAction, pending] = useActionState(adminLogin, initialLoginState);

  return (
    <form className="admin-login-form" action={formAction}>
      <label className="admin-login-label" htmlFor="admin-password">
        Password
      </label>
      <input
        id="admin-password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        minLength={4}
        maxLength={200}
        autoFocus
        placeholder="Enter the dashboard password"
      />
      {state.status === "error" && (
        <p className="admin-login-error" role="alert">
          {state.message}
        </p>
      )}
      <button className="btn btn--primary" type="submit" disabled={pending}>
        {pending ? "Checking…" : "Sign In"}
      </button>
    </form>
  );
}
