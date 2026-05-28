import type { ReactNode } from "react";
import Link from "next/link";
import { CelebSubNav } from "./CelebSubNav";

export type CelebSource = { label: string; url: string };

export type ImageReference = { label: string; url: string; description?: string };

export type ConditionFacts = {
  pattern?: string;
  ageOfOnset?: string;
  progression?: string;
  medicalContext?: string;
  notable?: string;
};

export type TreatmentFacts = {
  confirmed?: string;
  denied?: string;
  acknowledgedRegimen?: string;
};

export type CelebrityPageProps = {
  name: string;
  slug: string;
  era: string;
  summary: string;
  observation: string;
  technique: string;
  estimate: string;
  notes: ReactNode;
  disclosure?: "confirmed" | "denied" | "speculated" | "styling-damage" | "alopecia-areata";
  sources?: CelebSource[];
  conditionFacts?: ConditionFacts;
  treatmentFacts?: TreatmentFacts;
  medicalLiteratureContext?: string;
  educationalTakeaway?: string;
  imageReferences?: ImageReference[];
};

const FactRow = ({ label, value }: { label: string; value?: string }) => {
  if (!value || !value.trim()) return null;
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(160px, 200px) 1fr",
        gap: "1.5rem",
        padding: "1rem 0",
        borderBottom: "1px solid rgba(148,115,58,0.18)",
        alignItems: "baseline",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.6875rem",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "var(--th-gold-3)",
          fontWeight: 500,
        }}
      >
        {label}
      </div>
      <p style={{ fontSize: "0.9375rem", lineHeight: 1.65, color: "var(--th-text-on-light)", margin: 0 }}>
        {value}
      </p>
    </div>
  );
};

const disclosureLabel: Record<NonNullable<CelebrityPageProps["disclosure"]>, string> = {
  confirmed: "Confirmed by subject",
  denied: "Denied by subject",
  speculated: "Public speculation",
  "styling-damage": "Styling damage",
  "alopecia-areata": "Alopecia areata",
};

const disclosureColor: Record<NonNullable<CelebrityPageProps["disclosure"]>, string> = {
  confirmed: "rgba(140, 195, 130, 0.95)",
  denied: "rgba(220, 130, 120, 0.95)",
  speculated: "var(--th-gold)",
  "styling-damage": "rgba(180, 145, 70, 0.95)",
  "alopecia-areata": "rgba(180, 145, 70, 0.95)",
};

