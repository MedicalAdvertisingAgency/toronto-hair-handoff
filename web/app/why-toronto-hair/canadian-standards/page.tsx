import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Canadian Standards | CPSO + Health Canada Regulated Hair Transplant | Toronto.Hair" },
  description:
    "Hair transplant under Canadian medical standards: CPSO licensure, Health Canada regulation. Dr. Robert Jones, CPSO #31693. Call (905) 236-1048.",
  alternates: { canonical: "/why-toronto-hair/canadian-standards" },
};

export default function CanadianStandardsPage() {
  return (
    <>
      <PageHero
        backgroundImage="/canadian-standards/hero.jpg"
        backgroundPosition="center 35%"
        figureNum="Standards"
        figureLabel="✦"
        eyebrow="Canadian Standards"
        headline="CPSO licensed."
        italicTail="Health Canada regulated."
        lead="Every physician practising in Ontario is licensed by the College of Physicians and Surgeons of Ontario (CPSO) and operates under Health Canada regulation. The standards are among the strictest in the world, and they apply to every step of your care."
        metaRight={<><>CPSO #31693</><br />Health Canada compliant</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>What CPSO Means</span><span className="line" /></div>
          <h2 className="fs-chapter-title">A public register. <em>Not a private claim.</em></h2>
          <div className="fs-editorial">
            <p>The College of Physicians and Surgeons of Ontario (CPSO) is the regulatory body that licenses every physician in the province. CPSO licensure requires medical degree credentialing, residency training documentation, ongoing continuing medical education, and adherence to a public code of conduct. The standing of every Ontario physician is publicly searchable on the CPSO Public Register.</p>
            <p>Dr. Jones is registered with CPSO #31693 and his current standing is publicly verifiable. So is any disciplinary history (none) and any restrictions on practice (none). You don&rsquo;t have to take our word for it; the register is your check on us.</p>
          </div>
          <div style={{ marginTop: "2rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <a href="https://register.cpso.on.ca/physician-info/?cpsonum=31693" target="_blank" rel="noopener" className="btn btn--ghost">CPSO Public Register <span className="arrow">↗</span></a>
            <Link href="/why-toronto-hair/credentials" className="btn btn--ghost">Full credentials <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>Medication & Device Regulation</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Health Canada <em>compliant.</em></h2>
          <div className="fs-editorial">
            <p>The medications used in hair restoration in Canada (local anaesthetics, post-op antibiotics, finasteride, minoxidil) are all Health Canada approved and prescribed under standard Canadian medical regulations. Anything you take home is dispensed from a licensed Canadian pharmacy with appropriate documentation.</p>
            <p>The devices and instruments used in surgery are Health Canada approved Class II medical devices. The clinic operates under Ontario&rsquo;s out-of-hospital premises inspection program, which audits surgical facilities for sterilisation, equipment standards, and patient-safety protocols.</p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>vs. Turkey-Factory Model</span><span className="line" /></div>
          <h2 className="fs-chapter-title">The honest <em>comparison.</em></h2>
          <div className="fs-editorial">
            <p>Hair-restoration regulation is patchy globally. In some jurisdictions, technicians can perform surgical extractions without medical credentialing, sterilisation standards are inconsistent, and dispute-resolution mechanisms are essentially non-existent for foreign patients. The cost savings of going abroad are real; so are the risks.</p>
            <p>Canadian medical regulation isn&rsquo;t marketing; it&rsquo;s structural. Every step of your care here happens under a regulatory framework with public accountability. That&rsquo;s what &ldquo;Canadian standards&rdquo; actually means.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Verify, then send photos</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>Cross-check the credentials on CPSO. Read the published research on PubMed. Then send photos when you&rsquo;re ready.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/why-toronto-hair/credentials" className="btn btn--ghost">All credentials <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
