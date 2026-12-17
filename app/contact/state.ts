/* Shared form state — a plain module (NOT "use server": every export of a
   "use server" file becomes an opaque server-action reference, so the
   initial state object must live here instead). */

export type ContactFormState = {
  status: "idle" | "error";
  message: string;
  errors: Partial<
    Record<"name" | "email" | "topic" | "message" | "consent", string>
  >;
};

export const initialContactState: ContactFormState = {
  status: "idle",
  message: "",
  errors: {},
};
