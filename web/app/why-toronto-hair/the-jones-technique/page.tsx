import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "The Jones Technique | Toronto Hair Transplant Methodology | Dr. Robert Jones, 25 Years Refined" },
  description:
    "The Jones Technique: hairline first, large-session FUE when appropriate, surgeon-supervised always, donor preserved for life. 25 years of refinement. (905) 236-1048.",
  alternates: { canonical: "/why-toronto-hair/the-jones-technique" },
};

const pillars = [
  {
    num: "Pillar 01",
    title: "Hairline design first.",
    body:
      "Every Jones case starts with the hairline drawn on your face, by hand, with a surgical marker, while you sit upright and look in a mirror. The hairline is the most artistic step in hair restoration. It is also the most permanent. We get it right before any graft is placed.",
  },
  {
    num: "Pillar 02",
    title: "Large-session FUE, when it fits.",
    body:
      "Dr. Jones performed the world's first large-session FUE in 2003: over a thousand grafts in a single day. For the right candidate, that means one procedure instead of two, faster time-to-result, and fewer follicles wasted on repeat anesthesia. For the wrong candidate, we say so. The point of the technique is precision, not volume.",
  },
  {
    num: "Pillar 03",
    title: "Surgeon-supervised. Always.",
    body:
      "Direct surgeon oversight on every case. Dr. Jones is in the room, directing the work as it happens. The clinical team, trained on the Jones Technique, executes under his eye, follicle by follicle, calibrated to angle, depth, density, and direction he specifies. Not parallel rooms, not an assembly line.",
  },
  {
    num: "Pillar 04",
    title: "Donor-area preserved for life.",
    body:
      "Hair is a finite resource. The follicles available to transplant are the ones at the back of your head, and once they're moved, they don't grow back. The Jones Technique extracts conservatively, distributes evenly across the donor area, and never depletes the donor for short-term coverage gains. The goal is a result that holds at fifty as well as it did at thirty-five.",
  },
];

const procedureFlow = [
  {
    step: "01",
    title: "Consultation & candidacy",
    body:
      "Photo or Zoom consult with Dr. Jones directly, not a coordinator. You'll get a written assessment: candidate or not, what procedure fits, an estimated graft count, and a cost range. No pressure, no countdowns.",
  },
  {
    step: "02",
    title: "Hairline design",
    body:
      "On surgery day, before any graft is placed, we sit you up at a mirror and draw the hairline by hand. You see it before it goes in. We adjust until it looks right. Only then do we begin.",
  },
  {
    step: "03",
    title: "Extraction under direct supervision",
    body:
      "A trained clinical team performs the extraction with Dr. Jones in the room: every follicle, one at a time, with a small punch, at the angle and selection he specifies. The donor area is preserved, distributed evenly, and held for the long term.",
  },
  {
    step: "04",
    title: "Implantation under direct supervision",
    body:
      "The surgical team implants the grafts at the angles and density Dr. Jones specifies, follicle by follicle, into the recipient site he prepared. He oversees and adjusts throughout. Your hairline is calibrated by the surgeon who drew it.",
  },
  {
    step: "05",
    title: "Recovery & follow-up",
    body:
      "You go home the same day. You take a long weekend off work. By day seven to ten you're presentable. New growth begins around month four. Final result lands around month twelve. Photo follow-ups at one, three, six, and twelve months.",
  },
];

const youGet = [
  {
    title: "A hairline that ages with you.",
    body:
      "Not stamped on. Not pluggy. Not a row of soldiers. A hairline that thins and recedes naturally with the rest of your hair as you age, because the angles, density, and direction are calibrated to look that way from the start.",
  },
  {
    title: "A donor area you can wear short.",
    body:
      "Even-distribution extraction means no patches, no thinned-out strips, no visible scarring at scalp-trimmer length. You can keep your hair short for life and the donor area looks intact.",
  },
  {
    title: "A result that doesn't peak at year one.",
    body:
      "Twelve months in, most patients can't tell where work was done. Five years in, the result still looks the way it did at twelve months, because the donor wasn't depleted and the design was conservative on day one.",
  },
];

