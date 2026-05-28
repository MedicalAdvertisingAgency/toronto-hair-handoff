import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy | Toronto.Hair | PIPEDA-Compliant Patient Data Handling" },
  description:
    "How Toronto.Hair handles patient data, photos, and personal information under PIPEDA. Dr. Robert Jones, ABHRS Diplomate. Call (905) 236-1048.",
  alternates: { canonical: "/legal/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        backgroundImage="/jones-technique/hero.jpg"
        backgroundPosition="center 35%"
        figureNum="Legal"
        figureLabel="✦"
        eyebrow="Privacy Policy"
        headline="How we"
        italicTail="handle your data."
        lead="Toronto.Hair handles patient information under Canadian privacy law (PIPEDA) and Ontario&rsquo;s Personal Health Information Protection Act (PHIPA). Below: plain-language summary of what we collect, why, and what we do with it."
        metaRight={<><>Last updated <strong>2026</strong></><br />Compliant with <strong>PIPEDA + PHIPA</strong></>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>What We Collect</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Photos. <em>Medical history. Contact info.</em></h2>
          <div className="fs-editorial">
            <p><strong>Photo consultation submissions:</strong> the photos you upload, the medical history you provide, your contact information, and any notes you include. All used for clinical review by Dr. Jones.</p>
            <p><strong>Surgical patient records:</strong> if you proceed with surgery, the standard medical record: pre-op assessment, surgical notes, post-op photos, follow-up records. Subject to Ontario medical-records retention requirements.</p>
            <p><strong>Website analytics:</strong> aggregated, anonymous data about page views and navigation patterns. We don&rsquo;t track individual users across sessions or sell any data.</p>
            <p><strong>Newsletter sign-ups:</strong> your email address only, used for the monthly newsletter you signed up for. Unsubscribe one click, full deletion on request.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>How It's Stored</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Encrypted. <em>Never sold.</em></h2>
          <div className="fs-editorial">
            <p>Photo and consultation data is encrypted in transit (TLS 1.3) and at rest. Stored on Canadian servers under PIPEDA jurisdiction. Access is restricted to clinical staff who need it for your care.</p>
            <p>We do not share, sell, license, or otherwise disclose your information to third parties. We do not use your photos in advertising or marketing without explicit written consent, and even with consent, we&rsquo;d ask separately for each use.</p>
            <p>The exceptions: <strong>1.</strong> If you authorise disclosure to another physician (e.g., for ongoing care). <strong>2.</strong> If legally required by court order or regulatory body. <strong>3.</strong> Aggregated, fully de-identified data may be used in research or quality-improvement work, but only in forms that cannot be traced back to you.</p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>Your Rights</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Access. <em>Correction. Deletion.</em></h2>
          <div className="fs-editorial">
            <p><strong>Access:</strong> you can request a copy of any information we hold about you, free of charge, within 30 days.</p>
            <p><strong>Correction:</strong> if any information is inaccurate, you can request correction. We&rsquo;ll update or annotate the record as appropriate.</p>
            <p><strong>Deletion:</strong> you can request deletion of consultation data if you don&rsquo;t proceed to surgery. Surgical records are subject to Ontario medical-records retention requirements (typically 10 years from last contact, longer for minors), but you can request restriction of access during that period.</p>
            <p><strong>Withdrawal of consent:</strong> you can withdraw consent for any non-essential use of your information at any time. Email the clinic or call (905) 236-1048.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Privacy questions?</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>
            Email the clinic directly or call (905) 236-1048. We respond to privacy-related inquiries within five business days.
          </p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <a href="tel:9052361048" className="btn btn--primary">Call (905) 236-1048 <span className="arrow">→</span></a>
            <Link href="/legal/terms" className="btn btn--ghost">Terms <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
