"use client";

import {
  type ChangeEvent,
  type FormEvent,
  type MouseEvent as ReactMouseEvent,
  useCallback,
  useState,
} from "react";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; warning?: string }
  | { status: "error"; message: string };

const STAGES = [
  { num: "I", word: "Minimal" },
  { num: "II", word: "Early" },
  { num: "III", word: "Receding" },
  { num: "IV", word: "Crown" },
  { num: "V", word: "Severe" },
  { num: "VI", word: "Advanced" },
  { num: "VII", word: "Complete" },
];

// Value sent to Jotform (qid 9) for each Norwood stage button.
const NORWOOD_VALUES = [
  "MINIMAL",
  "EARLY",
  "RECEDING",
  "CROWN",
  "SEVERE",
  "ADVANCED",
  "COMPLETE",
] as const;

const CHIPS = ["Hairline", "Temples", "Crown", "Vertex", "Eyebrows", "Beard", "Scar repair", "Repair from prior procedure"];

// Each upload zone is tied to a field key the API route understands
// (mapped to a Jotform qid server-side, see app/api/submit-consultation/route.ts).
type PhotoKey = "photoFront" | "photoTopDown" | "photoLeft" | "photoRight" | "photoBack";
type UploadKey = PhotoKey | "selfieVideo";

const UPLOADS: Array<{ num: string; label: [string, string]; key: PhotoKey }> = [
  { num: "01", label: ["Front", "view"], key: "photoFront" },
  { num: "02", label: ["Top-down", "view"], key: "photoTopDown" },
  { num: "03", label: ["Left", "profile"], key: "photoLeft" },
  { num: "04", label: ["Right", "profile"], key: "photoRight" },
  { num: "05", label: ["Back", "(donor)"], key: "photoBack" },
];

const PHOTO_LABELS: Record<PhotoKey, string> = {
  photoFront: "Front view",
  photoTopDown: "Top-down view",
  photoLeft: "Left profile",
  photoRight: "Right profile",
  photoBack: "Back / donor view",
};

const ALL_UPLOAD_KEYS: UploadKey[] = [
  "photoFront",
  "photoTopDown",
  "photoLeft",
  "photoRight",
  "photoBack",
  "selfieVideo",
];

// Per-upload state machine. Each file moves idle -> success on a valid pick,
// or idle -> error on a client-side validation failure (too big, wrong type).
// The "uploading" status is kept in the type for future use (real per-file
// uploads with progress) but isn't entered in the current single-submit flow.
//
// On success we keep the File object - it ships in the final multipart POST -
// and a local object URL we use as the thumbnail preview.
type UploadStatus =
  | { status: "idle" }
  | { status: "uploading"; file: File }
  | { status: "success"; file: File; previewUrl: string | null }
  | { status: "error"; file: File; message: string };

// Generous per-file size limits - JotForm's plan-tier limit is the real
// ceiling, but rejecting absurd sizes client-side gives instant feedback.
const MAX_PHOTO_BYTES = 25 * 1024 * 1024; // 25 MB
const MAX_VIDEO_BYTES = 150 * 1024 * 1024; // 150 MB

const EMPTY_UPLOADS: Record<UploadKey, UploadStatus> = {
  photoFront: { status: "idle" },
  photoTopDown: { status: "idle" },
  photoLeft: { status: "idle" },
  photoRight: { status: "idle" },
  photoBack: { status: "idle" },
  selfieVideo: { status: "idle" },
};

const UploadArrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 19V5M5 12l7-7 7 7" />
  </svg>
);

// Formats a byte count like "2.3 MB" for the video filename caption.
function formatBytes(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}

