/**
 * Newsletter / VIP-List subscribe endpoint.
 *
 * Accepts a JSON body { email, hp_field? } from the NewsletterForm in the
 * homepage footer ("JOIN THE TORONTO.HAIR VIP List") and forwards it to
 * Jotform's public submit endpoint (submit.jotform.com/submit/{id}) as a
 * multipart/form-data POST.
 *
 * Form id 261322163161041 (single email field, qid 3, name="email") is
 * hardcoded as the default so the route works without env configuration.
 * Override with JOTFORM_NEWSLETTER_FORM_ID for staging or fork-specific
 * forms — keep the schema (qid 3 = email) the same or update the q3_email
 * field name below to match.
 */
import { NextResponse } from "next/server";
import { z } from "zod";

// Honeypot is NOT in this schema on purpose: we want to detect a non-empty
// hp_field and silently 'succeed' (returning 200 without forwarding), not
// reject it with a zod error a bot could read.
const SubscribeSchema = z.object({
  email: z.string().email("Please enter a valid email address.").max(160),
});

const DEFAULT_JOTFORM_FORM_ID = "261322163161041";

async function submitToJotform(
  email: string,
  formId: string
): Promise<{ ok: boolean; error?: string }> {
  const outbound = new FormData();
  outbound.append("formID", formId);
  outbound.append("q3_email", email);

  let upstream: Response;
  try {
    upstream = await fetch(
      `https://submit.jotform.com/submit/${encodeURIComponent(formId)}`,
      { method: "POST", body: outbound, redirect: "manual" }
    );
  } catch (err) {
    return { ok: false, error: `Network error contacting Jotform: ${(err as Error).message}` };
  }

  // 30x → submission accepted, redirect to thank-you page.
  if (upstream.status >= 300 && upstream.status < 400) return { ok: true };

  // 200 → either inline thank-you HTML, or form re-rendered on validation/spam fail.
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

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body" }, { status: 400 });
  }

  // Honeypot first — read the raw body before zod runs so a bot filling the
  // hidden field gets the same 200 OK a real success returns. No email
  // validation, no forwarding to Jotform.
  if (typeof body === "object" && body !== null) {
    const hp = (body as Record<string, unknown>).hp_field;
    if (typeof hp === "string" && hp.length > 0) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }
  }

  const parsed = SubscribeSchema.safeParse(body);
  if (!parsed.success) {
    // Single-field form — any validation failure is an email issue. Return
    // the same friendly message regardless of which constraint zod tripped.
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }
  const { email } = parsed.data;

  const formId = process.env.JOTFORM_NEWSLETTER_FORM_ID || DEFAULT_JOTFORM_FORM_ID;

  const result = await submitToJotform(email.trim(), formId);
  if (!result.ok) {
    console.error("[subscribe] Jotform error:", result.error);
    return NextResponse.json(
      { ok: false, error: "Couldn't subscribe right now. Please try again in a moment." },
      { status: 502 }
    );
  }
  return NextResponse.json({ ok: true }, { status: 200 });
}

// Edge runtime — required by Cloudflare Pages. Web fetch + FormData + zod
// are all edge-compatible; no Node-only APIs used.
export const runtime = "edge";
