/**
 * Photo Consultation submission endpoint.
 *
 * Single-step flow: the client posts ONE multipart/form-data request containing
 * every text field, the checkbox array, and the file binaries. We forward to
 * Jotform's public form-submit endpoint (https://submit.jotform.com/submit/{id})
 * — the same URL a real browser hits when a visitor fills out the rendered form.
 * That endpoint accepts file uploads inline as part of the submission.
 *
 * Field-name format on the public submit endpoint is `q{QID}_{name}`, where
 * `{name}` is the form-builder's internal name for the question (e.g. q5_email).
 * We fetch the form's question schema via the REST API once, cache it in
 * module scope, and use it to translate our stable client-side field keys
 * (firstName, email, photoFront, …) into the correct submit-endpoint names.
 *
 * The Jotform REST API explicitly does NOT support file uploads — we are not
 * using it for the submission itself, only to read the question schema.
 */
import { NextResponse } from "next/server";

// ─── Field mapping ──────────────────────────────────────────────────────────
// QIDs come from the live Jotform form (id 261303312795049). qid 12 is absent.
const QID = {
  firstName: "3",
  lastName: "4",
  email: "5",
  phone: "6",
  age: "7",
  city: "8",
  norwoodStage: "9",
  photoFront: "10",
  photoTopDown: "11",
  photoLeft: "13",
  photoRight: "14",
  photoBack: "15",
  selfieVideo: "16",
  areasToAddress: "17",
  timeline: "18",
  procedure: "19",
  outcomeGoals: "20",
} as const;

type FieldKey = keyof typeof QID;

type TextField =
  | "firstName"
  | "lastName"
  | "email"
  | "phone"
  | "age"
  | "city"
  | "norwoodStage"
  | "timeline"
  | "procedure"
  | "outcomeGoals";

const REQUIRED_TEXT: TextField[] = [
  "firstName",
  "lastName",
  "email",
  "phone",
  "age",
  "city",
  "norwoodStage",
];

type PhotoKey = "photoFront" | "photoTopDown" | "photoLeft" | "photoRight" | "photoBack";
const REQUIRED_PHOTO_KEYS: PhotoKey[] = [
  "photoFront",
  "photoTopDown",
  "photoLeft",
  "photoRight",
  "photoBack",
];

const JOTFORM_API = "https://api.jotform.com";
const JOTFORM_SUBMIT = "https://submit.jotform.com/submit";

function jsonError(message: string, status = 400, extra?: Record<string, unknown>) {
  return NextResponse.json({ ok: false, error: message, ...extra }, { status });
}

// Per-qid form info we care about: the submit-endpoint field name, the
// human-readable label (for error messages), and the allowed-extensions
// list configured in the Jotform form-builder. The mapping is stable for the
// lifetime of the deployment, so we fetch once per form id.
type QuestionInfo = {
  name: string;
  text: string;
  type: string;
  // null when no extension restriction is configured.
  extensions: string[] | null;
};
let schemaCache: { formId: string; map: Record<string, QuestionInfo> } | null = null;

function parseExtensions(raw: unknown): string[] | null {
  if (typeof raw !== "string" || raw.trim().length === 0) return null;
  return raw
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter((s) => s.length > 0);
}

async function getSchema(
  formId: string,
  apiKey: string
): Promise<Record<string, QuestionInfo>> {
  if (schemaCache?.formId === formId) return schemaCache.map;
  const url = `${JOTFORM_API}/form/${encodeURIComponent(formId)}/questions?apiKey=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Jotform /questions returned HTTP ${res.status}`);
  }
  const json = (await res.json()) as {
    content?: Record<string, Record<string, unknown>>;
  };
  const content = json.content || {};
  const map: Record<string, QuestionInfo> = {};
  for (const [qid, q] of Object.entries(content)) {
    if (!q || typeof q.name !== "string" || q.name.length === 0) continue;
    map[qid] = {
      name: q.name,
      text: typeof q.text === "string" ? q.text : "",
      type: typeof q.type === "string" ? q.type : "",
      extensions: parseExtensions(q.extensions),
    };
  }
  schemaCache = { formId, map };
  return map;
}

function fieldName(qid: string, schema: Record<string, QuestionInfo>): string | null {
  const info = schema[qid];
  return info ? `q${qid}_${info.name}` : null;
}

function fileExtension(filename: string): string {
  const i = filename.lastIndexOf(".");
  if (i < 0 || i === filename.length - 1) return "";
  return filename.slice(i + 1).toLowerCase();
}