export function ConsultationSection() {
  const [stage, setStage] = useState(3); // default selected
  const [selectedChips, setSelectedChips] = useState<Set<number>>(new Set([0, 2])); // hairline + crown
  const [uploads, setUploads] = useState<Record<UploadKey, UploadStatus>>(EMPTY_UPLOADS);
  const [submit, setSubmit] = useState<SubmitState>({ status: "idle" });

  // Note on object-URL cleanup: we revoke the *previous* preview URL inside
  // every setUploads updater (replace or reset), which covers the common
  // cases - re-picking a file, retrying after an error, and the post-submit
  // reset. We deliberately skip an unmount sweep so we don't have to read a
  // ref during render; on a single-page form the bounded leak (<= 6 previews)
  // disappears when the user navigates away.

  const toggleChip = (i: number) => {
    setSelectedChips((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  // Helper: revoke a state entry's preview URL if it has one. Pure function -
  // safe to call from setState updaters because it only reads what's passed in.
  const revokePreview = (s: UploadStatus) => {
    if (s.status === "success" && s.previewUrl) URL.revokeObjectURL(s.previewUrl);
  };

  // Stage a file for inclusion in the final form submission. No network
  // call here - files are buffered locally and shipped together when the
  // user submits the form. Validation is the only thing that can fail.
  const stageFile = useCallback((key: UploadKey, file: File) => {
    const isVideo = key === "selfieVideo";
    const validType = isVideo
      ? file.type.startsWith("video/")
      : file.type.startsWith("image/");
    const maxBytes = isVideo ? MAX_VIDEO_BYTES : MAX_PHOTO_BYTES;

    if (!validType) {
      setUploads((prev) => {
        revokePreview(prev[key]);
        return {
          ...prev,
          [key]: {
            status: "error",
            file,
            message: isVideo
              ? "That doesn't look like a video file. Please pick a video."
              : "That doesn't look like an image file. Please pick a photo.",
          },
        };
      });
      return;
    }
    if (file.size > maxBytes) {
      const limitMb = (maxBytes / (1024 * 1024)).toFixed(0);
      setUploads((prev) => {
        revokePreview(prev[key]);
        return {
          ...prev,
          [key]: {
            status: "error",
            file,
            message: `File is too large (over ${limitMb} MB). Please pick a smaller file.`,
          },
        };
      });
      return;
    }

    // Create a preview URL for image files. Videos just show a filename caption.
    const previewUrl = file.type.startsWith("image/") ? URL.createObjectURL(file) : null;
    setUploads((prev) => {
      revokePreview(prev[key]);
      return { ...prev, [key]: { status: "success", file, previewUrl } };
    });
  }, []);

  const onFileChange = (key: UploadKey) => (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    // Clearing the input so picking the same file again fires onChange.
    e.target.value = "";
    if (!file) return;
    stageFile(key, file);
  };

  // "Retry" in the new flow means "clear the error so I can pick a different
  // file" - re-trying the same too-big file would produce the same error.
  const retry = (key: UploadKey) => (e: ReactMouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setUploads((prev) => {
      revokePreview(prev[key]);
      return { ...prev, [key]: { status: "idle" } };
    });
  };

  const requiredPhotoKeys: PhotoKey[] = ["photoFront", "photoTopDown", "photoLeft", "photoRight", "photoBack"];
  const anyUploading = ALL_UPLOAD_KEYS.some((k) => uploads[k].status === "uploading");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submit.status === "submitting") return;

    if (anyUploading) {
      setSubmit({
        status: "error",
        message: "Please wait: a file is still uploading.",
      });
      return;
    }
    const missing = requiredPhotoKeys
      .filter((k) => uploads[k].status !== "success")
      .map((k) => PHOTO_LABELS[k]);
    if (missing.length > 0) {
      setSubmit({
        status: "error",
        message: `Please add a photo for: ${missing.join(", ")}.`,
      });
      return;
    }

    const form = e.currentTarget;
    const fd = new FormData(form);

    // Build a multipart payload containing text fields + checkbox array +
    // file binaries. The server forwards this in one POST to Jotform's
    // public submit endpoint (see app/api/submit-consultation/route.ts).
    const payload = new FormData();
    const appendText = (name: string, value: string) => {
      if (value) payload.append(name, value);
    };
    appendText("firstName", (fd.get("firstName") || "").toString().trim());
    appendText("lastName", (fd.get("lastName") || "").toString().trim());
    appendText("email", (fd.get("email") || "").toString().trim());
    appendText("phone", (fd.get("phone") || "").toString().trim());
    appendText("age", (fd.get("ageRange") || "").toString().trim());
    appendText("city", (fd.get("city") || "").toString().trim());
    appendText("norwoodStage", NORWOOD_VALUES[stage - 1] ?? "");
    appendText("timeline", (fd.get("timeline") || "").toString().trim());
    appendText("procedure", (fd.get("procedureInterest") || "").toString().trim());
    appendText("outcomeGoals", (fd.get("outcomeGoal") || "").toString().trim());
    payload.append("hp_field", (fd.get("hp_field") || "").toString());

    // Checkbox group - repeat the same key per selection.
    Array.from(selectedChips)
      .map((i) => CHIPS[i])
      .filter((v): v is string => Boolean(v))
      .forEach((label) => payload.append("areasToAddress", label));

    // Staged file bodies (validated above).
    for (const k of ALL_UPLOAD_KEYS) {
      const u = uploads[k];
      if (u.status === "success") payload.append(k, u.file, u.file.name);
    }

    setSubmit({ status: "submitting" });
    try {
      // No Content-Type header - the browser fills in the multipart boundary.
      const res = await fetch("/api/submit-consultation", {
        method: "POST",
        body: payload,
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        warning?: string;
        error?: string;
      };
      if (!res.ok || data.ok === false) {
        setSubmit({
          status: "error",
          message:
            data.error ||
            "Submission failed. Please try again, or email drrobertjoneshair@gmail.com directly.",
        });
        return;
      }
      setSubmit({ status: "success", warning: data.warning });
      form.reset();
      setSelectedChips(new Set([0, 2]));
      setStage(3);
      // Revoke every previewUrl as part of the reset state transition.
      setUploads((prev) => {
        for (const k of ALL_UPLOAD_KEYS) revokePreview(prev[k]);
        return EMPTY_UPLOADS;
      });
    } catch {
      setSubmit({
        status: "error",
        message:
          "Network error. Please try again, or email drrobertjoneshair@gmail.com directly.",
      });
    }
  };

  const stageLabel = STAGES[stage - 1]?.num ?? "III";

  // Render helpers
  const zoneStateClass = (s: UploadStatus): string => {
    if (s.status === "uploading") return "is-uploading";
    if (s.status === "success") return "is-success";
    if (s.status === "error") return "is-error";
    return "";
  };

  const renderPhotoZone = (u: { num: string; label: [string, string]; key: PhotoKey }) => {
    const state = uploads[u.key];
    const cls = `upload-zone ${zoneStateClass(state)}`.trim();
    return (
      <label
        key={u.num}
        className={cls}
        aria-busy={state.status === "uploading" ? true : undefined}
      >
        <span className="upload-zone-num">{u.num}</span>
        {state.status === "success" && state.previewUrl ? (
          <>
            <span
              className="upload-zone-thumb"
              style={{ backgroundImage: `url(${state.previewUrl})` }}
              aria-hidden="true"
            />
            <span className="upload-zone-check" aria-hidden="true">✓</span>
          </>
        ) : state.status === "uploading" ? (
          <>
            <span className="upload-zone-spinner" aria-hidden="true" />
            <span className="upload-zone-label">Uploading…</span>
          </>
        ) : state.status === "error" ? (
          <>
            <UploadArrow />
            <span className="upload-zone-label">Upload failed</span>
            <button
              type="button"
              className="upload-zone-retry"
              onClick={retry(u.key)}
            >
              Retry
            </button>
          </>
        ) : (
          <>
            <UploadArrow />
            <span className="upload-zone-label">
              {u.label[0]}
              <br />
              {u.label[1]}
            </span>
          </>
        )}
        <input
          type="file"
          accept="image/*"
          name={u.key}
          onChange={onFileChange(u.key)}
          disabled={state.status === "uploading"}
          hidden
        />
      </label>
    );
  };

  const videoState = uploads.selfieVideo;
  const videoCls = `video-upload ${zoneStateClass(videoState)}`.trim();

  return (
    <section className="consult-section" id="consult">
      <div className="container">
        <div className="fig-mark">
          <span className="num">FIG. 03</span>
          <span>Begin Your Consultation</span>
          <span className="line" />
          <span>Section Two of Twelve</span>
        </div>

        <div className="consult-grid">
          <div className="consult-intro">
            <h2 className="display-m h-caps">
              Find out what&apos;s possible. <span className="italic-line">Before you spend a dollar.</span>
            </h2>

            <p className="lead" style={{ marginBottom: 0 }}>
              Submit your photos and a few details. You&apos;ll get back a written assessment from Dr. Jones: your
              candidacy, the right procedure, an estimated graft count, and a cost range. Then you decide what to do
              next.
            </p>

            <ul className="consult-features">
              <li>
                <span className="consult-features-num">01</span>
                <div className="consult-features-text">
                  <strong>You&apos;ll know if you&apos;re a candidate</strong>
                  <span>
                    A clear yes, no, or &ldquo;wait.&rdquo; Not every patient should have surgery, and you&apos;ll be
                    told if you&apos;re one of them.
                  </span>
                </div>
              </li>
              <li>
                <span className="consult-features-num">02</span>
                <div className="consult-features-text">
                  <strong>You&apos;ll know what it&apos;ll cost</strong>
                  <span>
                    An honest range based on your photos and goals. No surprises later, no &ldquo;speak to a
                    coordinator.&rdquo;
                  </span>
                </div>
              </li>
              <li>
                <span className="consult-features-num">03</span>
                <div className="consult-features-text">
                  <strong>You&apos;ll know what to expect</strong>
                  <span>
                    Recommended procedure, recovery timeline, when you&apos;ll see results. You leave informed, not
                    pressured.
                  </span>
                </div>
              </li>
              <li>
                <span className="consult-features-num">04</span>
                <div className="consult-features-text">
                  <strong>You can take your time</strong>
                  <span>
                    Save the form mid-completion. Come back later. No countdowns, no sales calls, no follow-up unless
                    you ask.
                  </span>
                </div>
              </li>
            </ul>

            <p className="caption">
              Your information is encrypted, never shared, and used solely for your medical review.{" "}
              <a
                href="/legal/privacy"
                style={{ color: "var(--th-gold)", textDecoration: "underline", textUnderlineOffset: "3px" }}
              >
                Privacy policy
              </a>
              .
            </p>
          </div>

          {/*
            FORM INTEGRATION NOTE: This is a designed comp showing the editorial framing.
            For production v1, replace .consult-form-body contents with a Jotform embed
            (see toronto-hair-CLAUDE-CODE-HANDOFF.md). The .consult-form-header and .form-footer
            wrappers are the editorial frame and should remain.
          */}
          <form className="consult-form" onSubmit={onSubmit}>
            <div className="consult-form-header">
              <div className="consult-form-title">
                <span className="num">FORM 01 /</span>
                <span className="label">Photo Consultation</span>
              </div>
              <span className="consult-form-status">~ 8 min · Saveable mid-form</span>
            </div>

            <div className="consult-form-body">
              {/* A: BASICS */}
              <div className="form-section">
                <div className="form-section-head">
                  <span className="step">A /</span>
                  <span>Basics</span>
                </div>
                <div className="form-row">
                  <div className="form-field">
                    <label className="form-label" htmlFor="consult-firstName">First Name <span className="required">*</span></label>
                    <input id="consult-firstName" name="firstName" className="form-input" type="text" autoComplete="given-name" placeholder="John" required />
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="consult-lastName">Last Name <span className="required">*</span></label>
                    <input id="consult-lastName" name="lastName" className="form-input" type="text" autoComplete="family-name" placeholder="Smith" required />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-field">
                    <label className="form-label" htmlFor="consult-email">Email <span className="required">*</span></label>
                    <input id="consult-email" name="email" className="form-input" type="email" autoComplete="email" placeholder="you@email.com" required />
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="consult-phone">Phone</label>
                    <input id="consult-phone" name="phone" className="form-input" type="tel" autoComplete="tel" placeholder="(416) 555-0123" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-field">
                    <label className="form-label" htmlFor="consult-ageRange">Age <span className="required">*</span></label>
                    <select id="consult-ageRange" name="ageRange" className="form-select" defaultValue="" required>
                      <option value="">Select range</option>
                      <option>Under 25</option>
                      <option>25–35</option>
                      <option>35–45</option>
                      <option>45–55</option>
                      <option>55+</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="consult-city">City &amp; Country <span className="required">*</span></label>
                    <input id="consult-city" name="city" className="form-input" type="text" autoComplete="address-level2" placeholder="Toronto, Canada" required />
                  </div>
                </div>
                {/* Honeypot - invisible to humans, attractive to bots */}
                <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", height: 0, overflow: "hidden" }}>
                  <label htmlFor="consult-hp-field">Leave this field empty</label>
                  <input id="consult-hp-field" name="hp_field" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
                </div>
              </div>

              {/* B: NORWOOD SELECTOR */}
              <div className="form-section">
                <div className="form-section-head">
                  <span className="step">B /</span>
                  <span>Self-Identify Your Stage</span>
                </div>
                <label className="form-label">
                  Tap the photo closest to your current pattern <span className="required">*</span>
                </label>
                <div className="norwood-selector">
                  {STAGES.map((s, i) => {
                    const stageNumber = i + 1;
                    return (
                      <button
                        key={stageNumber}
                        type="button"
                        className={`norwood-stage${stage === stageNumber ? " selected" : ""}`}
                        data-stage={stageNumber}
                        onClick={() => setStage(stageNumber)}
                        aria-pressed={stage === stageNumber}
                      >
                        <div
                          className="norwood-stage-img"
                          style={{ backgroundImage: `image-set(url('/intake-form/norwood/norwood-stage-${stageNumber}.webp') type("image/webp"), url('/intake-form/norwood/norwood-stage-${stageNumber}.png') type("image/png"))` }}
                        />
                        <span className="norwood-stage-label">
                          <span className="num">{s.num}</span>
                          <span className="word">{s.word}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="norwood-help">
                  Stage {stageLabel} selected. Don&apos;t see one that fits, or unsure? Tell us in the notes section.
                  Dr. Jones will look at your photos directly.
                </p>
              </div>

              {/* C: PHOTO UPLOADS */}
              <div className="form-section">
                <div className="form-section-head">
                  <span className="step">C /</span>
                  <span>Photo Upload (5 required)</span>
                </div>
                <label className="form-label">
                  Take in natural daylight, no hat, hair dry. Tap each frame to upload.
                </label>
                <div className="upload-grid">
                  {UPLOADS.map(renderPhotoZone)}
                </div>
              </div>

              {/* D: VIDEO UPLOAD */}
              <div className="form-section">
                <div className="form-section-head">
                  <span className="step">D /</span>
                  <span>Video (Optional, but our patients who do, convert at 3x)</span>
                </div>
                <label
                  className={videoCls}
                  aria-busy={videoState.status === "uploading" ? true : undefined}
                >
                  <div className="video-upload-icon">
                    {videoState.status === "uploading" ? (
                      <span className="upload-zone-spinner" aria-hidden="true" />
                    ) : videoState.status === "success" ? (
                      <span aria-hidden="true" style={{ fontSize: "18px", lineHeight: 1, fontWeight: 700 }}>✓</span>
                    ) : (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <polygon points="23 7 16 12 23 17 23 7" />
                        <rect x="1" y="5" width="15" height="14" rx="2" />
                      </svg>
                    )}
                  </div>
                  <div className="video-upload-text">
                    <div className="video-upload-title">
                      {videoState.status === "uploading"
                        ? "Uploading video…"
                        : videoState.status === "success"
                        ? "Video added"
                        : videoState.status === "error"
                        ? "Video upload failed"
                        : "Add a Selfie Video"}
                    </div>
                    <div className="video-upload-desc">
                      {videoState.status === "success" || videoState.status === "uploading"
                        ? `${videoState.file.name} · ${formatBytes(videoState.file.size)}`
                        : videoState.status === "error"
                        ? videoState.message
                        : "1–3 minutes. Tell Dr. Jones in your own words: where you're losing hair, when you noticed, what concerns you most."}
                    </div>
                  </div>
                  {videoState.status === "error" ? (
                    <button
                      type="button"
                      className="upload-zone-retry video-upload-tag"
                      onClick={retry("selfieVideo")}
                    >
                      Retry
                    </button>
                  ) : (
                    <span className="video-upload-tag">
                      {videoState.status === "success"
                        ? "Added"
                        : videoState.status === "uploading"
                        ? "Uploading"
                        : "Recommended"}
                    </span>
                  )}
                  <input
                    type="file"
                    accept="video/*"
                    name="selfieVideo"
                    onChange={onFileChange("selfieVideo")}
                    disabled={videoState.status === "uploading"}
                    hidden
                  />
                </label>
              </div>

              {/* E: GOALS */}
              <div className="form-section">
                <div className="form-section-head">
                  <span className="step">E /</span>
                  <span>Goals &amp; Areas</span>
                </div>
                <label className="form-label">Areas to address (select all that apply)</label>
                <div className="chip-group">
                  {CHIPS.map((label, i) => (
                    <button
                      key={label}
                      type="button"
                      className={`chip${selectedChips.has(i) ? " selected" : ""}`}
                      onClick={() => toggleChip(i)}
                      aria-pressed={selectedChips.has(i)}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="form-row" style={{ marginTop: "1.5rem" }}>
                  <div className="form-field">
                    <label className="form-label" htmlFor="consult-timeline">Timeline</label>
                    <select id="consult-timeline" name="timeline" className="form-select" defaultValue="Just exploring">
                      <option>Just exploring</option>
                      <option>Within 3 months</option>
                      <option>3–6 months</option>
                      <option>6–12 months</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="consult-procedure">Procedure of Interest</label>
                    <select id="consult-procedure" name="procedureInterest" className="form-select" defaultValue="Not sure: let Dr. Jones recommend">
                      <option>Not sure: let Dr. Jones recommend</option>
                      <option>FUE Hair Transplant</option>
                      <option>FUT Hair Transplant</option>
                      <option>Eyebrow Transplant</option>
                      <option>Beard Transplant</option>
                      <option>Female Hair Restoration</option>
                      <option>Repair / Revision of Prior Work</option>
                      <option>PRP / Non-surgical Treatment</option>
                    </select>
                  </div>
                </div>

                <div className="form-row single" style={{ marginTop: "1rem" }}>
                  <div className="form-field">
                    <label className="form-label" htmlFor="consult-outcomeGoal">What outcome would make this worth it for you?</label>
                    <textarea
                      id="consult-outcomeGoal"
                      name="outcomeGoal"
                      className="form-textarea"
                      placeholder="Be specific. The more detail, the better Dr. Jones's review."
                    />
                  </div>
                </div>
              </div>
            </div>

            {submit.status === "success" ? (
              <div
                role="status"
                aria-live="polite"
                style={{
                  margin: "1.5rem 0",
                  padding: "1.5rem 1.75rem",
                  background: "rgba(120, 180, 110, 0.08)",
                  border: "1px solid rgba(140, 195, 130, 0.4)",
                  borderLeft: "3px solid rgba(140, 195, 130, 0.85)",
                  borderRadius: "2px",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.6875rem",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "rgba(140, 195, 130, 0.95)",
                    marginBottom: "0.5rem",
                  }}
                >
                  Submitted: thank you
                </div>
                <p style={{ fontSize: "0.95rem", lineHeight: 1.6, color: "var(--th-text-on-dark)", margin: 0 }}>
                  Your consultation request was sent to Dr. Jones. He reviews personally and a written assessment will land
                  in your inbox within 48 hours.
                  {submit.warning ? (
                    <span style={{ display: "block", marginTop: "0.5rem", fontStyle: "italic", color: "var(--th-text-on-dark-2, rgba(243,238,229,0.7))", fontSize: "0.8125rem" }}>
                      Dev note: {submit.warning}
                    </span>
                  ) : null}
                </p>
              </div>
            ) : null}

            {submit.status === "error" ? (
              <div
                role="alert"
                aria-live="assertive"
                style={{
                  margin: "1.5rem 0",
                  padding: "1.5rem 1.75rem",
                  background: "rgba(200, 100, 90, 0.08)",
                  border: "1px solid rgba(200, 100, 90, 0.4)",
                  borderLeft: "3px solid rgba(200, 100, 90, 0.85)",
                  borderRadius: "2px",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.6875rem",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "rgba(220, 130, 120, 0.95)",
                    marginBottom: "0.5rem",
                  }}
                >
                  Submission failed
                </div>
                <p style={{ fontSize: "0.95rem", lineHeight: 1.6, color: "var(--th-text-on-dark)", margin: 0 }}>
                  {submit.message}
                </p>
              </div>
            ) : null}

            <div className="form-footer">
              <div className="form-progress">
                <div className="form-progress-dot complete" />
                <div className="form-progress-dot complete" />
                <div className="form-progress-dot active" />
                <div className="form-progress-dot" />
                <div className="form-progress-dot" />
              </div>
              <span className="form-footer-meta">
                <strong>Reviewed by</strong> Dr. Robert Jones
              </span>
              <button
                type="submit"
                className="btn btn--primary"
                disabled={submit.status === "submitting" || anyUploading}
                style={
                  submit.status === "submitting" || anyUploading
                    ? { opacity: 0.7, cursor: "not-allowed" }
                    : undefined
                }
              >
                {submit.status === "submitting"
                  ? "Submitting…"
                  : anyUploading
                  ? "Uploading files…"
                  : (
                    <>Submit for Review <span className="arrow">→</span></>
                  )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
