"use client";

import { type FormEvent, useState } from "react";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; warning?: string }
  | { status: "error"; message: string };

export function FooterContactForm() {
  const [submit, setSubmit] = useState<SubmitState>({ status: "idle" });

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submit.status === "submitting") return;
    const form = e.currentTarget;
    const fd = new FormData(form);

    const fullName = (fd.get("name") || "").toString().trim();
    const email = (fd.get("email") || "").toString().trim();
    const phone = (fd.get("phone") || "").toString().trim();
    const message = (fd.get("message") || "").toString().trim();
    const hp = (fd.get("hp_field") || "").toString();

    if (!fullName || fullName.length < 2 || !email || !phone) {
      setSubmit({ status: "error", message: "Please fill in name, email, and phone." });
      return;
    }

    setSubmit({ status: "submitting" });
    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          outcomeGoal: message || "(no message - quick contact form submission)",
          source: "footer",
          hp_field: hp,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        warning?: string;
        error?: string;
      };
      if (!res.ok || data.ok === false) {
        setSubmit({
          status: "error",
          message: data.error || "Couldn't send. Try again or email us directly.",
        });
        return;
      }
      setSubmit({ status: "success", warning: data.warning });
      form.reset();
    } catch {
      setSubmit({
        status: "error",
        message: "Network error. Try again or email us directly.",
      });
    }
  };

  if (submit.status === "success") {
    return (
      <div className="footer-contact-success" role="status" aria-live="polite">
        <span className="footer-contact-success-mark" aria-hidden="true">
          ✓
        </span>
        <div>
          <strong>Sent.</strong> Dr. Jones reviews personally. Written response within 48 hours.
        </div>
      </div>
    );
  }

  return (
    <form className="footer-contact-form" onSubmit={onSubmit} noValidate>
      <div className="footer-contact-row">
        <label className="footer-contact-field">
          <span className="footer-contact-label">Name <span className="footer-contact-req" aria-hidden="true">*</span></span>
          <input
            name="name"
            type="text"
            autoComplete="name"
            required
            className="footer-contact-input"
            placeholder="Your name"
          />
        </label>
        <label className="footer-contact-field">
          <span className="footer-contact-label">Email <span className="footer-contact-req" aria-hidden="true">*</span></span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            className="footer-contact-input"
            placeholder="you@email.com"
          />
        </label>
      </div>
      <label className="footer-contact-field">
        <span className="footer-contact-label">Phone <span className="footer-contact-req" aria-hidden="true">*</span></span>
        <input
          name="phone"
          type="tel"
          autoComplete="tel"
          required
          className="footer-contact-input"
          placeholder="(416) 555-0123"
        />
      </label>
      <label className="footer-contact-field">
        <span className="footer-contact-label">Brief message (optional)</span>
        <textarea
          name="message"
          rows={2}
          className="footer-contact-input footer-contact-textarea"
          placeholder="A line or two about what you're considering."
          maxLength={500}
        />
      </label>
      {/* Honeypot */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", height: 0, overflow: "hidden" }}>
        <label htmlFor="footer-hp-field">Leave this empty</label>
        <input id="footer-hp-field" name="hp_field" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      {submit.status === "error" ? (
        <p className="footer-contact-error" role="alert">
          {submit.message}
        </p>
      ) : null}
      <button
        type="submit"
        className="btn btn--primary footer-contact-submit"
        disabled={submit.status === "submitting"}
      >
        {submit.status === "submitting" ? "Sending…" : (
          <>
            Send to Dr. Jones <span className="arrow">→</span>
          </>
        )}
      </button>
      <p className="footer-contact-meta">
        Personally reviewed by <strong>Dr. Robert Jones</strong> · written response within 48 hours
      </p>
    </form>
  );
}
