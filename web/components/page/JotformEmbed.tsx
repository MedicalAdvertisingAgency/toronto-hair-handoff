"use client";

import { useEffect, useRef, useState } from "react";

export type JotformEmbedProps = {
  /** Your Jotform form ID (the long number from the form URL) */
  formId: string;
  /** Optional minimum height in px while the iframe is loading (default: 900) */
  minHeight?: number;
  /** Optional title for the iframe (a11y) */
  title?: string;
};

/**
 * Embeds a Jotform form with auto-resizing height (Jotform posts a postMessage
 * with the rendered height - we listen and adjust the iframe accordingly).
 *
 * Wrapped in a styled frame that matches the Toronto.Hair gold-hairline aesthetic
 * so the iframe doesn't look like a third-party drop-in.
 */
export function JotformEmbed({ formId, minHeight = 900, title = "Photo Consultation Form" }: JotformEmbedProps) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [height, setHeight] = useState<number>(minHeight);

  useEffect(() => {
    function onMessage(e: MessageEvent) {
      // Jotform posts messages from form.jotform.com / submit.jotform.com / cdn.jotfor.ms
      const isJotformOrigin =
        typeof e.origin === "string" &&
        (e.origin.endsWith(".jotform.com") ||
          e.origin === "https://form.jotform.com" ||
          e.origin === "https://www.jotform.com" ||
          e.origin === "https://submit.jotform.com" ||
          e.origin === "https://cdn.jotfor.ms");
      if (!isJotformOrigin) return;
      if (typeof e.data !== "string") return;

      // Jotform sends messages like "setHeight:1234:{formId}" or "scrollIntoView:..." etc.
      const parts = e.data.split(":");
      const action = parts[0];
      if (action === "setHeight" || action === "setMinHeight") {
        const h = parseInt(parts[1] ?? "", 10);
        if (Number.isFinite(h) && h > 0) {
          setHeight(Math.max(h, minHeight));
        }
      }
      // Auto-scroll on submit so confirmation is visible
      if (action === "scrollIntoView") {
        iframeRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [minHeight]);

  return (
    <div
      style={{
        position: "relative",
        background: "var(--th-paper)",
        border: "1px solid rgba(148, 115, 58, 0.22)",
        borderLeft: "3px solid var(--th-gold-3)",
        borderRadius: "2px",
        overflow: "hidden",
        boxShadow: "0 0 32px -8px rgba(212, 176, 105, 0.12)",
      }}
    >
      <div
        style={{
          padding: "1.25rem 1.75rem 0.75rem",
          borderBottom: "1px solid rgba(148, 115, 58, 0.18)",
          background: "rgba(247, 243, 234, 0.6)",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.6875rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "var(--th-gold-3)",
            marginBottom: "0.25rem",
          }}
        >
          Form 01 · Photo Consultation
        </div>
        <div style={{ fontSize: "0.8125rem", color: "var(--th-text-on-light-2)", lineHeight: 1.5 }}>
          Personally reviewed by <strong>Dr. Robert Jones</strong> · written response within 48 hours · submissions encrypted in transit
        </div>
      </div>
      <iframe
        ref={iframeRef}
        src={`https://form.jotform.com/${encodeURIComponent(formId)}`}
        title={title}
        loading="lazy"
        allow="camera; geolocation; microphone; autoplay; encrypted-media; fullscreen"
        scrolling="no"
        style={{
          display: "block",
          width: "100%",
          minHeight: `${minHeight}px`,
          height: `${height}px`,
          border: 0,
          background: "var(--th-paper)",
        }}
      />
      <div
        style={{
          padding: "0.875rem 1.75rem",
          background: "rgba(247, 243, 234, 0.6)",
          borderTop: "1px solid rgba(148, 115, 58, 0.18)",
          fontFamily: "var(--font-mono)",
          fontSize: "0.6875rem",
          letterSpacing: "0.12em",
          color: "var(--th-text-on-light-2)",
          textTransform: "uppercase",
        }}
      >
        Form by Jotform · TLS-encrypted submission · Files stored on Jotform&rsquo;s secure servers
      </div>
    </div>
  );
}
