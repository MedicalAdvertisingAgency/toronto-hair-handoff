import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Postpartum Hair Loss | After-Pregnancy Shedding | Dr. Robert Jones, Toronto" },
  description:
    "Postpartum hair loss: normal, hormonal, almost always reverses within a year. The honest framework. Dr. Robert Jones. Call (905) 236-1048.",
  alternates: { canonical: "/hair-loss/causes/postpartum-hair-loss" },
};

export default function PostpartumPage() {
  return (
    <>
      <PageHero
        backgroundImage="/hairloss-female/hero.jpg"
        backgroundPosition="center 30%"
        figureNum="Causes"
        figureLabel="Hormonal"
        eyebrow="Postpartum Hair Loss"
        headline="After the baby."
        italicTail="Almost always temporary."
        lead="Hair shedding three to six months after birth affects most postpartum mothers. It's a normal hormonal phenomenon, almost always temporary, and almost always resolves on its own within twelve months. Here's what's happening, and when it's worth seeing someone."
        metaRight={<><>Reviewed by <strong>Dr. Robert Jones</strong></><br />Affects ~50% of postpartum women</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>What's Happening</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Telogen effluvium, <em>plainly.</em></h2>
          <div className="fs-editorial">
            <p>During pregnancy, elevated estrogen keeps a higher percentage of hair follicles in the active growth phase. The result: thicker hair, less daily shedding, sometimes the best hair of your life. After delivery, estrogen drops sharply over a few weeks. That synchronised hormonal shift pushes a large percentage of follicles simultaneously into the telogen (resting) phase.</p>
            <p>Two to three months later (typically months three through six post-delivery), those telogen follicles release their hairs and shed all at once. This is what you see in the brush, in the shower, on your pillow. It can look alarming. <strong>It is normal.</strong></p>
            <p>The clinical name is <em>telogen effluvium</em>. It is a temporary, self-limiting shedding event triggered by the hormonal shift of childbirth. The shed hairs are not lost. They&rsquo;re just released by follicles that are about to start a new growth cycle. Regrowth begins almost immediately, and most postpartum hair returns to baseline by twelve months.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>What Helps</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Mostly <em>patience.</em></h2>
          <div className="fs-editorial">
            <p><strong>1. Adequate iron and vitamin D.</strong> Many postpartum women are mildly iron-deficient, which can prolong the shed. Bloodwork (ferritin, iron, vitamin D) is reasonable and treatment of any deficiency is straightforward.</p>
            <p><strong>2. Adequate protein and calories.</strong> Breastfeeding mothers especially need to maintain caloric intake. Under-eating extends and worsens the shed.</p>
            <p><strong>3. Gentle hair care.</strong> Avoid tight ponytails, harsh chemical treatments, and aggressive brushing during the active shed phase. Don&rsquo;t change shampoos repeatedly looking for a fix that doesn&rsquo;t exist.</p>
            <p><strong>4. Time.</strong> The shed peaks around month four, slows by month six, and is typically resolved by month nine to twelve. Regrowth shows as fine, short hairs (often visible at the front of the hairline) growing in to replace the shed hairs.</p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>When to See Someone</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Most cases <em>don't need a doctor.</em></h2>
          <div className="fs-editorial">
            <p>Postpartum telogen effluvium is benign and self-limiting. Most women don&rsquo;t need any medical intervention beyond confirming the diagnosis and waiting it out.</p>
            <p>You should see a doctor if: <strong>1.</strong> Shedding hasn&rsquo;t resolved at twelve months, which suggests something else is going on (thyroid, iron deficiency, or rarely, the unmasking of an underlying androgenetic pattern). <strong>2.</strong> The pattern of loss is changing: diffuse shed becoming concentrated thinning at the part line, or recession at the temples. <strong>3.</strong> Other symptoms have appeared (fatigue, weight changes, cycle irregularity) that point to thyroid or other systemic causes.</p>
            <p>If you&rsquo;re past the twelve-month mark and concerned that the postpartum shed has unmasked a pattern that won&rsquo;t resolve on its own, send photos. Dr. Jones will tell you, in writing, whether what you&rsquo;re seeing is residual telogen effluvium, the start of female pattern hair loss, or something else entirely.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>If it's been more than 12 months</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>Send photos for an honest read. Dr. Jones reviews personally and sends back what he sees, with referrals to bloodwork or trichology if those come first.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/hair-loss/female-pattern-hair-loss" className="btn btn--ghost">Female pattern hair loss <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
