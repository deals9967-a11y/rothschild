/* ==========================================================================
   Enquiry email — Resend integration + the branded template.
   app/contact/email.ts

   Environment (set in the hosting dashboard — see .env.example):
   - RESEND_API_KEY    required — without it the form returns a friendly
                       "not configured" state, so nothing is lost silently
   - CONTACT_TO_EMAIL  where enquiries go (defaults to the client's address)
   - RESEND_FROM       "onboarding@resend.dev" until the domain's SPF/DKIM
                       records are added, then e.g. "Rothschild Brotherhood
                       <no-reply@yourdomain.com>"
   ========================================================================== */

import { Resend } from "resend";

export const topicLabels: Record<string, string> = {
  general: "General question",
  programmes: "Educational programmes",
  community: "Joining the community",
  content: "Feedback on an article",
  correction: "A correction or source question",
  other: "Something else",
};

/** A readable label for where the enquiry started (page the visitor came from). */
function originLabel(origin: string): string {
  if (!origin || origin === "direct") return "Direct visit";
  try {
    return new URL(origin, "https://example.invalid").pathname;
  } catch {
    return origin;
  }
}

/** Escape everything the visitor typed before it enters the HTML email. */
function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/** Plain-text alternative — some clients and all spam filters like one. */
function textBody(fields: { name: string; email: string; topic: string; message: string; origin: string }): string {
  return [
    `New website enquiry — ${topicLabels[fields.topic] ?? fields.topic}`,
    "",
    `From:      ${fields.name} <${fields.email}>`,
    `Topic:     ${topicLabels[fields.topic] ?? fields.topic}`,
    `Origin:    ${originLabel(fields.origin)}`,
    `Received:  ${new Date().toISOString()}`,
    "",
    "— Message —",
    "",
    fields.message,
  ].join("\n");
}

/** Branded HTML — the site's navy / ivory / gold, rounded buttons, gold rules. */
function htmlBody(fields: { name: string; email: string; topic: string; message: string; origin: string }): string {
  const rows: [string, string][] = [
    ["Topic", escapeHtml(topicLabels[fields.topic] ?? fields.topic)],
    ["From", `${escapeHtml(fields.name)} &lt;${escapeHtml(fields.email)}&gt;`],
    ["Origin section", escapeHtml(originLabel(fields.origin))],
    ["Received", new Date().toISOString()],
  ];

  return `<!doctype html>
<html>
  <body style="margin:0;padding:0;background:#F7F3E8;font-family:Georgia,'Times New Roman',serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F7F3E8;padding:32px 16px;">
      <tr><td align="center">
        <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;">
          <tr>
            <td style="background:#0B1F3A;border-radius:14px 14px 0 0;border-top:3px solid #B8935A;padding:26px 32px;">
              <p style="margin:0;color:#C9A24B;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:600;letter-spacing:3px;text-transform:uppercase;">Website enquiry</p>
              <h1 style="margin:10px 0 0;color:#F7F3E8;font-size:22px;font-weight:600;">${escapeHtml(topicLabels[fields.topic] ?? fields.topic)}</h1>
            </td>
          </tr>
          <tr>
            <td style="background:#FFFDF6;border-radius:0 0 14px 14px;border:1px solid rgba(11,31,58,0.12);border-top:none;padding:28px 32px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:22px;font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#5A5A55;">
                ${rows
                  .map(
                    ([label, value]) => `<tr>
                  <td style="padding:6px 0;vertical-align:top;white-space:nowrap;width:120px;color:#7A5C31;font-weight:600;">${label}</td>
                  <td style="padding:6px 0;color:#23211C;">${value}</td>
                </tr>`,
                  )
                  .join("")}
              </table>
              <div style="border-top:1px solid rgba(184,147,90,0.5);margin:4px 0 18px;"></div>
              <p style="margin:0 0 10px;color:#0B1F3A;font-size:15px;font-weight:600;font-family:Arial,Helvetica,sans-serif;">Message</p>
              <p style="margin:0;color:#23211C;font-size:15px;line-height:1.7;white-space:pre-wrap;">${escapeHtml(fields.message)}</p>
            </td>
          </tr>
          <tr><td style="padding:16px 4px;text-align:center;">
            <p style="margin:0;color:#5A5A55;font-family:Arial,Helvetica,sans-serif;font-size:11px;line-height:1.6;">
              Sent via the contact form on the Rothschild Brotherhood website.<br>
              An independent educational initiative — not affiliated with the Rothschild family or its businesses.
            </p>
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body>
</html>`;
}

export async function sendEnquiryEmail(fields: {
  name: string;
  email: string;
  topic: string;
  message: string;
  origin: string;
}): Promise<{ ok: true } | { ok: false; reason: "not-configured" | "send-failed" }> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("[contact] RESEND_API_KEY is not set — enquiry not sent. Add it in the hosting environment (see GO-LIVE-GUIDE).");
    return { ok: false, reason: "not-configured" };
  }

  const resend = new Resend(apiKey);
  const to = process.env.CONTACT_TO_EMAIL ?? "nathanielphilipderothschild5@gmail.com";
  const from =
    process.env.RESEND_FROM ??
    "Rothschild Brotherhood <onboarding@resend.dev>";

  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: fields.email,
    subject: `Website enquiry — ${topicLabels[fields.topic] ?? fields.topic} (from ${originLabel(fields.origin)})`,
    html: htmlBody(fields),
    text: textBody(fields),
  });

  if (error) {
    console.error("[contact] Resend send failed:", error);
    return { ok: false, reason: "send-failed" };
  }

  return { ok: true };
}
