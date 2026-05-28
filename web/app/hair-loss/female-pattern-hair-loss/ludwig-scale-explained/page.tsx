import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Ludwig Scale Explained | 3 Stages of Female Pattern Hair Loss | Dr. Robert Jones, Toronto" },
  description:
    "Ludwig Scale for female pattern hair loss: three stages from early thinning to advanced loss. Reviewed by Dr. Robert Jones. Call (905) 236-1048.",
  alternates: { canonical: "/hair-loss/female-pattern-hair-loss/ludwig-scale-explained" },
};

const stages = [
  { num: "I", body: "Mild diffuse thinning across the top of the scalp with the part line slightly widened. Frontal hairline preserved. Most common stage at which patients first seek consultation. Usually best treated medically first; surgery rarely needed." },
  { num: "II", body: "More pronounced thinning across the crown, with the part line clearly visible and the scalp showing through under direct light. Hairline still preserved. Surgical candidate if the cause is androgenetic and pattern is stable." },
  { num: "III", body: "Severe diffuse thinning with significant scalp visibility. Frontal hairline often still intact (which distinguishes Ludwig from non-Ludwig patterns of female loss). Surgery possible but graft demand is high; sometimes combined with non-surgical density solutions." },
];

export default function LudwigPage() {
  return (
    <>
      <PageHero
        backgroundImage="/hairloss-female/hero.jpg"
        backgroundPosition="center 30%"
        figureNum="Education"
        figureLabel="Female Pattern"
        eyebrow="The Ludwig Scale"
        headline="Three stages."
        italicTail="Female-specific."
        lead="The Ludwig Scale is the standard medical classification for female pattern hair loss: three stages describing diffuse thinning across the top of the scalp with a preserved frontal hairline. Knowing your stage doesn&rsquo;t tell you what to do; it tells the surgeon what to plan for."
        metaRight={<><>Defined by <strong>Dr. Erich Ludwig, 1977</strong></><br />Used worldwide as the female clinical standard</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>What It Is</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Female loss <em>doesn't follow Norwood.</em></h2>
          <div className="fs-editorial">
            <p>Male pattern hair loss progresses through the well-defined Norwood stages: temporal recession, then crown, then bridge. Female pattern hair loss is different: diffuse thinning across the top of the scalp, often most visible at the part line, with the frontal hairline typically preserved.</p>
            <p>The Ludwig Scale (Dr. Erich Ludwig, 1977) describes this pattern in three stages. It&rsquo;s the standard female-specific classification used by hair restoration surgeons worldwide, and it distinguishes <em>Ludwig</em>-pattern loss (genuine female pattern, requiring androgenetic treatment) from non-Ludwig patterns that point to other causes (telogen effluvium, alopecia areata, scarring alopecias, thyroid).</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "780px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>The Three Stages</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Mild. Moderate. <em>Severe.</em></h2>

          <div style={{ display: "grid", gap: "1.5rem", marginTop: "2.5rem" }}>
            {stages.map((s) => (
              <article key={s.num} style={{ padding: "1.75rem 2rem", background: "linear-gradient(180deg, rgba(28, 25, 22, 0.6) 0%, rgba(19, 17, 16, 0.6) 100%)", border: "1px solid rgba(212, 176, 105, 0.22)", borderRadius: "2px", display: "grid", gridTemplateColumns: "minmax(0, 100px) 1fr", gap: "2rem", alignItems: "start" }}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 400, color: "var(--th-gold)", lineHeight: 1, paddingTop: "0.5rem" }}>
                  {s.num}
                </div>
                <p style={{ fontSize: "1.0625rem", lineHeight: 1.7, color: "var(--th-text-on-dark)" }}>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>How It's Used</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Stage tells <em>treatment.</em></h2>
          <div className="fs-editorial">
            <p><strong>Ludwig I:</strong> Almost always non-surgical. Topical or oral <Link href="/non-surgical/minoxidil" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>minoxidil</Link>, sometimes with oral spironolactone (off-label) or low-dose oral minoxidil. Bloodwork to rule out reversible contributors (thyroid, iron, vitamin D).</p>
            <p><strong>Ludwig II:</strong> The bulk of female surgical patients. <Link href="/procedures/female-hair-transplant" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>Female restoration</Link> with FUE, paired with ongoing medical therapy to preserve surrounding native hair.</p>
            <p><strong>Ludwig III:</strong> Surgery still possible but requires careful donor management. Sometimes <Link href="/non-surgical/scalp-micropigmentation" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>SMP</Link> is added to enhance perceived density behind the transplanted area.</p>
            <p>Ludwig stage is one input. Bloodwork, hormone panel, family history, and donor density all factor in. The right approach for you is determined in consultation, not by a chart.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Find your stage</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>Send photos and Dr. Jones will tell you, in writing: what stage, what treatment fits, what&rsquo;s realistic. Bloodwork or trichology referrals when those come first.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/procedures/female-hair-transplant" className="btn btn--ghost">Female restoration <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
