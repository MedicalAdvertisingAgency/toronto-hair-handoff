import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";
import { MedicalProcedureSchema } from "@/components/seo/StructuredData";

export const metadata: Metadata = {
  title: { absolute: "Beard Transplant Toronto | Fill Patchy or Absent Beards | Dr. Robert Jones, ABHRS Diplomate" },
  description:
    "Beard transplant in Toronto to fill patchy, scarred, or absent beards. Permanent natural growth by Dr. Robert Jones, ABHRS Diplomate. Call (905) 236-1048.",
  alternates: { canonical: "/procedures/beard-transplant" },
  openGraph: {
    title: "Beard Transplant Toronto: Dr. Robert Jones",
    description: "FUE beard restoration: permanent, surgeon-led, calibrated to your facial structure. Free photo consultation in Oakville.",
    url: "/procedures/beard-transplant",
    type: "article",
  },
};

export default function BeardPage() {
  return (
    <>
            <MedicalProcedureSchema
        name="Beard Transplant"
        description="FUE beard restoration for patchy, scarred, or absent beards. Permanent, surgeon-led, calibrated to facial structure."
        url="/procedures/beard-transplant"
        recoveryTime="Visible recovery 7-10 days; growth begins 3-4 months; full results 12 months."
      /><PageHero
        backgroundImage="/procedures-beard/hero.jpg"
        backgroundPosition="center 30%"
        figureNum="Specialty"
        figureLabel="Facial Hair"
        eyebrow="Beard Transplant"
        headline="The beard"
        italicTail="you'd grow if you could."
        lead="FUE beard restoration for patchy or absent facial hair. Donor follicles taken from the back of the head and placed at the angle and direction native beard hair grows. Permanent. Calibrated to your face."
        metaRight={<><>Performed by <strong>Dr. Robert Jones</strong></><br />Typical session <strong>1,500 – 3,000 grafts</strong></>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>What It Is</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Why beard restoration <em>is its own discipline.</em></h2>
          <div className="fs-editorial">
            <p>Beard hair grows differently than scalp hair: coarser, faster, at sharper downward angles. A beard transplant uses scalp hair (typically from the lower back of the head) implanted at beard angles and densities. The transplanted hair takes on a beard-like character over the first year as it acclimates.</p>
            <p>Common cases: genetically patchy beards, scarred or burned facial areas, transitioning patients seeking facial masculinisation, or simply men who want fuller cheeks, denser jawline, or a connected mustache-to-beard transition.</p>
            <p>The work is dense and detailed. A typical full beard uses 2,000–3,000 grafts. Goatee or moustache only uses 800–1,500. Each follicle placed individually at the angle native beard would grow. Once it grows in, it grows for life..</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>Recovery & Maintenance</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Permanent. <em>Low-maintenance.</em></h2>
          <div className="fs-editorial">
            <p>Recovery: small scabs at each implantation site for 5–7 days. Donor area at the back of the head heals like any FUE donor. Hair styled to cover the donor while it scabs. Beard area is openly visible during the healing. Most patients take 7–10 days off work or wear a hat.</p>
            <p>New growth begins around month four; final result lands at month twelve. Once it's grown in, you trim and groom it like any beard. The transplanted hair grows at scalp-hair pace (faster than native beard), so trimming is the maintenance.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Send beard photos</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>Front and both profiles in natural light. Dr. Jones reviews and sends back density estimates, design notes, and a quoted range.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/contact/book-consultation" className="btn btn--ghost">Book a Free Zoom <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
