import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Menopause Hair Loss | Hormonal Thinning Treatment | Dr. Robert Jones, Toronto" },
  description:
    "Menopause hair loss: hormonal changes drive thinning, sometimes reversible. What's hormonal vs androgenetic, what helps. Dr. Robert Jones. (905) 236-1048.",
  alternates: { canonical: "/hair-loss/causes/menopause-hair-loss" },
};

export default function MenopausePage() {
  return (
    <>
      <PageHero
        backgroundImage="/hairloss-female/hero.jpg"
        backgroundPosition="center 30%"
        figureNum="Causes"
        figureLabel="Hormonal"
        eyebrow="Menopause Hair Loss"
        headline="Hormonal change."
        italicTail="Real, treatable."
        lead="Hair thinning during perimenopause and menopause affects roughly 40% of women to some degree. Some of it is reversible hormonal effect; some is the unmasking of underlying female pattern hair loss. Telling them apart matters."
        metaRight={<><>Reviewed by <strong>Dr. Robert Jones</strong></><br />Affects ~40% of menopausal women</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>What's Happening</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Estrogen drops, <em>androgens persist.</em></h2>
          <div className="fs-editorial">
            <p>During reproductive years, elevated estrogen counterbalances the modest androgen levels women produce. Estrogen extends the active growth phase of hair follicles, which is part of why women generally maintain better hair density than men through their thirties and forties.</p>
            <p>At menopause, estrogen falls sharply while androgen levels remain steady or fall more slowly. The androgen-to-estrogen ratio shifts, and follicles that are genetically susceptible to androgen-driven miniaturisation are no longer protected. The result: gradual diffuse thinning, often most visible at the part line and the front of the scalp.</p>
            <p>Some women experience this as a transient telogen effluvium-style shed during perimenopause that resolves over twelve to eighteen months. Others see persistent thinning that reflects underlying female pattern hair loss being unmasked by the hormonal shift.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>Telling Them Apart</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Hormonal vs <em>genetic.</em></h2>
          <div className="fs-editorial">
            <p>Both look similar at first: diffuse thinning across the top of the scalp. The distinction matters because the treatment paths are different:</p>
            <p><strong>Hormonal (telogen effluvium-style):</strong> Onset coincides with perimenopausal symptoms (irregular periods, hot flashes, mood changes). Often improves with hormone replacement therapy if appropriate, or resolves on its own as the body adapts. Bloodwork rules out thyroid, iron, and vitamin D contributors.</p>
            <p><strong>Genetic (female pattern hair loss):</strong> Family history of female pattern in mother, sisters, aunts. Pattern is more concentrated at the part line, sometimes with widening of the central part over time. Doesn&rsquo;t resolve on its own. Needs ongoing treatment.</p>
            <p>A trichoscopy exam or photo consultation can usually distinguish the two, particularly if you have photos from before menopause to compare.</p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>What Helps</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Treatment paths, <em>by cause.</em></h2>
          <div className="fs-editorial">
            <p><strong>For hormonal shedding:</strong> Discuss hormone replacement therapy (HRT) with your physician. It isn&rsquo;t a hair-loss treatment per se, but it sometimes resolves perimenopausal hair shedding as a side effect. Bloodwork to rule out reversible contributors (thyroid, iron, vitamin D). Time and patience for the body to adapt.</p>
            <p><strong>For genetic FPHL unmasked by menopause:</strong> Topical or oral <Link href="/non-surgical/minoxidil" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>minoxidil</Link> is the first-line medical treatment. Oral spironolactone is sometimes prescribed off-label for its anti-androgen effect. Low-dose oral minoxidil (1.25mg) is increasingly used. <Link href="/non-surgical/prp" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>PRP</Link> can support existing follicles.</p>
            <p><strong>Surgery (for stable, well-defined cases):</strong> <Link href="/procedures/female-hair-transplant" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>Female hair transplant</Link> is appropriate when the loss has stabilised, donor density is adequate, and the cause is genuinely androgenetic. The diagnosis comes first; the surgical plan follows.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Start with photos and history</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>Photo submission with a brief history (when did the change start, family history of pattern loss, current symptoms). Dr. Jones reviews personally and recommends the right diagnostic path: bloodwork, trichology, or directly to a treatment plan if the diagnosis is clear.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/hair-loss/female-pattern-hair-loss" className="btn btn--ghost">Female pattern hair loss <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
