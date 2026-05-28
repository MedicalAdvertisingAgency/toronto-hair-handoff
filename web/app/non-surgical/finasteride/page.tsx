import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Finasteride for Hair Loss Toronto | Most-Studied Therapy | Dr. Robert Jones" },
  description:
    "Finasteride for pattern hair loss: how it works, evidence, honest side effect framework. Reviewed by Dr. Robert Jones, ABHRS Diplomate. Call (905) 236-1048.",
  alternates: { canonical: "/non-surgical/finasteride" },
};

export default function FinasteridePage() {
  return (
    <>
      <PageHero
        backgroundImage="/non-surgical-finasteride/hero.jpg"
        backgroundPosition="center 30%"
        figureNum="Non-Surgical"
        figureLabel="Pharmaceutical"
        eyebrow="Finasteride"
        headline="The most studied"
        italicTail="medical therapy."
        lead="Finasteride blocks the hormone that drives male pattern hair loss. It's the most-researched, most-effective oral medication in the field, and the maintenance therapy that turns surgical results into lifetime results."
        metaRight={<><>Reviewed by <strong>Dr. Robert Jones</strong></><br />Decades of clinical use</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>What It Does</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Blocks the hormone, <em>preserves the hair.</em></h2>
          <div className="fs-editorial">
            <p>Male pattern baldness is caused by dihydrotestosterone (DHT), a derivative of testosterone that miniaturises hair follicles in genetically susceptible men. Finasteride is a 5-alpha-reductase inhibitor: it blocks the enzyme that converts testosterone to DHT, dropping scalp DHT levels by roughly 70%.</p>
            <p>The result, in clinical trials: roughly two-thirds of men on 1mg/day daily finasteride see hair growth or maintenance over five years. Roughly 90% see no further loss. The remaining 10% continue to lose despite treatment.</p>
            <p>Finasteride does not regrow hair from completely bald scalp. It preserves what's there and modestly thickens follicles that haven't yet died. The earlier you start, the more you preserve.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>Side Effects, Honestly</span><span className="line" /></div>
          <h2 className="fs-chapter-title">What the trials <em>actually show.</em></h2>
          <div className="fs-editorial">
            <p>Finasteride's side-effect profile is real but small. In clinical trials, sexual side effects (decreased libido, erectile dysfunction, decreased ejaculate volume) occurred in roughly 1–2% of users, slightly above the placebo rate. Most who experience side effects find they resolve within weeks of stopping the medication.</p>
            <p>A smaller subset of patients report persistent post-finasteride symptoms (PFS) that don't resolve on discontinuation. The medical community is divided on causation; the symptoms are real but the prevalence and underlying mechanism remain debated. We discuss this honestly with every patient considering finasteride.</p>
            <p>Topical finasteride (applied to the scalp) is an alternative for patients concerned about systemic exposure. It delivers the same scalp-DHT reduction with much lower blood levels of the drug. Most current research suggests topical formulations have a substantially lower side-effect rate.</p>
            <p>Finasteride is contraindicated in women of reproductive age (it can cause birth defects). For post-menopausal women with androgenetic alopecia, finasteride is sometimes prescribed off-label.</p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>Finasteride + Surgery</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Why we recommend <em>both, together.</em></h2>
          <div className="fs-editorial">
            <p>Hair transplants move follicles that are <em>already DHT-resistant</em> from the back of the head to the front and crown. Those follicles will grow for life. But the surrounding native hair (the hair that wasn't transplanted) is still susceptible to DHT and will continue to thin if untreated.</p>
            <p>The result, without finasteride: the transplanted hair stays, the surrounding hair recedes around it, and within a few years you have an obvious result floating in a thinning frame. The result, with finasteride: the surrounding hair is preserved, the transplanted hair grows in naturally, and the result holds for decades.</p>
            <p>We don't require finasteride to operate, but we do discuss it honestly because it's the difference between maintaining the result for a decade versus a lifetime.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Discuss finasteride</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>Whether finasteride is right for you depends on your stage, your tolerance for the side-effect risk profile, and whether you're planning surgery. Discuss it with Dr. Jones in your consultation.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/contact/book-consultation" className="btn btn--ghost">Book a Free Zoom <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
