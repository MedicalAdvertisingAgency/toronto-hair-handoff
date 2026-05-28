import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Androgenetic Alopecia | Most Common Cause of Hair Loss | Dr. Robert Jones, Toronto" },
  description:
    "Androgenetic alopecia in men and women: diagnosis, what treatments fit each stage. Reviewed by Dr. Robert Jones, ABHRS Diplomate. (905) 236-1048.",
  alternates: { canonical: "/hair-loss/causes/androgenetic-alopecia" },
};

export default function AndrogeneticPage() {
  return (
    <>
      <PageHero
        backgroundImage="/hairloss-male/hero.jpg"
        backgroundPosition="center 25%"
        figureNum="Causes"
        figureLabel="Most Common"
        eyebrow="Androgenetic Alopecia"
        headline="The most"
        italicTail="common cause."
        lead="Affects roughly half of men by age 50 and a third of women by age 60. Genetic, hormonal, predictable in pattern. Treatable in stages, restorable with the right approach at the right time."
        metaRight={<><>Reviewed by <strong>Dr. Robert Jones</strong></><br />Affects ~50% of men by 50</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>What It Is</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Genetics meet <em>hormones.</em></h2>
          <div className="fs-editorial">
            <p>Androgenetic alopecia is the gradual miniaturisation of hair follicles in genetically susceptible areas of the scalp, driven by dihydrotestosterone (DHT), a derivative of testosterone that progressively shortens the follicle&rsquo;s growth cycle and thins each successive hair.</p>
            <p>The pattern in men is the classic Norwood progression: temporal recession, then crown thinning, then bridge between front and crown. The pattern in women is Ludwig: diffuse thinning across the top with a preserved frontal hairline.</p>
            <p>The condition is hereditary, typically inherited from either parent, sometimes both. Family history of male or female pattern hair loss is the strongest predictor of whether you&rsquo;ll experience it and roughly when. Onset can be as early as the late teens; most affected men see clear progression by their mid-thirties.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>Diagnosis</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Pattern, history, <em>sometimes bloodwork.</em></h2>
          <div className="fs-editorial">
            <p>Diagnosis in men is usually straightforward: the pattern is distinctive and the family history typically confirms it. Photo consultation is sufficient in the great majority of cases.</p>
            <p>Diagnosis in women requires more work. Female pattern hair loss can mimic, and be mimicked by, telogen effluvium, thyroid disorders, iron deficiency, postpartum changes, perimenopausal shifts, and several rarer conditions. Bloodwork, sometimes trichoscopy, sometimes a referral to dermatology is the right first step before any treatment plan.</p>
            <p>The Norwood scale (men) and Ludwig scale (women) are used to stage the condition objectively, informing what treatment fits at the stage you&rsquo;re at.</p>
          </div>
          <div style={{ marginTop: "2rem" }}>
            <Link href="/hair-loss/male-pattern-baldness/norwood-scale-explained" className="btn btn--ghost">The Norwood scale explained <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>What Works</span><span className="line" /></div>
          <h2 className="fs-chapter-title">By stage, <em>plainly.</em></h2>
          <div className="fs-editorial">
            <p><strong>Early stages (Norwood I–II, Ludwig I):</strong> <Link href="/non-surgical/finasteride" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>Finasteride</Link> + <Link href="/non-surgical/minoxidil" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>minoxidil</Link>. Reassess at 12 and 24 months. Surgery rarely justified at this stage.</p>
            <p><strong>Mid stages (Norwood III–V, Ludwig II):</strong> The bulk of surgical patients. <Link href="/procedures/fue-hair-transplant" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>FUE</Link> or <Link href="/procedures/fut-hair-transplant" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>FUT</Link>, paired with ongoing medical therapy to preserve the surrounding native hair.</p>
            <p><strong>Late stages (Norwood VI–VII, Ludwig III):</strong> Surgery still possible but graft demand is high; donor management becomes the central challenge. Sometimes scalp micropigmentation is added to create the appearance of density without additional grafts.</p>
            <p>The right approach is usually combined: medication to slow progression, surgery to restore what&rsquo;s already gone, maintenance therapy to preserve the result for life.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Find out where you are</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>The fastest way to know your stage and your treatment options is to send photos. Dr. Jones reviews and sends back a written assessment within 48 hours.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/hair-loss/am-i-a-candidate" className="btn btn--ghost">Am I a candidate? <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
