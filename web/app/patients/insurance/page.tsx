import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Hair Transplant Insurance Coverage | When It Applies in Canada | Toronto.Hair" },
  description:
    "When hair restoration is covered by insurance in Canada: provincial plans, private plans, trauma and burn cases. Dr. Robert Jones. Call (905) 236-1048.",
  alternates: { canonical: "/patients/insurance" },
};

export default function InsurancePage() {
  return (
    <>
      <PageHero
        backgroundImage="/insurance/hero.jpg"
        backgroundPosition="center 25%"
        figureNum="Logistics"
        figureLabel="✦"
        eyebrow="Insurance"
        headline="When it's"
        italicTail="covered."
        lead="Hair restoration for cosmetic indications is generally not covered by Canadian provincial insurance or private plans. The exceptions, burn injury, surgical scarring, certain medical conditions, are real but specific. The honest framework."
        metaRight={<><>Reviewed by <strong>Dr. Robert Jones</strong></><br />Documentation provided <strong>when applicable</strong></>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>Cosmetic vs Reconstructive</span><span className="line" /></div>
          <h2 className="fs-chapter-title">The line <em>insurance draws.</em></h2>
          <div className="fs-editorial">
            <p>Canadian provincial insurance (OHIP in Ontario) and most private extended-health plans distinguish between <strong>cosmetic procedures</strong> (improving appearance) and <strong>reconstructive procedures</strong> (restoring function or appearance lost to medical conditions). Hair restoration for androgenetic alopecia, the most common type of pattern hair loss, is classified as cosmetic, and is therefore not covered.</p>
            <p>The exceptions are specific. Reconstructive cases that may qualify for coverage include:</p>
            <p><strong>Burn-scar restoration</strong>, where the loss is the result of documented thermal injury to the scalp.</p>
            <p><strong>Surgical-scar restoration</strong>, where loss is from documented prior surgery (cancer resection, neurosurgery, etc.).</p>
            <p><strong>Trauma-related loss</strong>, with documented injury history.</p>
            <p><strong>Alopecia areata</strong> in some cases, particularly if it&rsquo;s caused significant cosmetic disfigurement or psychological distress and conservative treatment has failed. Coverage varies by plan.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>What We Provide</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Documentation. <em>If your case qualifies.</em></h2>
          <div className="fs-editorial">
            <p>If your case potentially qualifies for insurance coverage, we provide the clinical documentation required for an insurance claim: diagnosis, treatment plan, medical justification, photo documentation, billing codes. Submitting the claim and managing the relationship with your insurer is your responsibility (or your benefits coordinator&rsquo;s); we provide the medical paperwork.</p>
            <p>Most reconstructive cases require pre-authorisation from the insurer before surgery. We can supply the pre-auth packet on request. Approval processes typically take 2–6 weeks.</p>
            <p>We don&rsquo;t bill insurance directly. Patients pay the clinic and submit claims to their insurer for reimbursement.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>If you think your case might qualify</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>Mention it in your photo submission and include any relevant medical documentation (injury reports, prior surgery records, dermatology notes for alopecia areata). Dr. Jones will review and tell you whether it&rsquo;s worth pursuing pre-authorisation.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/contact/book-consultation" className="btn btn--ghost">Book a Free Zoom <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
