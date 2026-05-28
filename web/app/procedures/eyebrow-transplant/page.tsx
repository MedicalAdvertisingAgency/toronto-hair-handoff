import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";
import { MedicalProcedureSchema } from "@/components/seo/StructuredData";

export const metadata: Metadata = {
  title: { absolute: "Eyebrow Transplant Toronto | Hair-by-Hair Sculpting | Dr. Robert Jones, ABHRS Diplomate" },
  description:
    "Eyebrow transplant in Toronto by Dr. Robert Jones. Hair-by-hair sculpting that grows naturally. No more pencils or microblading. Call (905) 236-1048.",
  alternates: { canonical: "/procedures/eyebrow-transplant" },
  openGraph: {
    title: "Eyebrow Transplant Toronto: Dr. Robert Jones",
    description: "Hair-by-hair eyebrow restoration: 150–400 grafts, sculpted growth direction, permanent. Free photo consultation.",
    url: "/procedures/eyebrow-transplant",
    type: "article",
  },
};

export default function EyebrowPage() {
  return (
    <>
            <MedicalProcedureSchema
        name="Eyebrow Transplant"
        description="Hair-by-hair eyebrow restoration via long-hair FUE. 150-400 grafts, sculpted growth direction, permanent results."
        url="/procedures/eyebrow-transplant"
        recoveryTime="Scabs/redness 7 days; shedding weeks 2-4; regrowth months 3-4; full results months 6-12."
      /><PageHero
        backgroundImage="/procedures-eyebrow/hero.jpg"
        backgroundPosition="center 25%"
        figureNum="Specialty"
        figureLabel="Detail Work"
        eyebrow="Eyebrow Transplant"
        headline="Hair-by-hair."
        italicTail="Sculpted, not stamped."
        lead="Eyebrow restoration is the most artistic step in the field. Each follicle is placed at a specific angle, depth, and density to recreate the way eyebrows actually grow. No more daily pencil. No microblading touch-ups every twelve months. Permanent."
        metaRight={<><>Performed by <strong>Dr. Robert Jones</strong></><br />Typical session <strong>200 – 400 grafts</strong></>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>What It Is</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Why eyebrow work <em>is its own discipline.</em></h2>
          <div className="fs-editorial">
            <p>Eyebrow hair grows in a precise, near-horizontal direction across the brow. The angle changes subtly across the length, with the head of the brow growing more upward and the tail growing more flat. Get the angle wrong by even ten degrees and the result reads as obvious.</p>
            <p>Each transplanted follicle is placed individually using FUE (typically taken from above the ears or the occipital donor area) with the angle, depth, and direction calibrated for that exact spot in the brow. A typical session uses 200 to 400 grafts per brow. The whole procedure takes 4 to 6 hours.</p>
            <p>Done well, the result looks like the eyebrows you should have grown. Done badly, it looks like rows of pubic hair. The difference is entirely in the surgeon's hand.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>Who It's For</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Five common <em>candidate profiles.</em></h2>
          <div className="fs-editorial">
            <p><strong>1. Over-plucked brows from the 90s and 2000s.</strong> Decades of plucking can cause permanent loss. Restoration brings them back in the shape you want, not the shape fashion gave you twenty years ago.</p>
            <p><strong>2. Sparse or naturally thin brows.</strong> Some people simply have thin brow hair from birth. Eyebrow transplant adds density without ongoing maintenance.</p>
            <p><strong>3. Scarring from injury or burns.</strong> Brow hair doesn't grow back through scar tissue. Transplant restores normal-looking density across the scarred area.</p>
            <p><strong>4. Alopecia areata in remission.</strong> Once the autoimmune activity is stable, transplanted hair grows normally.</p>
            <p><strong>5. Patients tired of microblading.</strong> Microblading fades and needs touch-ups every 12–18 months. Eyebrow transplant is one procedure, permanent. No ongoing maintenance appointments, no recurring fade-and-redo cycles..</p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>Recovery & Maintenance</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Permanent. <em>Low-maintenance.</em></h2>
          <div className="fs-editorial">
            <p>Eyebrow procedures take 4–6 hours and use 200–400 grafts per brow. Recovery is short: small scabs at each implantation site for the first 5–7 days, easily covered with hair worn over the area or a hat. Most patients are presentable in seven to ten days.</p>
            <p>New growth begins around month four; final result lands at month twelve. Once it's grown in, the maintenance is light: trim the brow hairs as they grow (they grow at the pace of scalp hair, faster than native brow). No more daily pencil. No microblading touch-ups every twelve months.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Send photos of your brows</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>Front-facing photos of your brows in natural light. Dr. Jones reviews personally and sends back density estimates, design notes, and a quoted range.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/contact/book-consultation" className="btn btn--ghost">Book a Free Zoom <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
