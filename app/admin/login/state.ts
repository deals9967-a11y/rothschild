/* ==========================================================================
   ADMIN LOGIN — form state
   app/admin/login/state.ts

   Kept out of actions.ts on purpose: a "use server" file may only export
   async functions, so shared state lives here (same pattern as the
   contact form — app/contact/state.ts).
   ========================================================================== */

export type LoginState = { status: "idle" | "error"; message: string };

export const initialLoginState: LoginState = { status: "idle", message: "" };
