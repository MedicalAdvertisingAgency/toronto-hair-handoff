import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Surgeons Dr. Robert Jones Has Trained | 100+ Globally | Toronto Hair Transplant Authority" },
  description:
    "Dr. Robert Jones has personally trained 100+ physicians in hair restoration across five continents. ISHRS lecturer. Toronto.Hair. Call (905) 236-1048.",
  alternates: { canonical: "/why-toronto-hair/training" },
};

export default function TrainingPage() {
  return (
    <>
      <PageHero
        backgroundImage="/training/hero.jpg"
        backgroundPosition="center 35%"
        figureNum="The Methodology"
        figureLabel="Trained Globally"
        eyebrow="Surgeons We've Trained"
        headline="A hundred physicians."
        italicTail="Five continents."
        lead="Beyond the Toronto.Hair team, Dr. Jones has personally trained over 100 physicians in hair restoration across Africa, Asia, Australia, Europe, and North America. Many continue to practise the Jones Technique today, which means the methodology has been pressure-tested and replicated across decades and geographies."
        metaRight={<><>Trained by <strong>Dr. Robert Jones</strong></><br />Active across <strong>5 continents</strong></>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>Why It Matters</span><span className="line" /></div>
          <h2 className="fs-chapter-title">A teachable <em>methodology.</em></h2>
          <div className="fs-editorial">
            <p>For prospective patients, the training record is a verifiable signal. A methodology that&rsquo;s been transferred and replicated across 100+ physicians in different countries is one that&rsquo;s been pressure-tested. It isn&rsquo;t one surgeon&rsquo;s personal art project; it&rsquo;s a teachable, repeatable approach with documented training protocols and consistent outcomes.</p>
            <p>The training itself happened in three primary contexts: <strong>1.</strong> Hands-on observerships at the Oakville clinic, where surgeons traveled to learn the Jones Technique directly. <strong>2.</strong> ISHRS World Congress workshops, where Dr. Jones taught technique sessions across multiple congresses. <strong>3.</strong> One-on-one consulting engagements with practices establishing or refining their FUE programs.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>What Was Taught</span><span className="line" /></div>
          <h2 className="fs-chapter-title">The four pillars, <em>transferred whole.</em></h2>
          <div className="fs-editorial">
            <p>Training covered the same four pillars that define the methodology in the Oakville clinic today: <strong>hairline design</strong> as the first and most permanent step; <strong>large-session FUE</strong> when appropriate; <strong>surgeon-supervised extraction</strong> always; and <strong>donor-area preservation</strong> for life.</p>
            <p>The trained surgeons who continue to use the methodology produce results consistent with what patients experience here. The technique works because it&rsquo;s the same technique: calibrated by hand, refined for two decades, and now documented well enough to transfer.</p>
            <p>For the full methodology breakdown, see the <Link href="/why-toronto-hair/the-jones-technique" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>Jones Technique page</Link>.</p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>The Quiet Note</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Trained <em>elsewhere, treated here.</em></h2>
          <div className="fs-editorial">
            <p>The surgeons Dr. Jones has trained over the years are now active in their own clinics globally, and many of them are excellent. If you&rsquo;re reading this from outside Canada and a surgeon Dr. Jones trained is closer to you geographically than Oakville, they may well be the right answer for your case.</p>
            <p>That&rsquo;s the inverse of how most clinics market themselves, but it&rsquo;s honest. The point of training other surgeons in the methodology was to extend access to the technique, not to consolidate cases at one address. We&rsquo;re happy to refer when geography or circumstances point elsewhere.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>If you'd like to work with Dr. Jones directly</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>The simplest start is a photo consultation. Dr. Jones reviews personally and either books your case or refers honestly when somewhere else makes more sense.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/why-toronto-hair/the-jones-technique" className="btn btn--ghost">The Methodology <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
