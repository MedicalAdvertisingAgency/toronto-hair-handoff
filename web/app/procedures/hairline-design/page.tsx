import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";
import { MedicalProcedureSchema } from "@/components/seo/StructuredData";

export const metadata: Metadata = {
  title: { absolute: "Hairline Design Toronto | Natural Hairlines Hand-Drawn by Dr. Robert Jones" },
  description:
    "Custom hairline design in Toronto, hand-drawn by Dr. Robert Jones before any graft is placed. The most artistic step in hair restoration. Call (905) 236-1048.",
  alternates: { canonical: "/procedures/hairline-design" },
  openGraph: {
    title: "Hairline Design Toronto: Dr. Robert Jones",
    description: "The most artistic step in hair restoration. Hand-drawn, calibrated, approved by you first.",
    url: "/procedures/hairline-design",
    type: "article",
  },
};

export default function HairlineDesignPage() {
  return (
    <>
            <MedicalProcedureSchema
        name="Hairline Design Consultation"
        description="Hand-drawn hairline design before any graft is placed, calibrated to face, age, and hair characteristics. The most artistic step in restoration."
        url="/procedures/hairline-design"
        recoveryTime="Not applicable: design step."
      /><PageHero
        backgroundImage="/procedures-hairline/hero.jpg"
        backgroundPosition="center 30%"
        figureNum="Methodology"
        figureLabel="Hairline"
        eyebrow="Hairline Design"
        headline="The most"
        italicTail="artistic step."
        lead="Every Jones case starts here: a hairline drawn on your face by hand, while you sit upright at a mirror. You see it, we adjust until it's right, you approve it. Only then does a single graft get placed."
        metaRight={<><>Designed personally by <strong>Dr. Robert Jones</strong></><br />The most permanent step in the procedure</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>Why It Matters</span><span className="line" /></div>
          <h2 className="fs-chapter-title">The hairline <em>defines the result.</em></h2>
          <div className="fs-editorial">
            <p>Density behind the hairline can be improved with future surgery if needed. Donor area can sometimes recover from minor over-extraction. But the hairline itself (its shape, its height, its symmetry, its temple peaks, its irregularity) is the most permanent decision in the entire procedure. A bad hairline at thirty looks worse at fifty as the surrounding hair changes around it.</p>
            <p>Get the hairline right and the rest of the work has a frame to live inside. Get it wrong and no amount of density behind it can compensate.</p>
            <p>That's why hairline design is the first step, not an afterthought, and why it's done by the surgeon, not delegated.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "780px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>The Variables</span><span className="line" /></div>
          <h2 className="fs-chapter-title">What Dr. Jones <em>actually considers.</em></h2>
          <div className="fs-editorial">
            <p><strong>Your age.</strong> A 30-year-old's hairline shouldn't look like a 19-year-old's. It should look like the hairline a 30-year-old should naturally have. Designing &ldquo;too young&rdquo; produces a result that ages poorly and reads as obvious within a few years.</p>
            <p><strong>Your facial structure.</strong> Hairline height is calibrated to your forehead, the proportions of your face, and the position of your temple peaks. A hairline four fingers above the brow line is roughly average; specific to your face, &ldquo;average&rdquo; might be slightly higher or lower.</p>
            <p><strong>Your hair characteristics.</strong> Coarse hair gives the appearance of more density per graft than fine hair. Curly hair covers more visual area than straight. The hairline density is calibrated to what your hair will actually look like at the front, not what we'd put on someone else.</p>
            <p><strong>Long-term loss pattern.</strong> If your loss is likely to progress (younger patient, family history of advanced loss), the hairline is designed slightly higher and more conservative, leaving room to integrate naturally with future loss without producing a stranded patch.</p>
            <p><strong>The irregularity.</strong> Natural hairlines aren't perfectly straight or perfectly arched. They have slight variations, micro-irregularities, scattered single follicles at the front edge that soften the line. A hairline drawn perfectly straight reads as obvious. The irregularity is what makes it look natural..</p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>The Process</span><span className="line" /></div>
          <h2 className="fs-chapter-title">How it actually <em>happens, on the day.</em></h2>
          <div className="fs-editorial">
            <p>You arrive at the clinic and meet Dr. Jones. We sit you upright at a mirror, not laid back, not reclined. You hold the mirror; he stands behind. He marks the proposed hairline with a surgical marker, then walks you through what he's drawn: the height, the temple peaks, the irregularity, why each decision.</p>
            <p>You react. You ask for adjustments. You hold up old photos if you have them. He erases and redraws as many times as it takes. There is no time pressure on this step: it routinely takes 30–45 minutes, sometimes longer.</p>
            <p>When you're satisfied (really satisfied, not &ldquo;I guess that's fine&rdquo;) only then do we proceed to anaesthesia and extraction. The hairline you approved is the one we build to, follicle by follicle, over the rest of the day.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Discuss your hairline</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>Hairline design happens on surgery day, but the conversation about what you want starts in consultation. Send photos and bring old photos to your Zoom. The more data Dr. Jones has, the better the design.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/why-toronto-hair/the-jones-technique" className="btn btn--ghost">The full methodology <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
