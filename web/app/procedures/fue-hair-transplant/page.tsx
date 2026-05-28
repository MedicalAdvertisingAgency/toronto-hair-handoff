import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";
import { MedicalProcedureSchema } from "@/components/seo/StructuredData";

export const metadata: Metadata = {
  title: { absolute: "FUE Hair Transplant Toronto | Dr. Robert Jones | World's First Large-Session FUE 2003" },
  description:
    "FUE hair transplant in Toronto by Dr. Robert Jones, who performed the world's first large-session FUE in 2003. ABHRS Diplomate, ISHRS Fellow. Call (905) 236-1048.",
  alternates: { canonical: "/procedures/fue-hair-transplant" },
  openGraph: {
    title: "FUE Hair Transplant Toronto: Dr. Robert Jones",
    description: "Scar-free, single-day, surgeon-led FUE in Oakville. Free photo consultation.",
    url: "/procedures/fue-hair-transplant",
    type: "article",
  },
};

const candidates = [
  {
    title: "Receding hairline (Norwood II–IV)",
    body: "The most common candidate profile. A natural hairline restored without a linear scar. Recovery in days, results over months.",
  },
  {
    title: "Crown thinning",
    body: "Crown work is technically demanding because hair grows in a whorl pattern. The Jones Technique calibrates angle and direction to follow the natural growth pattern.",
  },
  {
    title: "Diffuse thinning, with adequate donor",
    body: "When the back-of-head donor area can spare grafts and the loss pattern is stable, FUE delivers density across the top while the donor remains intact for life.",
  },
  {
    title: "Patients who want short hairstyles",
    body: "FUE leaves no linear scar, only thousands of pinpoint extraction sites that heal nearly invisibly. You can keep your hair short for life and the donor area looks intact.",
  },
  {
    title: "Repair candidates from prior transplants",
    body: "FUE is the technique of choice for fixing pluggy hairlines, visible scarring, or density gaps from earlier work. Repair is its own specialty. See the Repair & Revision page.",
  },
];

const recovery = [
  { day: "Day 0", title: "Surgery day", body: "8–10 hours, depending on graft count. Local anesthesia. You're awake but comfortable. You leave the same evening with a small bandage on the donor area only." },
  { day: "Day 1–3", title: "Initial healing", body: "Mild swelling around the forehead is normal and temporary. Donor area scabs over in pinpoint dots. You can resume desk work immediately if you want to." },
  { day: "Day 7–10", title: "Presentable", body: "Most patients are presentable in one to two weeks. Recipient-area scabs have come off. Donor area looks like a freshly buzzed haircut. You can wear a hat without disturbing anything." },
  { day: "Week 3–6", title: "The shed", body: "The transplanted hairs shed. This is normal and expected: the hair shaft falls out, but the follicle is alive and dormant. Don't panic." },
  { day: "Month 4–6", title: "New growth begins", body: "First new hairs emerge. They'll be fine and short at first. Density builds steadily over the next six months." },
  { day: "Month 12", title: "Final result", body: "Mature density. Hair styled as you would any other hair. Twelve months in, most patients can't tell where work was done." },
];

const relatedProcedures = [
  { href: "/procedures/fut-hair-transplant", title: "FUT (Strip Surgery)", desc: "When maximum density in a single session is the priority. Hair worn longer hides any scar." },
  { href: "/procedures/fue-hair-transplant/no-shave-fue", title: "No-Shave FUE", desc: "FUE without shaving the donor area, for patients who can't be off work for two weeks." },
  { href: "/procedures/fue-hair-transplant/large-session-fue", title: "Large-Session FUE", desc: "4,500+ grafts in a single day. The technique Dr. Jones pioneered in 2003." },
  { href: "/procedures/repair-and-revision", title: "Repair & Revision", desc: "Fixing pluggy hairlines, visible scarring, or density gaps from earlier work." },
];

