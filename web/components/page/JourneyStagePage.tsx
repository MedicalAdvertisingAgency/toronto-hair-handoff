import type { ReactNode } from "react";
import Link from "next/link";
import { PageHero } from "./PageHero";

type StageNav = { href: string; label: string };

type Chapter = {
  num?: string;
  label: string;
  title: ReactNode;
  italicTail?: ReactNode;
  paragraphs: ReactNode[];
  background?: "paper" | "dark" | "light";
};

export type JourneyStagePageProps = {
  stage: 1 | 2 | 3 | 4 | 5 | 6;
  title: ReactNode;
  italicTail?: ReactNode;
  lead: ReactNode;
  heroImg: string;
  heroPos?: string;
  summary?: ReactNode;
  chapters: Chapter[];
  prev?: StageNav;
  next?: StageNav;
};

const stageRoman = ["", "I", "II", "III", "IV", "V", "VI"];
const stageWord = ["", "Understanding", "Solutions", "Choosing", "Consultation", "Procedure", "Recovery"];

export function JourneyStagePage({
  stage,
  title,
  italicTail,
  lead,
  heroImg,
  heroPos = "center 30%",
  summary,
  chapters,
  prev,
  next,
}: JourneyStagePageProps) {
  return (
    <>
      <PageHero
        backgroundImage={heroImg}
        backgroundPosition={heroPos}
        figureNum={`Patient Journey · Stage ${stageRoman[stage]}`}
        figureLabel="✦"
        eyebrow={`Stage ${String(stage).padStart(2, "0")} / ${stageWord[stage]}`}
        headline={title}
        italicTail={italicTail}
        lead={lead}
        metaRight={
          <>
            Stage <strong>{stage} of 6</strong>
            <br />
            Reviewed by <strong>Dr. Robert Jones</strong>
          </>
        }
      />

      {summary ? (
        <section className="section section--paper">
          <div className="container" style={{ maxWidth: "720px" }}>
            <div className="fs-chapter-mark">
              <span className="num">SUMMARY</span>
              <span>The 30-second version</span>
              <span className="line" />
            </div>
            <div className="fs-editorial">{summary}</div>
          </div>
        </section>
      ) : null}

      {chapters.map((ch, idx) => {
        const cls = ch.background === "dark" ? "section" : ch.background === "light" ? "section section--light" : "section section--paper";
        return (
          <section key={idx} className={cls}>
            <div className="container" style={{ maxWidth: "720px" }}>
              <div className="fs-chapter-mark">
                <span className="num">{ch.num ?? `CHAPTER ${stageRoman[idx + 1] ?? idx + 1}`}</span>
                <span>{ch.label}</span>
                <span className="line" />
              </div>
              <h2 className="fs-chapter-title">
                {ch.title}
                {ch.italicTail ? (
                  <>
                    {" "}
                    <em>{ch.italicTail}</em>
                  </>
                ) : null}
              </h2>
              <div className="fs-editorial">
                {ch.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* Stage navigation */}
      <section className="section section--ink-deep">
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1.5rem",
              maxWidth: "880px",
              margin: "0 auto",
            }}
          >
            {prev ? (
              <Link
                href={prev.href}
                style={{
                  display: "block",
                  padding: "1.75rem",
                  border: "1px solid rgba(212, 176, 105, 0.2)",
                  borderRadius: "2px",
                  background: "linear-gradient(180deg, rgba(28, 25, 22, 0.6) 0%, rgba(19, 17, 16, 0.6) 100%)",
                }}
              >
                <div className="overline" style={{ marginBottom: "0.5rem", color: "var(--th-gold)" }}>← Previous</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", color: "var(--th-text-on-dark)" }}>{prev.label}</div>
              </Link>
            ) : <div />}
            {next ? (
              <Link
                href={next.href}
                style={{
                  display: "block",
                  padding: "1.75rem",
                  border: "1px solid rgba(212, 176, 105, 0.2)",
                  borderRadius: "2px",
                  background: "linear-gradient(180deg, rgba(28, 25, 22, 0.6) 0%, rgba(19, 17, 16, 0.6) 100%)",
                  textAlign: "right",
                }}
              >
                <div className="overline" style={{ marginBottom: "0.5rem", color: "var(--th-gold)" }}>Next →</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", color: "var(--th-text-on-dark)" }}>{next.label}</div>
              </Link>
            ) : <div />}
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Skip ahead: send photos</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>
            The patient process reads in six stages. The fastest way through it is to send photos. Dr. Jones reviews
            personally and you skip directly to the consultation.
          </p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/contact/book-consultation" className="btn btn--ghost">Book a Free Zoom <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
