import type { ReactNode } from "react";
import Link from "next/link";
import { PageHero } from "./PageHero";

export type PatientStoryQuote = { text: string; attribution: string; sourceUrl?: string; sourceLabel?: string };

export type PatientStoryProps = {
  patient: string;
  era: string;
  procedure: string;
  graftCount?: string;
  primarySourceLabel: string;
  primarySourceUrl: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroItalicTail: string;
  heroBg?: string;
  heroPos?: string;
  lead: ReactNode;
  story: ReactNode;
  quotes: PatientStoryQuote[];
  clinicalContext: ReactNode;
  additionalSources?: { label: string; url: string }[];
};

export function PatientStoryPage({
  patient,
  era,
  procedure,
  graftCount,
  primarySourceLabel,
  primarySourceUrl,
  heroEyebrow,
  heroHeadline,
  heroItalicTail,
  heroBg = "/jones-technique/hero.jpg",
  heroPos = "center 35%",
  lead,
  story,
  quotes,
  clinicalContext,
  additionalSources = [],
}: PatientStoryProps) {
  return (
    <>
      <PageHero
        backgroundImage={heroBg}
        backgroundPosition={heroPos}
        figureNum="Patient Story"
        figureLabel="✦"
        eyebrow={heroEyebrow}
        headline={heroHeadline}
        italicTail={heroItalicTail}
        lead={lead}
        metaRight={
          <>
            <strong>{procedure}</strong>
            {graftCount ? <><br />{graftCount}</> : null}
            <br />Source <strong>{primarySourceLabel}</strong>
            <br />Era <strong>{era}</strong>
          </>
        }
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">DISCLOSURE</span><span>How this story was sourced</span><span className="line" /></div>
          <div className="fs-catalog-note" role="note">
            <strong>Patient-published, not us.</strong>
            This story is excerpted from {primarySourceLabel}, where {patient} published the original review. We don&rsquo;t paraphrase, embellish, or extend the quoted text. The full version lives on the source platform and is linked at the bottom of this page.
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>The Case</span><span className="line" /></div>
          <h2 className="fs-chapter-title">In their <em>own words.</em></h2>
          <div className="fs-editorial">{story}</div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "880px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>Verbatim Quotes</span><span className="line" /></div>
          <h2 className="fs-chapter-title">From the <em>original review.</em></h2>
          <div style={{ display: "grid", gap: "1.25rem", marginTop: "2.5rem" }}>
            {quotes.map((q, i) => (
              <article
                key={i}
                style={{
                  padding: "1.75rem 2rem",
                  background: "var(--th-paper)",
                  border: "1px solid rgba(148, 115, 58, 0.22)",
                  borderLeft: "3px solid var(--th-gold-3)",
                  borderRadius: "2px",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-italic)",
                    fontStyle: "italic",
                    fontSize: "1.0625rem",
                    lineHeight: 1.7,
                    color: "var(--th-text-on-light)",
                    marginBottom: "1rem",
                  }}
                >
                  &ldquo;{q.text}&rdquo;
                </p>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.6875rem",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "var(--th-text-on-light-2)",
                  }}
                >
                  {q.attribution}
                </div>
                {q.sourceUrl ? (
                  <a
                    href={q.sourceUrl}
                    target="_blank"
                    rel="noopener"
                    style={{
                      display: "inline-block",
                      marginTop: "0.75rem",
                      fontSize: "0.8125rem",
                      color: "var(--th-gold-3)",
                      borderBottom: "1px solid rgba(148,115,58,0.4)",
                    }}
                  >
                    {q.sourceLabel || "Read the source"} ↗
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>Clinical Context</span><span className="line" /></div>
          <h2 className="fs-chapter-title">What this case <em>illustrates.</em></h2>
          <div className="fs-editorial">{clinicalContext}</div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">SOURCES</span><span>Verify directly</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Read the <em>full original.</em></h2>
          <ul style={{ listStyle: "none", padding: 0, margin: "2rem 0 0", display: "grid", gap: "0.875rem" }}>
            <li style={{ paddingLeft: "1.5rem", borderLeft: "2px solid rgba(148,115,58,0.35)" }}>
              <a
                href={primarySourceUrl}
                target="_blank"
                rel="noopener"
                style={{
                  color: "var(--th-text-on-light)",
                  borderBottom: "1px solid rgba(148,115,58,0.4)",
                  fontSize: "0.9375rem",
                  lineHeight: 1.5,
                }}
              >
                {primarySourceLabel} <span style={{ opacity: 0.6, marginLeft: "0.5rem", fontSize: "0.75rem" }}>↗</span>
              </a>
            </li>
            {additionalSources.map((s) => (
              <li key={s.url} style={{ paddingLeft: "1.5rem", borderLeft: "2px solid rgba(148,115,58,0.35)" }}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener"
                  style={{
                    color: "var(--th-text-on-light)",
                    borderBottom: "1px solid rgba(148,115,58,0.4)",
                    fontSize: "0.9375rem",
                    lineHeight: 1.5,
                  }}
                >
                  {s.label} <span style={{ opacity: 0.6, marginLeft: "0.5rem", fontSize: "0.75rem" }}>↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>For your case</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>
            Patient stories show what&rsquo;s possible. Your case is specific. Send photos and Dr. Jones reviews personally. The written assessment tells you whether something similar fits your situation.
          </p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/results/stories" className="btn btn--ghost">More patient stories <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
