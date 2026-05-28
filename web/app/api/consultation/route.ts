import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const ConsultationSchema = z.object({
  fullName: z.string().min(2, "Name is required").max(120),
  email: z.string().email("Valid email is required").max(160),
  phone: z.string().max(40).optional().or(z.literal("")),
  ageRange: z.string().max(40).optional().or(z.literal("")),
  norwoodOrLudwig: z.string().max(40).optional().or(z.literal("")),
  procedureInterest: z.string().max(80).optional().or(z.literal("")),
  timeline: z.string().max(40).optional().or(z.literal("")),
  outcomeGoal: z.string().max(2000).optional().or(z.literal("")),
  city: z.string().max(80).optional().or(z.literal("")),
  source: z.string().max(120).optional().or(z.literal("")),
  turnstileToken: z.string().optional(),
  hp_field: z.string().max(0, "Bot detected").optional().or(z.literal("")),
});

type ConsultationPayload = z.infer<typeof ConsultationSchema>;

// Quick Contact (footer "Send to Dr. Jones") Jotform form. Hardcoded as the
// default so the route works without any JOTFORM_FORM_ID env config; the env
// var overrides it for staging/preview deploys without a code change.
//
// Schema (verified against the live form via /form/{id}/questions):
//   qid 3, name="name"     → Name
//   qid 4, name="email"    → Email
//   qid 5, name="phone"    → Phone
//   qid 6, name="message"  → Message
const DEFAULT_JOTFORM_FORM_ID = "261321385803049";

/**
 * Submit a Quick Contact payload to Jotform via the public submit endpoint
 * (the same URL a real browser hits when a visitor fills out the rendered
 * Jotform form). Multipart body, field names in `q{qid}_{name}` format.
 *
 * No API key required — submit.jotform.com is public. The Jotform REST API
 * is not used here; it doesn't accept file uploads and is more brittle for
 * regular submissions (silently drops unknown fields, etc.).
 */
