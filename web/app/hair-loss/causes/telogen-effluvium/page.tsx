import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Telogen Effluvium | Stress-Driven Hair Shedding | Dr. Robert Jones, Toronto" },
  description:
    "Telogen effluvium: stress-driven, illness-driven, hormone-driven shedding. Almost always reverses. Reviewed by Dr. Robert Jones. (905) 236-1048.",
  alternates: { canonical: "/hair-loss/causes/telogen-effluvium" },
};

export default function TelogenEffluviumPage() {
  return (
    <>
      <PageHero
        backgroundImage="/hairloss-telogen/hero.jpg"
        backgroundPosition="center 25%"
        figureNum="Causes"
        figureLabel="Stress / Illness"
        eyebrow="Telogen Effluvium"
        headline="The shed."
        italicTail="It comes back."
        lead="A shedding event triggered by physical stress: illness, surgery, sudden weight loss, severe emotional stress, certain medications, or hormonal shifts. Almost always temporary. Almost always resolves on its own within twelve months."
        metaRight={<><>Reviewed by <strong>Dr. Robert Jones</strong></><br />Most common reversible cause of hair loss</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>What's Happening</span><span className="line" /></div>
          <h2 className="fs-chapter-title">A synchronised <em>shedding event.</em></h2>
          <div className="fs-editorial">
            <p>Hair grows in cycles. Each follicle goes through three phases: <strong>anagen</strong> (active growth, usually two to seven years), <strong>catagen</strong> (a brief transition phase), and <strong>telogen</strong> (resting, ~three months) before shedding the old hair and beginning a new growth cycle. At any given time, roughly 85–90% of your hair follicles are in anagen and 10–15% in telogen.</p>
            <p>Telogen effluvium happens when a triggering event (physical or emotional stress, illness, major surgery, sudden weight loss, certain medications, hormonal shifts such as postpartum, perimenopause, or thyroid changes) pushes a higher-than-normal percentage of follicles simultaneously into telogen. Two to three months after the trigger, those follicles release their hairs all at once. That&rsquo;s the shed.</p>
            <p>The clinical picture: diffuse thinning across the entire scalp, increased shedding in the brush and shower, often visible at the part line. <strong>The hair is not lost</strong>. It&rsquo;s released by follicles that are about to start new growth cycles.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>Common Triggers</span><span className="line" /></div>
          <h2 className="fs-chapter-title">What sets it off, <em>plainly.</em></h2>
          <div className="fs-editorial">
            <p><strong>Major stress event.</strong> Bereavement, divorce, severe work stress over months. The shed often appears two to three months after the peak of the stress.</p>
            <p><strong>Illness or surgery.</strong> Significant fever, hospitalisation, major surgery, COVID-19. The body diverts resources away from non-essential systems including hair growth; the shed appears two to three months later.</p>
            <p><strong>Postpartum.</strong> Sharp estrogen drop after delivery. See the <Link href="/hair-loss/causes/postpartum-hair-loss" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>postpartum hair loss page</Link> for detail.</p>
            <p><strong>Thyroid disorders.</strong> Both hyperthyroidism and hypothyroidism can trigger telogen effluvium. Bloodwork (TSH, T3, T4) is part of any workup for unexplained shedding.</p>
            <p><strong>Iron deficiency.</strong> Low ferritin is a common contributor, particularly in menstruating women. Replenishing iron usually resolves the shed.</p>
            <p><strong>Crash dieting or rapid weight loss.</strong> Caloric restriction below maintenance for several weeks can trigger the shed.</p>
            <p><strong>Medications.</strong> Beta-blockers, retinoids, anticoagulants, some antidepressants, and chemotherapy are common pharmaceutical triggers.</p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>When to See Someone</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Most cases <em>need patience, not surgery.</em></h2>
          <div className="fs-editorial">
            <p>Telogen effluvium is not a surgical condition. Hair transplant on someone in active telogen effluvium would be a mistake. The underlying issue isn&rsquo;t a missing follicle; it&rsquo;s a temporary disruption to the hair cycle. Wait it out, treat the underlying cause, and the hair returns.</p>
            <p>You should see a doctor (or send us photos) if: <strong>1.</strong> The shed hasn&rsquo;t resolved at twelve months, which suggests something else is going on. <strong>2.</strong> The pattern of loss is changing from diffuse to concentrated. <strong>3.</strong> Other symptoms have appeared (fatigue, weight changes, cycle irregularity) that point to thyroid or other systemic causes.</p>
            <p>If you&rsquo;re past the twelve-month mark and worried that what looked like telogen effluvium has revealed an underlying androgenetic pattern, send photos. Dr. Jones will tell you what he sees, in writing.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>If shedding hasn't resolved at 12 months</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>Send photos for an honest read. Dr. Jones reviews personally and refers to bloodwork or trichology if those come first.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/contact/book-consultation" className="btn btn--ghost">Book a Free Zoom <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