export default function FUEPage() {
  return (
    <>
      <MedicalProcedureSchema
        name="FUE Hair Transplant"
        description="Follicular Unit Extraction: individual follicles harvested with a small punch, one at a time. Scar-free, surgeon-led. Dr. Robert Jones performed the world's first large-session FUE in 2003 and has refined the technique across 25+ years and 6,000+ procedures."
        url="/procedures/fue-hair-transplant"
        recoveryTime="Visible recovery in 7–14 days; growth begins 3–6 months post-op; full result at 12 months."
      />
      <PageHero
        backgroundImage="/procedures-fue/hero.jpg"
        backgroundPosition="center 25%"
        figureNum="Procedure"
        figureLabel="FUE"
        eyebrow="Follicular Unit Extraction"
        headline="A natural hairline."
        italicTail="Scar-free. Single day."
        lead="Follicular unit extraction led by the surgeon who performed the world's first large-session FUE in 2003. Scar-free, single-day, surgeon-led. The same standard for twenty-five years."
        metaRight={
          <>
            Performed by <strong>Dr. Robert Jones</strong>
            <br />
            Typical session <strong>1,500 – 4,500 grafts</strong>
          </>
        }
      />

      {/* What it is */}
      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER I</span>
            <span>Plain Language</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">What FUE <em>actually is.</em></h2>
          <div className="fs-editorial">
            <p>
              Follicular unit extraction is a hair restoration surgery that moves hair from the back of your head
              to the areas that have thinned. The follicles at the back are genetically resistant to the hormone
              that causes male-pattern baldness (DHT). Once moved, they keep that resistance. Permanently.
            </p>
            <p>
              FUE differs from older &ldquo;strip surgery&rdquo; (FUT) in how the donor hair is harvested. Instead
              of removing a strip of scalp and dissecting it, FUE extracts each follicular unit one at a time,
              directly from the scalp, using a small punch, typically 0.7 to 1.0 mm in diameter.
            </p>
            <p>
              The result: <strong>no linear scar</strong>. The donor area heals to thousands of pinpoint dots that
              are invisible under any normal-length haircut, and short hair is fine for life.
            </p>
            <p>
              Dr. Jones performed the world&rsquo;s first large-session FUE in 2003 (over a thousand grafts in a
              single day) when typical FUE volumes were still in the low hundreds. The large-session methodology he
              pioneered is now standard practice globally.
            </p>
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="section">
        <div className="container" style={{ maxWidth: "1080px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER II</span>
            <span>Candidacy</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">Who <em>it&rsquo;s for.</em></h2>

          <div className="fs-editorial" style={{ maxWidth: "60ch", marginBottom: "2.5rem" }}>
            <p>
              FUE works best for patients with stable hair loss, adequate donor supply, and realistic expectations.
              Below: the most common candidate profiles. None of these are guarantees: candidacy is determined by
              actual examination of your scalp, not by category.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1.25rem",
            }}
          >
            {candidates.map((c, i) => (
              <article
                key={c.title}
                style={{
                  padding: "1.75rem 1.75rem 1.5rem",
                  background: "linear-gradient(180deg, rgba(28, 25, 22, 0.6) 0%, rgba(19, 17, 16, 0.6) 100%)",
                  border: "1px solid rgba(212, 176, 105, 0.2)",
                  borderRadius: "2px",
                }}
              >
                <div className="overline" style={{ marginBottom: "0.875rem", color: "var(--th-gold)" }}>
                  Candidate {String(i + 1).padStart(2, "0")}
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.375rem",
                    fontWeight: 500,
                    lineHeight: 1.2,
                    marginBottom: "0.875rem",
                    color: "var(--th-text-on-dark)",
                  }}
                >
                  {c.title}
                </h3>
                <p style={{ fontSize: "1rem", lineHeight: 1.65, color: "var(--th-text-on-dark)" }}>{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Jones Technique callout */}
      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "880px" }}>
          <div
            style={{
              padding: "clamp(2rem, 4vw, 3rem)",
              background: "linear-gradient(135deg, rgba(212, 176, 105, 0.08) 0%, rgba(148, 115, 58, 0.04) 100%)",
              border: "1px solid rgba(148, 115, 58, 0.25)",
              borderLeft: "3px solid var(--th-gold-3)",
              borderRadius: "2px",
            }}
          >
            <div className="overline" style={{ marginBottom: "1rem", color: "var(--th-gold-3)" }}>
              The Jones Technique · FUE
            </div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                fontWeight: 500,
                lineHeight: 1.15,
                letterSpacing: "-0.012em",
                marginBottom: "1.25rem",
                textTransform: "uppercase",
                color: "var(--th-text-on-light)",
              }}
            >
              Hairline first. <em style={{ fontFamily: "var(--font-italic)", fontStyle: "italic", color: "var(--th-gold-3)", fontSize: "0.95em" }}>Surgeon-led extraction.</em>
            </h2>
            <p style={{ fontSize: "1.0625rem", lineHeight: 1.75, color: "var(--th-text-on-light)", maxWidth: "60ch", marginBottom: "1.5rem" }}>
              Every Jones FUE case starts with a hand-drawn hairline you see and approve before any graft is placed.
              Extraction is carried out by a trained clinical team under Dr. Jones&rsquo;s direct, in-room
              supervision: angle, depth, and selection calibrated to his standard. The donor area is preserved
              evenly across its full breadth, never depleted in one zone for short-term coverage.
            </p>
            <Link href="/why-toronto-hair/the-jones-technique" className="btn btn--ghost">
              Read the full methodology <span className="arrow">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* What patients walk away with */}
      <section className="section">
        <div className="container" style={{ maxWidth: "780px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER III</span>
            <span>What You Walk Away With</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">Done by the surgeon. <em>Calibrated to you.</em></h2>
          <div className="fs-editorial">
            <p>
              Your hairline is hand-drawn by Dr. Jones at the start of the day, in front of the mirror, with you
              involved in the design. Extraction is carried out by a trained clinical team under his direct, in-room
              supervision: angle, depth, and selection calibrated to his standard. The donor area is preserved
              evenly across its full breadth, never depleted in one zone for short-term coverage gains. The result
              is a hairline that ages with you, a donor area you can wear short for life, and density that holds at
              year five the way it looks at year one.
            </p>
            <p>
              Most patients are presentable at week two, see early growth at month four, and hit their final mature
              result at month twelve. Photo follow-ups happen at one, three, six, and twelve months, directly with
              Dr. Jones, in writing.
            </p>
          </div>
        </div>
      </section>

      {/* Recovery timeline */}
      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "780px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER IV</span>
            <span>Recovery Timeline</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">Twelve months, <em>day by day.</em></h2>

          <ol className="fs-timeline" style={{ marginTop: "2.5rem" }}>
            {recovery.map((r) => (
              <li key={r.day} className="fs-timeline-item">
                <div className="fs-timeline-year">{r.day}</div>
                <h3>{r.title}</h3>
                <p>{r.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Evidence: RealSelf, no fabricated cases */}
      <section className="section section--light">
        <div className="container" style={{ maxWidth: "780px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER V</span>
            <span>The Evidence</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">Verified cases, <em>third-party hosted.</em></h2>
          <div className="fs-editorial" style={{ maxWidth: "60ch" }}>
            <p>
              Our on-site gallery is being rebuilt case by case with patient consent. Until then, the verifiable
              record of Dr. Jones&rsquo;s FUE work lives on RealSelf: third-party hosted, patient-uploaded,
              independently verified. <strong>146 photos</strong>, <strong>36 reviews averaging 4.8 / 5</strong>,
              and <strong>201 patient questions answered</strong>. None of it controlled by us.
            </p>
          </div>

          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "2rem" }}>
            <a
              href="https://www.realself.com/dr/robert-jones-oakville-on#photos-1494008"
              target="_blank"
              rel="noopener"
              className="btn btn--primary"
            >
              FUE cases on RealSelf <span className="arrow">↗</span>
            </a>
            <Link href="/results/stories" className="btn btn--ghost">
              Patient stories <span className="arrow">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Related procedures */}
      <section className="section">
        <div className="container">
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER VI</span>
            <span>Related Procedures</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">If FUE <em>isn&rsquo;t the right fit.</em></h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1.25rem",
              marginTop: "2.5rem",
            }}
          >
            {relatedProcedures.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                style={{
                  display: "block",
                  padding: "1.75rem",
                  background: "linear-gradient(180deg, rgba(28, 25, 22, 0.6) 0%, rgba(19, 17, 16, 0.6) 100%)",
                  border: "1px solid rgba(212, 176, 105, 0.2)",
                  borderRadius: "2px",
                  transition: "all 200ms var(--ease-default)",
                }}
              >
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.375rem",
                    fontWeight: 500,
                    color: "var(--th-text-on-dark)",
                    marginBottom: "0.5rem",
                  }}
                >
                  {p.title}
                </h3>
                <p style={{ fontSize: "0.9375rem", lineHeight: 1.55, color: "var(--th-text-on-dark)", marginBottom: "1rem" }}>
                  {p.desc}
                </p>
                <span className="btn--link">
                  Learn more <span className="arrow">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA shelf */}
      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Find out if FUE fits</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>
            Send photos and you&rsquo;ll get a written assessment from Dr. Jones: candidate or not, recommended
            graft count, recommended technique, and a cost range. No pressure, no follow-up unless you ask.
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