export default function JonesTechniquePage() {
  return (
    <>
      <PageHero
        backgroundImage="/jones-technique/hero.jpg"
        backgroundPosition="center 30%"
        figureNum="The Methodology"
        figureLabel="✦"
        eyebrow="The Jones Technique"
        headline="One technique."
        italicTail="Twenty-five years of refinement."
        lead="The Jones Technique is the practical record of a quarter-century of refinement: hairline design, large-session FUE, surgeon-led oversight, and the patient-by-patient consistency that comes from doing the same thing thousands of times."
        metaRight={
          <>
            Performed by <strong>Dr. Robert Jones</strong>
            <br />
            6,000+ procedures · 100+ physicians trained
          </>
        }
      />

      {/* Opener */}
      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark">
            <span className="num">INTRODUCTION</span>
            <span>What it is, what it isn&rsquo;t</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">A technique is <em>not a brand name.</em></h2>
          <div className="fs-editorial">
            <p>
              The Jones Technique isn&rsquo;t a marketing term. It&rsquo;s the actual methodology Dr. Jones has
              practised, refined, and trained over 100 physicians in, built on the world&rsquo;s first
              large-session FUE he performed in 2003 and a quarter-century of clinical work since.
            </p>
            <p>
              Below: the four pillars that distinguish it, the procedure flow you&rsquo;ll experience as a patient,
              and what you actually walk away with.
            </p>
          </div>
        </div>
      </section>

      {/* Four pillars */}
      <section className="section">
        <div className="container" style={{ maxWidth: "1100px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER I</span>
            <span>The Four Pillars</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title" style={{ marginBottom: "3rem" }}>
            What makes it <em>the Jones Technique.</em>
          </h2>

          <div style={{ display: "grid", gap: "2.5rem" }}>
            {pillars.map((p) => (
              <article
                key={p.num}
                className="row-220-1fr"
                style={{
                  padding: "2rem 0",
                  borderTop: "1px solid rgba(212, 176, 105, 0.18)",
                }}
              >
                <div>
                  <div className="overline" style={{ marginBottom: "0.5rem" }}>{p.num}</div>
                </div>
                <div>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
                      fontWeight: 500,
                      letterSpacing: "-0.01em",
                      lineHeight: 1.15,
                      marginBottom: "1rem",
                      textTransform: "uppercase",
                      color: "var(--th-text-on-dark)",
                    }}
                  >
                    {p.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "1.125rem",
                      lineHeight: 1.8,
                      color: "var(--th-text-on-dark)",
                      maxWidth: "60ch",
                    }}
                  >
                    {p.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Procedure flow */}
      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "780px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER II</span>
            <span>The Procedure Flow</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">What it looks like, <em>step by step.</em></h2>

          <ol className="fs-timeline" style={{ marginTop: "2.5rem" }}>
            {procedureFlow.map((step) => (
              <li key={step.step} className="fs-timeline-item">
                <div className="fs-timeline-year">Step {step.step}</div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Pull quote */}
      <section className="section section--ink-deep">
        <div className="container" style={{ maxWidth: "780px" }}>
          <blockquote className="fs-pullquote">
            <p className="fs-pullquote-text">
              &ldquo;The technique wasn&rsquo;t new. The idea that you could scale it was. That&rsquo;s what changed
              the field.&rdquo;
            </p>
            <cite className="fs-pullquote-cite">Dr. Robert Jones</cite>
          </blockquote>
        </div>
      </section>

      {/* What you get */}
      <section className="section section--light">
        <div className="container">
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER III</span>
            <span>The Outcome</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">What you actually <em>walk away with.</em></h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1.5rem",
              marginTop: "2.5rem",
            }}
          >
            {youGet.map((y, i) => (
              <article
                key={y.title}
                style={{
                  padding: "2rem 1.75rem",
                  background: "var(--th-paper)",
                  border: "1px solid rgba(148, 115, 58, 0.2)",
                  borderRadius: "2px",
                }}
              >
                <div className="overline" style={{ marginBottom: "1rem", color: "var(--th-gold-3)" }}>
                  {String(i + 1).padStart(2, "0")} / What You Get
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.5rem",
                    fontWeight: 500,
                    lineHeight: 1.2,
                    marginBottom: "1rem",
                    color: "var(--th-text-on-light)",
                  }}
                >
                  {y.title}
                </h3>
                <p style={{ fontSize: "1rem", lineHeight: 1.65, color: "var(--th-text-on-light)" }}>
                  {y.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Honest framing */}
      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER IV</span>
            <span>The Honest Frame</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">When it&rsquo;s <em>not for you.</em></h2>
          <div className="fs-editorial">
            <p>
              Not every patient should have surgery. Some are too early, better served by finasteride, minoxidil,
              and a follow-up in twelve to twenty-four months. Some don&rsquo;t have enough donor supply to deliver
              the coverage they want. Some have unrealistic expectations the technique can&rsquo;t meet honestly.
            </p>
            <p>
              In any of those cases you&rsquo;ll be told. That&rsquo;s the same standard Dr. Jones has held for
              twenty-five years: the right answer for your situation, not the answer that fills a surgery slot.
            </p>
          </div>
        </div>
      </section>

      {/* CTA shelf */}
      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Find out if it fits</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>
            The simplest way to know whether the Jones Technique is right for you is to send photos. Dr. Jones
            will tell you, in writing: candidate or not, what procedure fits, what it&rsquo;ll cost. No pressure,
            no follow-up unless you ask.
          </p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">
              Send Your Photos <span className="arrow">→</span>
            </Link>
            <Link href="/contact/book-consultation" className="btn btn--ghost">
              Book a Free Zoom <span className="arrow">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