export async function POST(req: Request) {
  // ─── Parse incoming multipart body ───────────────────────────────────────
  let incoming: FormData;
  try {
    incoming = await req.formData();
  } catch {
    return jsonError("Expected multipart/form-data body", 400);
  }

  // Honeypot — quietly accept and drop bot submissions.
  const hp = incoming.get("hp_field");
  if (typeof hp === "string" && hp.trim().length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  // ─── Validate required text fields ───────────────────────────────────────
  const pickText = (k: TextField) => (incoming.get(k) || "").toString().trim();
  const text: Record<TextField, string> = {
    firstName: pickText("firstName"),
    lastName: pickText("lastName"),
    email: pickText("email"),
    phone: pickText("phone"),
    age: pickText("age"),
    city: pickText("city"),
    norwoodStage: pickText("norwoodStage"),
    timeline: pickText("timeline"),
    procedure: pickText("procedure"),
    outcomeGoals: pickText("outcomeGoals"),
  };
  for (const k of REQUIRED_TEXT) {
    if (!text[k]) return jsonError(`Missing required field: ${k}`, 400);
  }

  // ─── Validate required file uploads ──────────────────────────────────────
  const files: Partial<Record<FieldKey, File>> = {};
  for (const k of REQUIRED_PHOTO_KEYS) {
    const v = incoming.get(k);
    if (!(v instanceof File) || v.size === 0) {
      return jsonError(`Missing required file: ${k}`, 400);
    }
    files[k] = v;
  }
  const video = incoming.get("selfieVideo");
  if (video instanceof File && video.size > 0) files.selfieVideo = video;

  // ─── Checkbox array ──────────────────────────────────────────────────────
  const areas = incoming
    .getAll("areasToAddress")
    .filter((v): v is string => typeof v === "string" && v.trim().length > 0);

  // ─── Configuration ───────────────────────────────────────────────────────
  const apiKey = process.env.JOTFORM_API_KEY;
  const formId = process.env.JOTFORM_PHOTO_FORM_ID;
  if (!apiKey || !formId) {
    return jsonError(
      "Jotform is not configured on the server (missing JOTFORM_API_KEY or JOTFORM_PHOTO_FORM_ID).",
      500
    );
  }

  // ─── Resolve qid → form-schema info (name, label, allowed extensions) ───
  let schema: Record<string, QuestionInfo>;
  try {
    schema = await getSchema(formId, apiKey);
  } catch (err) {
    return jsonError(
      `Failed to fetch Jotform schema: ${(err as Error).message}`,
      502
    );
  }

  // ─── Pre-validate file extensions against per-field allowlist ────────────
  // Jotform's submit endpoint rejects disallowed extensions with a generic
  // "Upload Error" HTML page that names neither the field nor the reason.
  // We catch the same condition here so users get a specific, actionable
  // message naming the file and the allowed extensions.
  const fileEntries: Array<[FieldKey, File]> = [];
  for (const k of REQUIRED_PHOTO_KEYS) {
    const f = files[k];
    if (f) fileEntries.push([k, f]);
  }
  if (files.selfieVideo) fileEntries.push(["selfieVideo", files.selfieVideo]);

  for (const [key, file] of fileEntries) {
    const qid = QID[key];
    const info = schema[qid];
    const allowed = info?.extensions;
    if (!allowed || allowed.length === 0) continue; // no restriction configured
    const ext = fileExtension(file.name);
    if (!allowed.includes(ext)) {
      const label = info.text || key;
      return jsonError(
        `Your "${label}" file (${file.name}) uses an extension (.${ext || "?"}) that this form doesn't accept. Allowed extensions for this field: ${allowed.join(", ")}.`,
        400,
        { field: key, filename: file.name, extension: ext, allowedExtensions: allowed }
      );
    }
  }

  // ─── Build the outbound multipart body for submit.jotform.com ────────────
  const outbound = new FormData();
  // `formID` is required by the submit endpoint; it's also in the URL but
  // Jotform's submission handler reads it from the body too.
  outbound.append("formID", formId);

  const appendText = (key: FieldKey, value: string) => {
    if (!value) return;
    const name = fieldName(QID[key], schema);
    if (!name) {
      console.warn(`[submit-consultation] No schema name for qid ${QID[key]} (${key}); skipping`);
      return;
    }
    outbound.append(name, value);
  };

  const appendFile = (key: FieldKey, file: File) => {
    const name = fieldName(QID[key], schema);
    if (!name) {
      console.warn(`[submit-consultation] No schema name for qid ${QID[key]} (${key}); skipping`);
      return;
    }
    outbound.append(name, file, file.name);
  };

  appendText("firstName", text.firstName);
  appendText("lastName", text.lastName);
  appendText("email", text.email);
  appendText("phone", text.phone);
  appendText("age", text.age);
  appendText("city", text.city);
  appendText("norwoodStage", text.norwoodStage);
  appendText("timeline", text.timeline);
  appendText("procedure", text.procedure);
  appendText("outcomeGoals", text.outcomeGoals);

  // Checkbox group — repeat the same field name for each selection.
  const areasField = fieldName(QID.areasToAddress, schema);
  if (areasField) {
    for (const label of areas) outbound.append(`${areasField}[]`, label);
  }

  // File fields — multipart binaries.
  for (const [key, file] of fileEntries) appendFile(key, file);

  // ─── Diagnostic log of what we're about to send (no file bodies) ────────
  // Dev-only because it contains PII (name, email, phone, uploaded filenames).
  // In production, the console.warn calls below still surface upstream errors
  // without leaking submission contents.
  if (process.env.NODE_ENV !== "production") {
    const debugFields: Array<{ name: string; kind: "text" | "file"; value?: string; filename?: string; size?: number; type?: string }> = [];
    for (const [name, value] of outbound.entries()) {
      if (value instanceof File) {
        debugFields.push({ name, kind: "file", filename: value.name, size: value.size, type: value.type });
      } else {
        debugFields.push({ name, kind: "text", value: String(value) });
      }
    }
    console.log("[submit-consultation] forwarding to Jotform:", JSON.stringify(debugFields, null, 2));
  }

  // ─── POST to the public submit endpoint ──────────────────────────────────
  // We deliberately do NOT follow redirects: a 30x to a thank-you page is
  // the canonical success signal. A 200 typically means Jotform re-rendered
  // the form with validation errors, which we want to surface to the user.
  const url = `${JOTFORM_SUBMIT}/${encodeURIComponent(formId)}`;
  let upstream: Response;
  try {
    upstream = await fetch(url, {
      method: "POST",
      body: outbound,
      redirect: "manual",
    });
  } catch (err) {
    return jsonError(
      `Network error contacting Jotform: ${(err as Error).message}`,
      502
    );
  }

  // Success detection. Jotform's submit endpoint may respond with either:
  //   - A 30x redirect to the configured thank-you page, OR
  //   - A 200 carrying the inline thank-you HTML (when the form is set to
  //     "show a thank-you page" without redirecting). The thank-you HTML
  //     always contains a tell-tale `pathname = "/{formId}"` snippet that
  //     Jotform uses to rewrite the browser URL post-submit.
  // A 200 that re-renders the form (rare with correct field names but
  // possible on validation/spam failure) lacks that snippet and instead
  // contains a `<form action="/submit/…">` element.
  if (upstream.status >= 300 && upstream.status < 400) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }
  const body = await upstream.text().catch(() => "");
  if (upstream.status === 200) {
    // Jotform serves a generic "Upload Error" page (HTTP 200) when a file
    // upload fails — most often because the file extension isn't on the
    // field's allowed-types list. Our pre-validation should catch this, but
    // we also detect it here in case the form config changes between the
    // schema cache and the actual submit.
    const looksLikeUploadError =
      /<title>\s*Upload Error\s*<\/title>/i.test(body) ||
      /upload error/i.test(body.slice(0, 2000));
    if (looksLikeUploadError) {
      console.warn("[submit-consultation] Jotform Upload Error page returned. Snippet:", body.slice(0, 400));
      return jsonError(
        "Jotform rejected one of the uploaded files. The most common cause is a file extension that isn't on the form's allowed-types list (open the form in Jotform → File Upload field → Properties → File Types).",
        400,
        { upstreamStatus: 200, reason: "upload_error" }
      );
    }
    const looksLikeThankYou =
      body.includes(`pathname = "/${formId}"`) ||
      body.includes(`pathname='/${formId}'`) ||
      /thank you/i.test(body.slice(0, 4000));
    const looksLikeFormReRender = /<form[^>]+action=["']?[^"'>]*\/submit\//i.test(body);
    if (looksLikeThankYou && !looksLikeFormReRender) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }
    console.warn("[submit-consultation] Unclassified Jotform 200 response. Snippet:", body.slice(0, 400));
    return jsonError(
      looksLikeFormReRender
        ? "Jotform rejected the submission (validation or spam check failed)."
        : "Jotform returned an unexpected response — submission may not have been recorded.",
      502,
      { upstreamStatus: 200, upstreamSnippet: body.slice(0, 400) }
    );
  }
  return jsonError(
    `Jotform rejected the submission (HTTP ${upstream.status}).`,
    upstream.status >= 500 ? 502 : 400,
    { upstream: body.slice(0, 500) }
  );
}

// Edge runtime — required by Cloudflare Pages. All APIs used here
// (req.formData(), FormData, File, Blob, fetch, URLSearchParams) are Web
// standards; no Node-only APIs (Buffer/fs/path/crypto) are used.
export const runtime = "edge";
export const dynamic = "force-dynamic";
