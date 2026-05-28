"use client";

import { type FormEvent, useState } from "react";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success" }
  | { status: "error"; message: string };

export function NewsletterForm() {
  const [submit, setSubmit] = useState<SubmitState>({ status: "idle" });

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submit.status === "submitting") return;

    const form = e.currentTarget;
    const fd = new FormData(form);
    const email = (fd.get("email") || "").toString().trim();
    const hp = (fd.get("hp_field") || "").toString();

    if (!email) {
      setSubmit({ status: "error", message: "Please enter your email address." });
      return;
    }

    setSubmit({ status: "submitting" });
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, hp_field: hp }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };
      if (!res.ok || data.ok === false) {
        setSubmit({
          status: "error",
          message: data.error || "Couldn't subscribe. Please try again.",
        });
        return;
      }
      setSubmit({ status: "success" });
    } catch {
      setSubmit({
        status: "error",
        message: "Network error. Please try again.",
      });
    }
  };

  if (submit.status === "success") {
    // Replace the form with a confirmation message in the same container.
    // Uses inline styling tuned to the surrounding footer-newsletter-pod
    // aesthetic so we don't need a new CSS class for a one-off element.
    return (
      <p
        className="footer-newsletter-form"
        role="status"
        aria-live="polite"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.625rem",
          margin: 0,
          padding: "0.875rem 1rem",
          background: "rgba(212, 176, 105, 0.08)",
          border: "1px solid rgba(212, 176, 105, 0.3)",
          borderLeft: "3px solid var(--th-gold)",
          borderRadius: "2px",
          color: "var(--th-text-on-dark)",
          fontFamily: "var(--font-mono)",
          fontSize: "0.8125rem",
          letterSpacing: "0.04em",
        }}
      >
        <span aria-hidden="true" style={{ color: "var(--th-gold)", fontSize: "0.875rem" }}>
          ✓
        </span>
        You&apos;re on the list.
      </p>
    );
  }

  return (
    <form className="footer-newsletter-form" onSubmit={onSubmit} noValidate>
      <input
        name="email"
        type="email"
        className="footer-newsletter-input"
        placeholder="your@email.com"
        required
        aria-label="Email address"
        disabled={submit.status === "submitting"}
      />
      <button
        type="submit"
        className="btn btn--primary"
        style={{ padding: "0.875rem 1.25rem", fontSize: "0.75rem" }}
        disabled={submit.status === "submitting"}
      >
        {submit.status === "submitting" ? "Subscribing…" : "Subscribe"} <span className="arrow">→</span>
      </button>
      {/* Honeypot - invisible to humans, attractive to bots. */}
      <div
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px", height: 0, overflow: "hidden" }}
      >
        <label htmlFor="newsletter-hp-field">Leave this field empty</label>
        <input
          id="newsletter-hp-field"
          name="hp_field"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>
      {submit.status === "error" ? (
        <p
          role="alert"
          aria-live="assertive"
          style={{
            flexBasis: "100%",
            margin: "0.5rem 0 0",
            fontFamily: "var(--font-mono)",
            fontSize: "0.6875rem",
            letterSpacing: "0.08em",
            color: "rgba(220, 130, 120, 0.95)",
          }}
        >
          {submit.message}
        </p>
      ) : null}
    </form>
  );
}
