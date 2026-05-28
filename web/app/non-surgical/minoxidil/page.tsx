import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Minoxidil for Hair Loss Toronto | Topical or Oral | Dr. Robert Jones" },
  description:
    "Minoxidil for hair loss in Toronto: topical vs oral, what it does, evidence base, who it fits. Reviewed by Dr. Robert Jones. Call (905) 236-1048.",
  alternates: { canonical: "/non-surgical/minoxidil" },
};

export default function MinoxidilPage() {
  return (
    <>
      <PageHero
        backgroundImage="/non-surgical-minoxidil/hero.jpg"
        backgroundPosition="center 30%"
        figureNum="Non-Surgical"
        figureLabel="Topical / Oral"
        eyebrow="Minoxidil"
        headline="Stimulating"
        italicTail="the follicle."
        lead="Minoxidil increases blood flow to the follicle and prolongs the active growth phase. It works best for early-stage loss in patients with active follicles. Topical for most. Oral for select cases."
        metaRight={<><>Reviewed by <strong>Dr. Robert Jones</strong></><br />Decades of clinical use</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>What It Does</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Vasodilation, <em>longer growth phase.</em></h2>
          <div className="fs-editorial">
            <p>Minoxidil was originally developed as a blood-pressure medication; the hair-growth effect was discovered as a side effect. It works by dilating blood vessels around the hair follicle and prolonging the anagen (growth) phase of the hair cycle. Follicles that were producing short, fine hairs return to producing longer, thicker hairs.</p>
            <p>Topical minoxidil (5% solution or foam, applied twice daily to the scalp) is the standard formulation. Oral minoxidil at low doses (1.25–5mg daily) is increasingly prescribed off-label for patients who don't respond to topical or have difficulty with twice-daily application.</p>
            <p>Effects begin around month three and peak at six to twelve months of consistent use. Effects reverse within a few months of stopping the medication. Minoxidil is a maintenance therapy, not a cure.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>Side Effects</span><span className="line" /></div>
          <h2 className="fs-chapter-title">What to <em>actually expect.</em></h2>
          <div className="fs-editorial">
            <p><strong>Topical:</strong> Scalp irritation in 5–10% of users, usually from the propylene glycol vehicle. Foam formulations reduce this. Initial shedding (a temporary increase in hair loss) is common in the first few weeks as resting follicles enter active growth. Counter-intuitive but normal.</p>
            <p><strong>Oral:</strong> Body hair growth (face, arms, back) is the most common side effect, present in some degree in most users at any meaningful dose. Dose-dependent. Lower doses (1.25mg) reduce this significantly. Lightheadedness or fluid retention are uncommon at hair-restoration doses but should be monitored.</p>
            <p>Both forms are well-tolerated by most patients. Both require ongoing use to maintain effect.</p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>Where It Fits</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Stack, not <em>replacement.</em></h2>
          <div className="fs-editorial">
            <p>Minoxidil works on a different mechanism than <Link href="/non-surgical/finasteride" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>finasteride</Link>: minoxidil stimulates follicles, finasteride blocks the hormone that miniaturises them. They're complementary, and using both together typically produces better results than either alone for early-to-mid stage loss.</p>
            <p>Minoxidil alone is reasonable for patients who can't or won't take finasteride. Finasteride alone is reasonable for patients who can't tolerate twice-daily topical application or oral minoxidil's hair-growth side effects.</p>
            <p>For surgical patients, minoxidil supports the surrounding native hair (same as finasteride) and is sometimes used to support the transplanted area during the early growth phase. Discuss with Dr. Jones whether either or both is appropriate for your case.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Discuss the right stack</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>The right combination of minoxidil, finasteride, surgery, and PRP depends on your stage and goals. Send photos and you'll get a written assessment with the recommended approach.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/contact/book-consultation" className="btn btn--ghost">Book a Free Zoom <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
