import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Terms of Use | Toronto.Hair | Dr. Robert Jones" },
  description:
    "Terms governing your use of toronto.hair and the consultation services. Dr. Robert Jones, Toronto Hair Transplant. (905) 236-1048.",
  alternates: { canonical: "/legal/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        backgroundImage="/jones-technique/hero.jpg"
        backgroundPosition="center 35%"
        figureNum="Legal"
        figureLabel="✦"
        eyebrow="Terms of Use"
        headline="The basic"
        italicTail="rules."
        lead="By using toronto.hair, you agree to the terms below. Plain-language version: use the site as intended, don&rsquo;t treat the educational content as personal medical advice, and remember that surgery decisions belong with a real consultation."
        metaRight={<><>Last updated <strong>2026</strong></><br />Governed by <strong>Ontario, Canada law</strong></>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>Educational Content, Not Medical Advice</span><span className="line" /></div>
          <h2 className="fs-chapter-title">The site informs. <em>It doesn&rsquo;t prescribe.</em></h2>
          <div className="fs-editorial">
            <p>Articles, tools, and reference material on this website are educational. They&rsquo;re reviewed by Dr. Jones and aim to be accurate, but they don&rsquo;t replace a personal consultation. Hair-restoration decisions require an individual review of your case (photos, history, donor density, goals) that a website cannot provide.</p>
            <p>If you&rsquo;re considering treatment based on something you read here, the next step is a photo consultation or a Zoom: both free, both directly with Dr. Jones.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>Consultation Submissions</span><span className="line" /></div>
          <h2 className="fs-chapter-title">What you submit. <em>How we use it.</em></h2>
          <div className="fs-editorial">
            <p>Photos, medical history, and other information submitted through consultation forms are used solely for clinical review and follow-up. They are not used in advertising, displayed publicly, or shared with third parties without explicit written consent. Full details in the <Link href="/legal/privacy" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>privacy policy</Link>.</p>
            <p>Submitting a consultation does not create a doctor-patient relationship by itself. The relationship begins when we accept your case for active care, typically after the Zoom consultation and confirmation of a surgical plan.</p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>External Links</span><span className="line" /></div>
          <h2 className="fs-chapter-title">RealSelf. PubMed. <em>External resources.</em></h2>
          <div className="fs-editorial">
            <p>This site links to public RealSelf reviews, PubMed papers, public physician registers, and other external resources. We don&rsquo;t own, host, or control external content. Linking out doesn&rsquo;t constitute endorsement or sponsorship of the destination platform.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER IV</span><span>Liability & Jurisdiction</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Standard medical <em>disclaimer.</em></h2>
          <div className="fs-editorial">
            <p>The site is provided &ldquo;as is.&rdquo; While we work to keep the educational content accurate and current, we don&rsquo;t guarantee that every detail will reflect the latest research at every moment. If a medical decision matters to you, verify with a clinician (ours or another&rsquo;s).</p>
            <p>These terms are governed by the laws of Ontario, Canada. Disputes arising from use of this site are subject to Ontario jurisdiction.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Questions about these terms?</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>
            Email the clinic or call (905) 236-1048. We respond within five business days.
          </p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/legal/privacy" className="btn btn--ghost">Privacy Policy <span className="arrow">→</span></Link>
            <Link href="/legal/accessibility" className="btn btn--ghost">Accessibility <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
