import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Accessibility Statement | Toronto.Hair | WCAG 2.2 AA, AODA-Aligned" },
  description:
    "Toronto.Hair's accessibility commitment: WCAG 2.2 AA compliance, AODA-aligned, ongoing improvements. Dr. Robert Jones. (905) 236-1048.",
  alternates: { canonical: "/legal/accessibility" },
};

export default function AccessibilityPage() {
  return (
    <>
      <PageHero
        backgroundImage="/jones-technique/hero.jpg"
        backgroundPosition="center 35%"
        figureNum="Legal"
        figureLabel="✦"
        eyebrow="Accessibility Statement"
        headline="Built to be"
        italicTail="usable by everyone."
        lead="Toronto.Hair is committed to digital accessibility. The site targets WCAG 2.2 AA compliance and aligns with the Accessibility for Ontarians with Disabilities Act (AODA). If something isn&rsquo;t working for you, we want to hear about it."
        metaRight={<><>Last updated <strong>2026</strong></><br />Targets <strong>WCAG 2.2 AA</strong></>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>Standards</span><span className="line" /></div>
          <h2 className="fs-chapter-title">WCAG 2.2 AA. <em>AODA-aligned.</em></h2>
          <div className="fs-editorial">
            <p>The site is designed to meet Level AA of the W3C Web Content Accessibility Guidelines (WCAG) 2.2. We comply with the AODA in Ontario as a baseline and treat WCAG 2.2 AA as the working target.</p>
            <p>Specific commitments: <strong>1.</strong> Sufficient text contrast (4.5:1 minimum, 7:1 for body copy on dark backgrounds). <strong>2.</strong> Keyboard navigation across all interactive elements. <strong>3.</strong> Visible focus indicators. <strong>4.</strong> Semantic HTML and ARIA labels for screen readers. <strong>5.</strong> Respect for reduced-motion preferences. <strong>6.</strong> Alt text on meaningful images. <strong>7.</strong> Form fields with associated labels.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>Known Limitations</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Honest about <em>what's not done yet.</em></h2>
          <div className="fs-editorial">
            <p>We&rsquo;re actively improving the site, and there are accessibility issues we know about and are working on:</p>
            <p><strong>1.</strong> Some background image overlays may produce edge-case contrast issues on smaller devices. We&rsquo;re reviewing.</p>
            <p><strong>2.</strong> The Norwood self-assessment images are decorative; we&rsquo;re adding richer descriptive alt text in the next iteration.</p>
            <p><strong>3.</strong> Outbound RealSelf and PubMed links open in new tabs, confirmed in the markup but flagged here for clarity.</p>
            <p>If you encounter an accessibility barrier, the fastest way to report it is via phone or email (see contact below).</p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>Contact for Accessibility</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Tell us. <em>We'll fix it.</em></h2>
          <div className="fs-editorial">
            <p>If you&rsquo;re experiencing difficulty with any aspect of the site, please contact us. We can also provide content in alternative formats (large print, audio, plain text) on request.</p>
            <p><strong>Phone:</strong> <a href="tel:9052361048" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>(905) 236-1048</a><br />
            <strong>Address:</strong> 1495 Cornwall Rd, Suite 31, Oakville, ON L6J 0B2<br />
            <strong>Hours:</strong> Monday–Friday, 9am–5pm EST</p>
            <p>We aim to respond to accessibility-related inquiries within five business days.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Need help with the site?</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>
            Call us. We&rsquo;ll walk you through whatever you need (consultation, photo submission, scheduling) by phone or in person.
          </p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <a href="tel:9052361048" className="btn btn--primary">Call (905) 236-1048 <span className="arrow">→</span></a>
            <Link href="/legal/privacy" className="btn btn--ghost">Privacy Policy <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