export function CelebrityPage({
  name,
  slug,
  era,
  summary,
  observation,
  technique,
  estimate,
  notes,
  disclosure = "speculated",
  sources = [],
  conditionFacts,
  treatmentFacts,
  medicalLiteratureContext,
  educationalTakeaway,
  imageReferences = [],
}: CelebrityPageProps) {
  const hasConditionFacts =
    conditionFacts &&
    [
      conditionFacts.pattern,
      conditionFacts.ageOfOnset,
      conditionFacts.progression,
      conditionFacts.medicalContext,
      conditionFacts.notable,
    ].some((v) => v && v.trim());

  const hasTreatmentFacts =
    treatmentFacts &&
    [treatmentFacts.confirmed, treatmentFacts.denied, treatmentFacts.acknowledgedRegimen].some(
      (v) => v && v.trim()
    );

  const initial = name.charAt(0);
  const dotColor = disclosureColor[disclosure];

  return (
    <>
      {/* TYPOGRAPHIC HERO - no random-person photo, just editorial typography on a grid pattern */}
      <section className="celeb-hero">
        <div className="celeb-hero-grid" aria-hidden="true" />
        <div className="celeb-hero-glow" aria-hidden="true" />
        <span className="celeb-hero-corner celeb-hero-corner-tl" aria-hidden="true" />
        <span className="celeb-hero-corner celeb-hero-corner-tr" aria-hidden="true" />
        <span className="celeb-hero-corner celeb-hero-corner-bl" aria-hidden="true" />
        <span className="celeb-hero-corner celeb-hero-corner-br" aria-hidden="true" />

        <div className="celeb-hero-inner">
          <div className="celeb-hero-figmark">
            <span className="num">CELEBRITY CASE</span>
            <span className="line" aria-hidden="true" />
            <span>{era}</span>
          </div>
          <div className="celeb-hero-row">
            <span className="celeb-hero-initial" aria-hidden="true">{initial}</span>
            <h1 className="celeb-hero-name">{name}</h1>
          </div>
          <div className="celeb-hero-disclosure">
            <span
              className="celeb-hero-disclosure-dot"
              style={{ background: dotColor, boxShadow: `0 0 16px ${dotColor}` }}
              aria-hidden="true"
            />
            <span className="celeb-hero-disclosure-label">{disclosureLabel[disclosure]}</span>
          </div>
          <p className="celeb-hero-summary">{summary}</p>
        </div>
      </section>

      {/* Sub-nav GRID - see all 18 at once */}
      <CelebSubNav currentSlug={slug} />

      {/* HAIR CONDITION - structured facts FIRST (cut to the chase) */}
      {hasConditionFacts ? (
        <section className="section section--paper">
          <div className="container" style={{ maxWidth: "880px" }}>
            <div className="fs-chapter-mark"><span className="num">01 /</span><span>Hair Condition</span><span className="line" /></div>
            <h2 className="fs-chapter-title">The <em>facts.</em></h2>
            <div style={{ marginTop: "2rem", padding: "1.5rem 1.75rem", background: "var(--th-paper)", border: "1px solid rgba(148, 115, 58, 0.22)", borderLeft: "3px solid var(--th-gold-3)", borderRadius: "2px" }}>
              <FactRow label="Pattern" value={conditionFacts?.pattern} />
              <FactRow label="Age of onset" value={conditionFacts?.ageOfOnset} />
              <FactRow label="Progression" value={conditionFacts?.progression} />
              <FactRow label="Medical context" value={conditionFacts?.medicalContext} />
              <FactRow label="Notable" value={conditionFacts?.notable} />
            </div>
          </div>
        </section>
      ) : null}

      {/* TREATMENT FACTS - structured */}
      {hasTreatmentFacts ? (
        <section className="section">
          <div className="container" style={{ maxWidth: "880px" }}>
            <div className="fs-chapter-mark"><span className="num">02 /</span><span>Treatment Facts</span><span className="line" /></div>
            <h2 className="fs-chapter-title">What&rsquo;s <em>on the record.</em></h2>
            <div style={{ marginTop: "2rem", padding: "1.5rem 1.75rem", background: "var(--th-paper)", border: "1px solid rgba(148, 115, 58, 0.22)", borderLeft: "3px solid var(--th-gold-3)", borderRadius: "2px" }}>
              <FactRow label="Confirmed" value={treatmentFacts?.confirmed} />
              <FactRow label="Denied" value={treatmentFacts?.denied} />
              <FactRow label="Acknowledged regimen" value={treatmentFacts?.acknowledgedRegimen} />
            </div>
          </div>
        </section>
      ) : null}

      {/* SOURCES - image refs + cited sources merged into one list */}
      {imageReferences.length > 0 || sources.length > 0 ? (
        <section className={hasTreatmentFacts ? "section section--paper" : "section"}>
          <div className="container" style={{ maxWidth: "880px" }}>
            <div className="fs-chapter-mark"><span className="num">03 /</span><span>Sources</span><span className="line" /></div>
            <h2 className="fs-chapter-title">Read it <em>directly.</em></h2>
            <p style={{ marginTop: "1.25rem", maxWidth: "62ch", color: "var(--th-text-on-light-2)", fontSize: "0.9375rem", lineHeight: 1.65, marginBottom: "2rem" }}>
              Public photo galleries, news articles, and primary sources, verifiable independently.
            </p>
            <div style={{ display: "grid", gap: "0.75rem" }}>
              {imageReferences.map((r) => (
                <a
                  key={`img-${r.url}`}
                  href={r.url}
                  target="_blank"
                  rel="noopener"
                  className="celeb-source-card celeb-source-card--gallery"
                >
                  <span className="celeb-source-card-tag">Photo Gallery</span>
                  <span className="celeb-source-card-label">
                    {r.label} <span className="celeb-source-card-arrow">↗</span>
                  </span>
                  {r.description ? (
                    <span className="celeb-source-card-desc">{r.description}</span>
                  ) : null}
                </a>
              ))}
              {sources.map((s) => (
                <a
                  key={`src-${s.url}`}
                  href={s.url}
                  target="_blank"
                  rel="noopener"
                  className="celeb-source-card"
                >
                  <span className="celeb-source-card-tag">Cited Source</span>
                  <span className="celeb-source-card-label">
                    {s.label} <span className="celeb-source-card-arrow">↗</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* WHY THIS MATTERS - combined educational takeaway + medical literature */}
      {(educationalTakeaway || medicalLiteratureContext) ? (
        <section className="section">
          <div className="container" style={{ maxWidth: "720px" }}>
            <div className="fs-chapter-mark"><span className="num">04 /</span><span>Why This Matters</span><span className="line" /></div>
            <h2 className="fs-chapter-title">For your <em>own research.</em></h2>
            <div className="fs-editorial">
              {educationalTakeaway ? <p>{educationalTakeaway}</p> : null}
              {medicalLiteratureContext ? (
                <p style={{ marginTop: "1.25rem", paddingTop: "1.25rem", borderTop: "1px solid rgba(212,176,105,0.18)" }}>
                  <strong>Medical literature:</strong> {medicalLiteratureContext}
                </p>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      {/* DEEPER ANALYSIS - compressed observation + technique + estimate */}
      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">05 /</span><span>Deeper Analysis</span><span className="line" /></div>
          <h2 className="fs-chapter-title">If we&rsquo;re <em>reading the case.</em></h2>
          <div className="fs-editorial">
            <p><strong>Observable record:</strong> {observation}</p>
            <p><strong>Technique read:</strong> {technique}</p>
            <p><strong>If it were our case:</strong> {estimate}</p>
          </div>
        </div>
      </section>

      {notes ? (
        <section className="section">
          <div className="container" style={{ maxWidth: "720px" }}>
            <div className="fs-chapter-mark"><span className="num">06 /</span><span>Notes</span><span className="line" /></div>
            <div className="fs-editorial">{notes}</div>
          </div>
        </section>
      ) : null}

      {/* DISCLAIMER - at the bottom, compressed */}
      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">07 /</span><span>How we wrote this</span><span className="line" /></div>
          <div className="fs-editorial" style={{ fontSize: "0.9375rem" }}>
            <p>
              <strong>{disclosureLabel[disclosure]}.</strong> We don&rsquo;t have access to {name}&rsquo;s medical records. Every claim above is sourced to mainstream press, peer-reviewed literature, or the subject&rsquo;s own public statements, verifiable via the source links. Where coverage is speculative, we say so.
            </p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>For your case</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>
            Celebrity analysis is educational. Your situation is specific. Send photos and Dr. Jones reviews personally.
          </p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/resources/celebrity-hair-transplants" className="btn btn--ghost">Browse all 18 cases <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
