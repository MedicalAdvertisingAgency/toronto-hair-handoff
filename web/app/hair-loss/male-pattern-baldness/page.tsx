import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Male Pattern Baldness | DHT-Driven Hair Loss Explained | Dr. Robert Jones, Toronto" },
  description:
    "Male pattern baldness: what it is, why DHT drives it, what slows or reverses it. Reviewed by Dr. Robert Jones, ABHRS Diplomate. Call (905) 236-1048.",
  alternates: { canonical: "/hair-loss/male-pattern-baldness" },
};

export default function MalePatternPage() {
  return (
    <>
      <PageHero
        backgroundImage="/hairloss-male-hub/hero.jpg"
        backgroundPosition="center 25%"
        figureNum="Education"
        figureLabel="Hair Loss"
        eyebrow="Male Pattern Baldness"
        headline="The most common"
        italicTail="cause of hair loss in men."
        lead="Affects roughly 50% of men by age 50. Driven by a genetically inherited sensitivity to dihydrotestosterone (DHT). Predictable in pattern, treatable in stages, restorable with the right approach at the right time."
        metaRight={<><>Reviewed by <strong>Dr. Robert Jones</strong></><br />25 years studying the pattern</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>What It Is</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Androgenetic alopecia, <em>plainly.</em></h2>
          <div className="fs-editorial">
            <p>Male pattern baldness (clinically called <em>androgenetic alopecia</em>) is the gradual miniaturisation of hair follicles in genetically susceptible areas of the scalp, driven by the hormone dihydrotestosterone (DHT). Affected follicles produce progressively finer, shorter hair until they stop producing visible hair altogether.</p>
            <p>The pattern is consistent: recession at the temples, then thinning at the crown, with the bridge of hair between front and crown thinning last. The back and sides of the head are typically spared because those follicles are genetically resistant to DHT, which is why they make excellent donor hair for transplantation.</p>
            <p>Onset can begin as early as the late teens; most men who'll experience pattern loss will see it begin by their mid-thirties. Progression rate varies enormously: some men lose slowly over decades, some lose rapidly over a few years.</p>
          </div>
          <div style={{ marginTop: "2rem" }}>
            <Link href="/hair-loss/male-pattern-baldness/norwood-scale-explained" className="btn btn--ghost">The seven Norwood stages, explained <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>Treatment Options</span><span className="line" /></div>
          <h2 className="fs-chapter-title">What actually <em>works.</em></h2>
          <div className="fs-editorial">
            <p><strong>Medical (early stages):</strong> <Link href="/non-surgical/finasteride" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>Finasteride</Link> blocks DHT and is the most-studied medication; <Link href="/non-surgical/minoxidil" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>minoxidil</Link> stimulates follicle activity. Both work modestly and require ongoing use. Best started early, before significant loss.</p>
            <p><strong>Regenerative (early to mid):</strong> <Link href="/non-surgical/prp" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>PRP</Link> can support existing follicles and slow miniaturisation. Adjunct, not replacement.</p>
            <p><strong>Surgical (mid to late):</strong> <Link href="/procedures/fue-hair-transplant" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>FUE</Link> or <Link href="/procedures/fut-hair-transplant" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>FUT</Link> moves DHT-resistant donor follicles to the recipient area. Permanent. Done well, the result lasts decades. The right surgical answer depends on stage, donor density, and goals.</p>
            <p><strong>Cosmetic (any stage):</strong> Scalp micropigmentation creates the appearance of density without surgery. Can be standalone (for fully shaved-head looks) or adjunct to surgery (for added density appearance).</p>
            <p>The best approach is usually combined: medication to slow ongoing loss, surgery to restore what's already gone, maintenance therapy to preserve the result for life.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Find out where you are</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>The fastest way to know your stage and your options is to send photos. Dr. Jones reviews and sends back a written assessment within 48 hours.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/hair-loss/am-i-a-candidate" className="btn btn--ghost">Am I a candidate? <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
