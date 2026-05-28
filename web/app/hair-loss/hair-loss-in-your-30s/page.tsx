import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Hair Loss in Your 30s | Most Common Decade for Hair Transplant | Dr. Robert Jones, Toronto" },
  description:
    "Hair loss in your 30s: the most common decade for hair transplant. Pattern established, results predictable. Dr. Robert Jones. (905) 236-1048.",
  alternates: { canonical: "/hair-loss/hair-loss-in-your-30s" },
};

export default function In30sPage() {
  return (
    <>
      <PageHero
        backgroundImage="/hairloss-30s/hero.jpg"
        backgroundPosition="center 25%"
        figureNum="By Life Stage"
        figureLabel="The Sweet Spot"
        eyebrow="Hair Loss in Your 30s"
        headline="The most common"
        italicTail="surgical decade."
        lead="By their 30s, most men with pattern loss have a defined hairline shape, a stable rate of progression, and intact donor density. That combination makes the 30s the most common decade for surgical consultation, and the easiest to plan for."
        metaRight={<><>Reviewed by <strong>Dr. Robert Jones</strong></><br />Most common surgical age</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>Why It's the Sweet Spot</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Pattern defined. <em>Donor intact.</em></h2>
          <div className="fs-editorial">
            <p>Three things converge in the typical 30-something patient: <strong>1.</strong> the pattern of loss is well-defined (you know roughly what you have and what you don&rsquo;t), <strong>2.</strong> the donor area at the back of the head is intact and high-density, <strong>3.</strong> the rate of progression has typically slowed compared to the 20s, especially with a few years of medication on board.</p>
            <p>Surgery in this window is the most predictable. Hairline design has clear endpoints: patients usually want a slightly mature hairline rather than chasing a 20-year-old&rsquo;s. Donor supply easily covers what&rsquo;s needed for Norwood III–IV cases (the most common stages at this age). Recovery is fast.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>Honest Considerations</span><span className="line" /></div>
          <h2 className="fs-chapter-title">A few things <em>to know.</em></h2>
          <div className="fs-editorial">
            <p><strong>1. Your final pattern may not be done forming.</strong> Even at 35, the pattern can continue to progress through your 40s. Surgical planning typically reserves donor supply for one or two future cases, never depleting the donor in a single procedure.</p>
            <p><strong>2. Medication still matters.</strong> Surgery moves DHT-resistant follicles to the recipient site. The surrounding native hair is still susceptible to ongoing miniaturisation. Without finasteride/minoxidil, the result floats in a thinning frame; with medication, it integrates and holds.</p>
            <p><strong>3. Hairline design is age-calibrated.</strong> A hairline drawn for a 35-year-old sits slightly higher and more conservative than one for a 25-year-old, as it should. The result reads as &ldquo;he&rsquo;s kept his hair well&rdquo; rather than &ldquo;he had work done.&rdquo;</p>
            <p>Send photos and you&rsquo;ll get a written assessment with a specific plan: graft count, technique, hairline target, what to expect.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Most patients here send photos first</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>Dr. Jones reviews and sends back an honest assessment, including whether you&rsquo;re ready for surgery now or whether medication first makes more sense.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/contact/book-consultation" className="btn btn--ghost">Book a Free Zoom <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
