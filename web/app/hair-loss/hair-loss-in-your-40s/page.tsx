import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Hair Loss in Your 40s | Stabilizing or Progressing | Dr. Robert Jones, Toronto" },
  description:
    "Hair loss in your 40s: the decade where the final pattern becomes clear and surgical planning is straightforward. Dr. Robert Jones. (905) 236-1048.",
  alternates: { canonical: "/hair-loss/hair-loss-in-your-40s" },
};

export default function In40sPage() {
  return (
    <>
      <PageHero
        backgroundImage="/hairloss-40s/hero.jpg"
        backgroundPosition="center 25%"
        figureNum="By Life Stage"
        figureLabel="Stable"
        eyebrow="Hair Loss in Your 40s"
        headline="The pattern"
        italicTail="is mostly final."
        lead="By your 40s, the pattern is usually close to final. What&rsquo;s gone is gone, what&rsquo;s left is what&rsquo;s staying. That makes surgical planning straightforward and results highly predictable. The framework, plainly."
        metaRight={<><>Reviewed by <strong>Dr. Robert Jones</strong></><br />Pattern usually stable</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>Pattern Stability</span><span className="line" /></div>
          <h2 className="fs-chapter-title">What you have. <em>What's staying.</em></h2>
          <div className="fs-editorial">
            <p>By age 40, the pattern of loss is usually close to its final shape. Some progression continues into the 50s, but the rate is slow and the eventual final stage is usually predictable. For surgical planning, that means: the hairline can be designed with confidence, donor supply can be allocated knowing roughly how much will be needed long-term, and the result will integrate with the surrounding hair as you continue to age.</p>
            <p>The 40s are also the decade where many patients decide they&rsquo;re ready. Career stability, financial stability, and the realisation that the loss isn&rsquo;t going to stop on its own all combine to make this the second-most-common surgical decade after the 30s.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>What's Different at 40+</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Compared to your 30s.</h2>
          <div className="fs-editorial">
            <p><strong>Hairline design is more conservative.</strong> A natural 40-something hairline sits slightly higher than a 30-something one. Lower hairlines age poorly. They end up looking out of place as the surrounding hair continues to age.</p>
            <p><strong>Donor evaluation matters more.</strong> Some patients have begun showing modest donor thinning by their 40s. The donor evaluation in consultation gives you an honest picture of what&rsquo;s available and whether it can support the coverage you want.</p>
            <p><strong>Medical therapy is still worth considering.</strong> Even at 45, finasteride preserves what you have. The native hair around the transplanted area still benefits from protection. That&rsquo;s the difference between a 10-year and a lifetime result.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>The right age, the right plan</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>Send photos for an honest read. Dr. Jones reviews personally and tells you what&rsquo;s realistic for your specific case.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/contact/book-consultation" className="btn btn--ghost">Book a Free Zoom <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
