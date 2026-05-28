import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";
import { MedicalProcedureSchema } from "@/components/seo/StructuredData";

export const metadata: Metadata = {
  title: { absolute: "Hair Transplant Repair & Revision Toronto | Fix Failed Transplants | Dr. Robert Jones" },
  description:
    "Hair transplant repair and revision in Toronto: pluggy hairlines, scarring, failed grafts, hair-mill repair. Dr. Robert Jones, 25 years. Call (905) 236-1048.",
  alternates: { canonical: "/procedures/repair-and-revision" },
  openGraph: {
    title: "Hair Transplant Repair & Revision: Dr. Robert Jones",
    description: "Fixing what another clinic got wrong, when it can be fixed. Honest answers when it can't.",
    url: "/procedures/repair-and-revision",
    type: "article",
  },
};

const cases = [
  { title: "Pluggy hairlines from older work", body: "Hair transplants done before the late 1990s often used larger 'plug' grafts that look unnaturally thick and patterned. The Jones Technique can extract these plugs, redistribute the hairs as individual follicular units, and rebuild a natural hairline." },
  { title: "Visible donor scarring", body: "Older strip surgery left wider linear scars; aggressive FUE done elsewhere can leave pitted or moth-eaten donor areas. Scar revision and targeted grafting can dramatically improve appearance, though the donor remains a finite resource." },
  { title: "Density that never came in", body: "When grafts don't take (from poor extraction technique, mishandling between extraction and implantation, or recipient-site issues) the result is patchy growth or no growth at all. Honest assessment first: was it a one-time event, or a systemic problem with how the surgery was performed?" },
  { title: "Wrong hairline design", body: "A hairline that's too low, too straight, too aggressive, or that doesn't match the patient's age and bone structure can be re-designed. This is where decades of hairline experience make the most difference." },
  { title: "Turkey factory damage", body: "High-volume Turkish clinics have produced excellent results and disastrous ones in roughly equal measure. We see both. The honest answer is that some Turkey work is reparable; some isn't. We tell you which, in writing, before you commit to anything." },
];

export default function RepairPage() {
  return (
    <>
            <MedicalProcedureSchema
        name="Hair Transplant Repair and Revision"
        description="Correction of pluggy hairlines, FUT scar revision, donor depletion remediation, and hair-mill repair from 25 years of revision experience."
        url="/procedures/repair-and-revision"
        recoveryTime="Varies by case; typically same as primary FUE/FUT recovery."
      /><PageHero
        backgroundImage="/procedures-repair/hero.jpg"
        backgroundPosition="center 30%"
        figureNum="Specialty"
        figureLabel="Persona 06"
        eyebrow="Repair & Revision"
        headline="Fixing what"
        italicTail="another clinic got wrong."
        lead="Twenty-five years of correcting prior work: pluggy hairlines, visible scarring, density that never came in. Honest assessment first, plan second. The hard cases are where decades of experience make the most difference."
        metaRight={<><>Performed by <strong>Dr. Robert Jones</strong></><br />Reviews most cases <strong>within 48 hours</strong></>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">OPENING</span><span>If you're here, you've been through it.</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Repair starts with <em>an honest read.</em></h2>
          <div className="fs-editorial">
            <p>If you're considering repair, you've already been through one surgery you regret. The last thing you need is a sales pitch promising that this one will be different. The first job here is to look at what you have, what your remaining donor supply will allow, and tell you honestly what's possible, and what isn't.</p>
            <p>Some prior work is fully reparable. Some is partially fixable. Some genuinely can't be improved without making it worse, and the honest answer in those cases is to leave it alone and consider scalp micropigmentation or other non-surgical options. You'll be told which category you're in, in writing, before any plan is proposed.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "1080px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>What We See</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Five common <em>repair scenarios.</em></h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.25rem", marginTop: "2.5rem" }}>
            {cases.map((c, i) => (
              <article key={c.title} style={{ padding: "1.75rem", background: "linear-gradient(180deg, rgba(28, 25, 22, 0.6) 0%, rgba(19, 17, 16, 0.6) 100%)", border: "1px solid rgba(212, 176, 105, 0.2)", borderRadius: "2px" }}>
                <div className="overline" style={{ marginBottom: "0.875rem", color: "var(--th-gold)" }}>Case {String(i + 1).padStart(2, "0")}</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.375rem", fontWeight: 500, lineHeight: 1.2, marginBottom: "0.875rem", color: "var(--th-text-on-dark)" }}>{c.title}</h3>
                <p style={{ fontSize: "1rem", lineHeight: 1.65, color: "var(--th-text-on-dark)" }}>{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>The Process</span><span className="line" /></div>
          <h2 className="fs-chapter-title">How a repair <em>consultation works.</em></h2>
          <div className="fs-editorial">
            <p><strong>1. Send photos and your history.</strong> Front, top-down, both profiles, back of head, and a close-up of the area you're concerned about. Tell us what was done previously, when, where, and what's bothering you about it now.</p>
            <p><strong>2. Written assessment within 48 hours.</strong> Dr. Jones reviews personally and sends back: what we see, whether it's reparable, what the realistic outcome would look like, what it'd cost, and what the timeline is. If it's not a case we can improve, you'll be told that too.</p>
            <p><strong>3. Free Zoom to discuss.</strong> If the written assessment leaves you with questions, book a thirty-minute Zoom directly with Dr. Jones. No pressure, no follow-up unless you ask.</p>
            <p><strong>4. Surgery, if you decide to proceed.</strong> Repair cases are scheduled with extra time built in: the technical work is more demanding than first-time surgery and we won't rush it.</p>
          </div>
        </div>
      </section>

      <section className="section section--ink-deep">
        <div className="container" style={{ maxWidth: "780px" }}>
          <blockquote className="fs-pullquote">
            <p className="fs-pullquote-text">&ldquo;Some patients leave a consultation with a procedure date. Others leave with a referral elsewhere, or a 'this can't be improved.' My job is the right answer for your situation, not the answer that fills a surgery slot.&rdquo;</p>
            <cite className="fs-pullquote-cite">Dr. Robert Jones</cite>
          </blockquote>
        </div>
      </section>

      <section className="section section--light">
        <div className="container" style={{ maxWidth: "780px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>The Repair Initiative</span><span className="line" /></div>
          <h2 className="fs-chapter-title">A small commitment <em>to fix bad work.</em></h2>
          <div className="fs-editorial">
            <p>Repair is more technically demanding than first-time surgery: graft extractions and re-implantations, scar revision, hairline reconstruction. The written assessment will spell out exactly what's possible and what isn't, in plain language, before any surgical plan is proposed.</p>
            <p>We hold <strong>limited pro bono slots each year</strong> for severely botched cases where the patient genuinely cannot fund repair. Mention it in your consultation submission if it applies. Dr. Jones reviews these personally.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Send photos for an honest read</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>Repair starts with the photos. Submit them and you'll get a written assessment from Dr. Jones within 48 hours: what's reparable, what isn't, and what the path forward looks like.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/contact/book-consultation" className="btn btn--ghost">Book a Free Zoom <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
