"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { sendEnquiryEmail } from "./email";
import { type ContactFormState } from "./state";

/* ==========================================================================
   Enquiry handling — app/contact/actions.ts
   Progressive enhancement: works without JavaScript (a plain POST to this
   action redirects to the thank-you page); with JavaScript the client
   form shows inline errors and pending states (app/contact/ContactForm.tsx).

   Spam protection (tier 1 — zero friction for humans):
   - honeypot: a readonly "website" field hidden off-screen; browsers can't
     autofill it, bots fill it, humans never see it
   - time trap: submissions under 2 s after the visitor's FIRST interaction
     with a field are machine-paced (JS stamps that moment, not page load)
   Both traps answer with a friendly retryable message — a real person is
   never left staring at nothing (the stamp stays at the first touch, so
   their next attempt goes through).
   - strict validation: every field capped and whitelisted (zod)
   Tier 2 (only if real spam ever appears): per-IP rate limiting, Turnstile.
   ========================================================================== */

const schema = z.object({
  name: z.string().trim().min(2, "Please tell us your name.").max(80, "Please keep your name under 80 characters."),
  email: z.string().trim().email("Please check the email address — we can only reply to a valid one.").max(254),
  topic: z.enum(["general", "programmes", "community", "content", "correction", "other"]),
  message: z.string().trim().min(10, "Please write at least a sentence (10 characters).").max(5000, "Please keep the message under 5,000 characters."),
  origin: z.string().trim().max(120).catch("direct"),
});

export async function submitEnquiry(
  _prev: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  /* Honeypot: filled only by bots (readonly keeps browsers/password
     managers from autofilling it). Retryable message, never silence. */
  if ((formData.get("website") as string | "")?.trim() !== "") {
    return {
      status: "error",
      message:
        "We couldn't accept that submission — please review your details and press Send Enquiry again.",
      errors: {},
    };
  }

  /* Time trap: the client stamps the visitor's first interaction with a
     real field. Anything faster than 2 s from that touch to submit is
     machine-paced. The stamp never moves, so a genuine person's retry
     (2 s later at the earliest) always goes through. */
  const firstTouchAt = Number(formData.get("t") ?? 0);
  if (Number.isFinite(firstTouchAt) && firstTouchAt > 0 && Date.now() - firstTouchAt < 2000) {
    return {
      status: "error",
      message:
        "That was quicker than we expected — please take a moment to review your message, then press Send Enquiry again.",
      errors: {},
    };
  }

  const consent = formData.get("consent");
  if (consent !== "on" && consent !== "true") {
    return {
      status: "error",
      message: "",
      errors: { consent: "We need your agreement to the Privacy Policy before we can answer you." },
    };
  }

  const parsed = schema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    topic: formData.get("topic"),
    message: formData.get("message"),
    origin: formData.get("origin"),
  });

  if (!parsed.success) {
    const errors: ContactFormState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (typeof field === "string" && field in errors === false) {
        errors[field as keyof ContactFormState["errors"]] = issue.message;
      }
    }
    return { status: "error", message: "Please review the highlighted fields.", errors };
  }

  const result = await sendEnquiryEmail(parsed.data);

  if (!result.ok && result.reason === "not-configured") {
    return {
      status: "error",
      message:
        "Our email service is not connected yet — please reach us on WhatsApp instead, we reply there too.",
      errors: {},
    };
  }

  if (!result.ok) {
    return {
      status: "error",
      message: "Something went wrong on our side. Please try again in a moment, or message us on WhatsApp.",
      errors: {},
    };
  }

  /* Success → the designed thank-you page. */
  redirect("/thank-you");
}
