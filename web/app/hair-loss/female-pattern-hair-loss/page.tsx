import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Female Pattern Hair Loss | Diagnosis & Treatment Toronto | Dr. Robert Jones, ISHRS Fellow" },
  description:
    "Female pattern hair loss in Toronto: diagnosis first (bloodwork, hormones, trichology), then plan. Dr. Robert Jones, ISHRS Fellow. (905) 236-1048.",
  alternates: { canonical: "/hair-loss/female-pattern-hair-loss" },
};

export default function FemalePatternPage() {
  return (
    <>
      <PageHero
        backgroundImage="/hairloss-female/hero.jpg"
        backgroundPosition="center 30%"
        figureNum="Education"
        figureLabel="Hair Loss"
        eyebrow="Female Pattern Hair Loss"
        headline="More complex"
        italicTail="than male."
        lead="Female pattern hair loss has different anatomy, different causes, and different treatment paths than male pattern. The first job is the diagnosis. Most clinics skip that step."
        metaRight={<><>Reviewed by <strong>Dr. Robert Jones</strong></><br />Trichology referrals when indicated</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>What It Is</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Diffuse thinning, <em>preserved hairline.</em></h2>
          <div className="fs-editorial">
            <p>Female pattern hair loss (FPHL) typically presents as diffuse thinning across the top of the scalp with a preserved frontal hairline. This is different from male pattern, which begins with hairline recession. The Ludwig scale classifies female loss into three stages: I (mild widening of the part), II (moderate diffuse thinning), and III (advanced thinning with visible scalp through the part).</p>
            <p>Causes are more varied than male pattern. Androgenetic alopecia is one cause; thyroid disorders, iron deficiency, postpartum hormonal changes, perimenopause and menopause, telogen effluvium (stress-driven shedding), and certain medications are all real contributors. The treatment depends on the cause.</p>
            <p>If your hairline is also receding (atypical for FPHL), other causes (frontal fibrosing alopecia, traction alopecia, scarring alopecias) should be ruled out by a dermatologist or trichologist before considering surgery.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>The Workup</span><span className="line" /></div>
          <h2 className="fs-chapter-title">What we look at <em>before recommending anything.</em></h2>
          <div className="fs-editorial">
            <p><strong>1. Pattern identification.</strong> Diffuse thinning with preserved hairline (Ludwig pattern) vs other patterns that point elsewhere.</p>
            <p><strong>2. Bloodwork.</strong> Thyroid (TSH, T3, T4), iron (ferritin, iron, TIBC), vitamin D, B12, sometimes androgen panel. Rule out reversible causes before treating with anything else.</p>
            <p><strong>3. Trichology referral, where indicated.</strong> Trichoscopy can distinguish FPHL from telogen effluvium, alopecia areata, and scarring alopecias when the diagnosis isn't obvious from photos.</p>
            <p><strong>4. Treatment plan, calibrated to cause.</strong> Surgery for genuine FPHL with adequate donor; medical therapy (minoxidil, sometimes spironolactone or low-dose oral minoxidil) for early or progressing cases; cause-directed treatment for non-androgenetic loss.</p>
          </div>
          <div style={{ marginTop: "2rem" }}>
            <Link href="/procedures/female-hair-transplant" className="btn btn--ghost">If surgery is the right answer <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Start with photos</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>The honest first step is photo submission. Dr. Jones reviews personally, identifies the pattern, and recommends the right diagnostic next step: bloodwork, trichology, or directly to a surgical plan if it fits.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/contact/book-consultation" className="btn btn--ghost">Book a Free Zoom <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
