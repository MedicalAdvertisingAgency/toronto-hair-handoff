import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Toronto.Hair Built to Last | Brand Beyond the Founder | Hair Transplant Continuity" },
  description:
    "Toronto.Hair is structured to outlast its founder. Trained team, documented methodology, succession planning. 25 years and counting. (905) 236-1048.",
  alternates: { canonical: "/why-toronto-hair/built-to-last" },
};

export default function BuiltToLastPage() {
  return (
    <>
      <PageHero
        backgroundImage="/jones-technique/hero.jpg"
        backgroundPosition="center 35%"
        figureNum="Standards"
        figureLabel="✦"
        eyebrow="Built to Last"
        headline="Beyond"
        italicTail="any single career."
        lead="Most hair-restoration practices are built around a single physician. When the surgeon retires or moves on, the brand goes with them, and so does patient continuity. Toronto.Hair is designed differently: brand-first, with succession built in."
        metaRight={<><>Designed for <strong>continuity</strong></><br />Beyond <strong>any single career</strong></>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>Why It Matters for Patients</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Continuity <em>of care.</em></h2>
          <div className="fs-editorial">
            <p>Hair restoration produces results that mature over twelve months and continue to evolve over decades. Patients often consider second sessions, refinement work, or repair of older surgeries years after the original procedure. When the original surgeon retires or the practice changes hands, that continuity disappears, and patients are left starting over with someone unfamiliar with their case history.</p>
            <p>A practice built brand-first preserves continuity. The clinical record stays accessible. The methodology stays consistent. The team handles ongoing care under the same standards regardless of which individual surgeon performs your specific work. For long-term patients, that consistency matters more than any single name on a wall.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>The Practical Plan</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Founder. <em>Then succession.</em></h2>
          <div className="fs-editorial">
            <p>Dr. Jones is the founding medical director and performs every case at launch. Over the coming years, the practice is designed to recruit and train additional surgeons in the Jones Technique, adding capacity without compromising standards. Eventually, those surgeons take over routine procedures while Dr. Jones focuses on complex cases and continued training.</p>
            <p>The model is comparable to how senior teaching hospitals operate: an institutional standard, taught and replicated, surviving any individual's tenure. The surgeons trained globally over the past two decades are evidence that the methodology transfers cleanly.</p>
          </div>
          <div style={{ marginTop: "2rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link href="/why-toronto-hair/training" className="btn btn--ghost">Surgeons we&rsquo;ve trained <span className="arrow">→</span></Link>
            <Link href="/why-toronto-hair/the-jones-technique" className="btn btn--ghost">The methodology <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>For now, you work with Dr. Jones</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>Today, every case is performed by Dr. Jones personally. Tomorrow, the standards stay the same regardless of who specifically holds the punch. The continuity is the point.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/why-toronto-hair/founding-story" className="btn btn--ghost">The full founding story <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
