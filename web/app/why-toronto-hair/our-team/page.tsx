import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Our Team | Toronto Hair Transplant Surgical Team | Dr. Robert Jones, Founding Director" },
  description:
    "Meet the Toronto.Hair team: Dr. Robert Jones leads every case personally, supported by a trained clinical team hand-picked for his standard. (905) 236-1048.",
  alternates: { canonical: "/why-toronto-hair/our-team" },
};

const teamRoles = [
  { role: "Founding Medical Director", who: "Dr. Robert Jones, MD, CCFP, ABHRS, FISHRS", body: "Personally reviews every consultation, designs every hairline, and supervises every case in the room. 25+ years, 6,000+ procedures." },
  { role: "Senior Surgical Assistants", who: "Trained on the Jones Technique", body: "The surgical assistants who perform extraction and place grafts under Dr. Jones&rsquo;s direct supervision are trained on his methodology: angle, depth, density, and direction calibrated to the same standard he&rsquo;s held for two decades. The assistants don&rsquo;t replace the surgeon; they execute his plan precisely under his eye." },
  { role: "Patient Coordinators", who: "Toronto-based, in-house", body: "The coordinators who answer your phone calls, manage scheduling, handle photo submissions, and book travel are full-time staff at the Oakville clinic, not call-centre contractors. They know the cases. They know the schedule. They reach Dr. Jones directly when you need an answer." },
  { role: "Post-Op Care Team", who: "12-month support", body: "Photo follow-ups, recovery questions, and side-effect concerns are handled by the same team through the full 12-month recovery. The same coordinator who booked your surgery is the one who reviews your three-month photos." },
];

export default function OurTeamPage() {
  return (
    <>
      <PageHero
        backgroundImage="/jones-technique/hero.jpg"
        backgroundPosition="center 35%"
        figureNum="The Practice"
        figureLabel="✦"
        eyebrow="Our Team"
        headline="Surgeon-led."
        italicTail="End to end."
        lead="Toronto.Hair is small by design. Dr. Jones personally leads every case; the clinical team executes under his direct supervision, built to support that standard. Below: who you actually work with at each stage."
        metaRight={<><>Performing in <strong>Oakville, Ontario</strong></><br />Surgeon-led <strong>every step</strong></>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">OPENING</span><span>How we work</span><span className="line" /></div>
          <h2 className="fs-chapter-title">One surgeon. <em>One case at a time.</em></h2>
          <div className="fs-editorial">
            <p>Some clinics scale by handing extractions and implantation to technicians while the named surgeon supervises several rooms at once. We don&rsquo;t. Dr. Jones reviews every consultation, designs every hairline, and is in the room directing every case as it happens. The clinical team executes under his eye, not unsupervised, not in parallel rooms. That&rsquo;s the operating standard, and it&rsquo;s why our case volume is more measured than the high-volume Turkey-factory model.</p>
            <p>The team around Dr. Jones is built to support precision, not throughput: surgical assistants trained specifically on the Jones Technique, patient coordinators who&rsquo;ve been with the practice for years, post-op support that runs through the full 12-month recovery. No call-centre contractors. No coordinator-as-gatekeeper between you and the surgeon.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "1080px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>The Roles</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Who you actually <em>work with.</em></h2>

          <div style={{ display: "grid", gap: "1.25rem", marginTop: "2.5rem" }}>
            {teamRoles.map((t, i) => (
              <article key={t.role} className="row-220-1fr" style={{ padding: "1.75rem 2rem", background: "linear-gradient(180deg, rgba(28, 25, 22, 0.6) 0%, rgba(19, 17, 16, 0.6) 100%)", border: "1px solid rgba(212, 176, 105, 0.2)", borderRadius: "2px" }}>
                <div>
                  <div className="overline" style={{ marginBottom: "0.5rem", color: "var(--th-gold)" }}>Role {String(i + 1).padStart(2, "0")}</div>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", fontWeight: 500, color: "var(--th-text-on-dark)", lineHeight: 1.2, marginBottom: "0.5rem" }}>{t.role}</h3>
                  <p style={{ fontSize: "0.875rem", color: "var(--th-gold)", fontFamily: "var(--font-mono)", letterSpacing: "0.08em" }}>{t.who}</p>
                </div>
                <p style={{ fontSize: "1rem", lineHeight: 1.7, color: "var(--th-text-on-dark)" }} dangerouslySetInnerHTML={{ __html: t.body }} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>Surgeons We've Trained</span><span className="line" /></div>
          <h2 className="fs-chapter-title">A hundred physicians. <em>Globally.</em></h2>
          <div className="fs-editorial">
            <p>Beyond the Toronto.Hair team, Dr. Jones has personally trained over 100 physicians in hair restoration across Africa, Asia, Australia, Europe, and North America. Many of them continue to practise the Jones Technique today, which means the methodology you&rsquo;ll experience here has demonstrably scaled to other senior surgeons in other countries.</p>
            <p>For prospective patients, this is a verifiable signal: a methodology that&rsquo;s been transferred and replicated across decades is one that&rsquo;s been pressure-tested. It isn&rsquo;t one surgeon&rsquo;s personal art project; it&rsquo;s a teachable, repeatable approach.</p>
          </div>
          <div style={{ marginTop: "2rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link href="/why-toronto-hair/the-jones-technique" className="btn btn--ghost">The methodology <span className="arrow">→</span></Link>
            <Link href="/why-toronto-hair/medical-director" className="btn btn--ghost">Dr. Jones bio <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Work directly with Dr. Jones</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>Every consultation is with Dr. Jones. Every case is led and supervised by him personally. The simplest way to start is to send photos for an asynchronous review.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/contact/book-consultation" className="btn btn--ghost">Book a Free Zoom <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