async function submitToJotform(
  data: ConsultationPayload,
  formId: string
): Promise<{ ok: boolean; error?: string }> {
  const outbound = new FormData();
  // formID is required as a body field by submit.jotform.com (also in URL).
  outbound.append("formID", formId);
  const appendField = (qid: string, name: string, value: string | undefined) => {
    if (value && value.trim()) outbound.append(`q${qid}_${name}`, value.trim());
  };
  appendField("3", "name", data.fullName);
  appendField("4", "email", data.email);
  appendField("5", "phone", data.phone);
  appendField("6", "message", data.outcomeGoal);

  let upstream: Response;
  try {
    upstream = await fetch(
      `https://submit.jotform.com/submit/${encodeURIComponent(formId)}`,
      { method: "POST", body: outbound, redirect: "manual" }
    );
  } catch (err) {
    return { ok: false, error: `Jotform network error: ${(err as Error).message}` };
  }

  // 30x → submission accepted, redirecting to thank-you page.
  if (upstream.status >= 300 && upstream.status < 400) {
    return { ok: true };
  }
  // 200 → either inline thank-you HTML, or form re-rendered on validation/spam fail.
  // Jotform's thank-you template carries a `pathname = "/{formId}"` snippet
  // it uses to rewrite the browser URL post-submit.
  if (upstream.status === 200) {
    const body = await upstream.text().catch(() => "");
    const looksLikeThankYou =
      body.includes(`pathname = "/${formId}"`) ||
      body.includes(`pathname='/${formId}'`) ||
      /thank you/i.test(body.slice(0, 4000));
    const looksLikeFormReRender = /<form[^>]+action=["']?[^"'>]*\/submit\//i.test(body);
    if (looksLikeThankYou && !looksLikeFormReRender) return { ok: true };
    return {
      ok: false,
      error: looksLikeFormReRender
        ? "Jotform rejected the submission (validation or spam check)."
        : "Jotform returned an unexpected response.",
    };
  }

  const body = await upstream.text().catch(() => "");
  return {
    ok: false,
    error: `Jotform HTTP ${upstream.status}: ${body.slice(0, 200)}`,
  };
}

async function verifyTurnstile(token: string | undefined, ip: string | null): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  try {
    const body = new URLSearchParams();
    body.append("secret", secret);
    body.append("response", token);
    if (ip) body.append("remoteip", ip);
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
    });
    if (!res.ok) return false;
    const data = (await res.json()) as { success: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function field(label: string, value: string | undefined): string {
  if (!value || !value.trim()) return "";
  return `
    <tr>
      <td style="padding:8px 12px;background:#f7f3ea;border:1px solid #e2d8c1;font-family:Georgia,serif;font-weight:600;color:#5a3f1a;width:200px;vertical-align:top;">${escapeHtml(label)}</td>
      <td style="padding:8px 12px;border:1px solid #e2d8c1;font-family:Georgia,serif;color:#1a1410;vertical-align:top;">${escapeHtml(value)}</td>
    </tr>`;
}

function buildEmailHtml(p: ConsultationPayload): string {
  const submittedAt = new Date().toLocaleString("en-CA", { timeZone: "America/Toronto" });
  return `
  <!DOCTYPE html>
  <html><head><meta charset="utf-8"></head><body style="margin:0;padding:0;background:#0a0907;font-family:Georgia,serif;">
    <div style="max-width:680px;margin:0 auto;background:#fdf9ef;padding:36px 32px;border-top:6px solid #94733a;">
      <div style="font-family:'Courier New',monospace;letter-spacing:0.18em;text-transform:uppercase;color:#94733a;font-size:11px;margin-bottom:16px;">
        Toronto.Hair · New Consultation Submission
      </div>
      <h1 style="font-family:Georgia,serif;font-size:26px;font-weight:500;color:#1a1410;margin:0 0 8px;line-height:1.25;">
        New consultation request from ${escapeHtml(p.fullName)}
      </h1>
      <p style="font-family:Georgia,serif;font-size:14px;color:#5a3f1a;margin:0 0 24px;">
        Submitted ${submittedAt} (Toronto time)${p.source ? ` · via ${escapeHtml(p.source)}` : ""}
      </p>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        ${field("Name", p.fullName)}
        ${field("Email", p.email)}
        ${field("Phone", p.phone)}
        ${field("City", p.city)}
        ${field("Age range", p.ageRange)}
        ${field("Pattern (Norwood/Ludwig)", p.norwoodOrLudwig)}
        ${field("Procedure of interest", p.procedureInterest)}
        ${field("Timeline", p.timeline)}
      </table>
      ${
        p.outcomeGoal && p.outcomeGoal.trim()
          ? `
      <div style="margin-top:28px;">
        <div style="font-family:'Courier New',monospace;letter-spacing:0.18em;text-transform:uppercase;color:#94733a;font-size:11px;margin-bottom:8px;">Outcome goal — what would make this worth it</div>
        <div style="font-family:Georgia,serif;font-size:15px;line-height:1.65;color:#1a1410;background:#f7f3ea;border-left:3px solid #94733a;padding:16px 20px;white-space:pre-wrap;">${escapeHtml(p.outcomeGoal)}</div>
      </div>`
          : ""
      }
      <div style="margin-top:32px;padding-top:20px;border-top:1px solid #e2d8c1;font-family:Georgia,serif;font-size:13px;color:#5a3f1a;">
        Reply directly to <a href="mailto:${escapeHtml(p.email)}" style="color:#94733a;">${escapeHtml(p.email)}</a> to respond to this patient.
      </div>
    </div>
  </body></html>`;
}

function buildEmailText(p: ConsultationPayload): string {
  const submittedAt = new Date().toLocaleString("en-CA", { timeZone: "America/Toronto" });
  return [
    `Toronto.Hair — New Consultation Submission`,
    `Submitted ${submittedAt} (Toronto time)${p.source ? ` · via ${p.source}` : ""}`,
    ``,
    `Name: ${p.fullName}`,
    `Email: ${p.email}`,
    p.phone ? `Phone: ${p.phone}` : null,
    p.city ? `City: ${p.city}` : null,
    p.ageRange ? `Age range: ${p.ageRange}` : null,
    p.norwoodOrLudwig ? `Pattern: ${p.norwoodOrLudwig}` : null,
    p.procedureInterest ? `Procedure of interest: ${p.procedureInterest}` : null,
    p.timeline ? `Timeline: ${p.timeline}` : null,
    ``,
    p.outcomeGoal ? `Outcome goal:\n${p.outcomeGoal}` : null,
    ``,
    `Reply directly to ${p.email} to respond to this patient.`,
  ]
    .filter((l): l is string => l !== null)
    .join("\n");
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = ConsultationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Validation failed", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }
  const data = parsed.data;

  if (data.hp_field && data.hp_field.length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const ip =
    req.headers.get("cf-connecting-ip") ??
    req.headers.get("x-real-ip") ??
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    null;

  const captchaOk = await verifyTurnstile(data.turnstileToken, ip);
  if (!captchaOk) {
    return NextResponse.json(
      { ok: false, error: "Spam protection check failed" },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  // No API key needed for submit.jotform.com (public endpoint); JOTFORM_FORM_ID
  // is optional thanks to the hardcoded default above.
  const jotformFormId = process.env.JOTFORM_FORM_ID || DEFAULT_JOTFORM_FORM_ID;
  const toEmail = process.env.CONSULTATION_TO_EMAIL || process.env.CONSULTATION_FALLBACK_EMAIL;
  const ccEmail = process.env.CONSULTATION_CC_EMAIL?.split(",").map((s) => s.trim()).filter(Boolean);
  const fromEmail =
    process.env.CONSULTATION_FROM_EMAIL || "Toronto.Hair Consultations <onboarding@resend.dev>";

  const deliveries: { backend: string; ok: boolean; id?: string; error?: string }[] = [];

  // ----- Jotform delivery — always attempted (formId has a hardcoded default) -----
  const jotResult = await submitToJotform(data, jotformFormId);
  deliveries.push({ backend: "jotform", ok: jotResult.ok, error: jotResult.error });
  if (!jotResult.ok) console.error("[consultation] Jotform error:", jotResult.error);

  // ----- Resend email delivery (if configured) -----
  if (resendApiKey) {
    try {
      const resend = new Resend(resendApiKey);
      const subject = `New consultation — ${data.fullName}${data.procedureInterest ? ` · ${data.procedureInterest}` : ""}`;
      const result = await resend.emails.send({
        from: fromEmail,
        to: [toEmail],
        cc: ccEmail && ccEmail.length > 0 ? ccEmail : undefined,
        replyTo: data.email,
        subject,
        html: buildEmailHtml(data),
        text: buildEmailText(data),
      });
      if (result.error) {
        console.error("[consultation] Resend error:", result.error);
        deliveries.push({ backend: "resend", ok: false, error: String(result.error) });
      } else {
        deliveries.push({ backend: "resend", ok: true, id: result.data?.id });
      }
    } catch (err) {
      console.error("[consultation] Resend unexpected error:", err);
      deliveries.push({ backend: "resend", ok: false, error: (err as Error).message });
    }
  }

  // ----- Determine response: any-success = ok, all-fail = error -----
  const anyOk = deliveries.some((d) => d.ok);
  if (!anyOk) {
    return NextResponse.json(
      { ok: false, error: "All delivery backends failed", deliveries },
      { status: 502 }
    );
  }
  return NextResponse.json({ ok: true, deliveries }, { status: 200 });
}

// Edge runtime — required by Cloudflare Pages. The dependencies used here
// (NextResponse, Resend SDK v3+, zod, fetch, URLSearchParams) all support
// edge; no Node-only APIs (Buffer/fs/path/crypto) are used.
export const runtime = "edge";
