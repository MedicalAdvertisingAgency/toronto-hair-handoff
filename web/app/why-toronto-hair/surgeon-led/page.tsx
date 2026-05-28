import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Surgeon-Led Hair Transplant Toronto | Why It Matters | Dr. Robert Jones, Every Case" },
  description:
    "Most clinics delegate hair transplant extraction to techs. At Toronto.Hair, Dr. Robert Jones designs every hairline and supervises every case. (905) 236-1048.",
  alternates: { canonical: "/why-toronto-hair/surgeon-led" },
};

export default function SurgeonLedPage() {
  return (
    <>
      <PageHero
        backgroundImage="/surgeon-led/hero.jpg"
        backgroundPosition="center 35%"
        figureNum="Standards"
        figureLabel="✦"
        eyebrow="Surgeon-Led, Every Step"
        headline="Led by"
        italicTail="the surgeon."
        lead="Every consultation is with Dr. Jones. Every hairline is designed by Dr. Jones. The procedure itself is performed by a trained clinical team under his direct, in-room supervision, calibrated to a single standard he sets and verifies, case after case."
        metaRight={<><>Led by <strong>Dr. Robert Jones</strong></><br />One standard, every case</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>What &ldquo;Surgeon-Led&rdquo; Actually Means</span><span className="line" /></div>
          <h2 className="fs-chapter-title">The decisions <em>that have to be the surgeon&rsquo;s.</em></h2>
          <div className="fs-editorial">
            <p><strong>1. Consultation.</strong> Your case is reviewed by Dr. Jones personally, not by a sales coordinator or a non-medical patient advisor. Candidacy, technique, graft count and expected outcome are determined by the surgeon who will lead your procedure.</p>
            <p><strong>2. Hairline design.</strong> The hairline is the most permanent decision in hair restoration. It defines whether the result reads as natural at year ten. Dr. Jones designs every hairline by hand, in front of the mirror, with you involved. He doesn&rsquo;t delegate this step.</p>
            <p><strong>3. Surgical oversight.</strong> Extraction and implantation are carried out by a small, trained clinical team that has been working with Dr. Jones for years. He is present in the room, directing angles, depths, density, and selection in real time. The team executes to the surgeon&rsquo;s spec under continuous review. It is not a multi-room model; he is not running parallel cases.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>Why It Matters</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Supervision vs. <em>handoff.</em></h2>
          <div className="fs-editorial">
            <p>The high-volume model (common at Turkish hair-transplant factories and increasingly at high-throughput Western clinics) has the named surgeon supervising several rooms at once while assistants execute the work largely on their own. That model produces high throughput and lower costs, but at significant variation in outcome quality.</p>
            <p>Our model is different in a specific way: one case at a time, with Dr. Jones in the room, directing the work as it happens. The clinical team is trained to his standard and works only under his supervision. The surgeon doesn&rsquo;t drift between rooms; the work doesn&rsquo;t get handed off. That is what we mean by &ldquo;surgeon-led.&rdquo;</p>
            <p>It is slower per case, and it&rsquo;s the only way we know to deliver the kind of result that holds at year ten. We don&rsquo;t scale by running more chairs. We scale by training other surgeons to perform the technique themselves: over 100 physicians, globally, across two and a half decades.</p>
          </div>
          <div style={{ marginTop: "2rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link href="/why-toronto-hair/the-jones-technique" className="btn btn--ghost">The methodology <span className="arrow">→</span></Link>
            <Link href="/why-toronto-hair/training" className="btn btn--ghost">Surgeons we&rsquo;ve trained <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Work directly with Dr. Jones</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>Every consultation is with Dr. Jones. Every hairline is his. Every case is led, supervised, and signed off by him personally. The simplest start is photo submission.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/contact/book-consultation" className="btn btn--ghost">Book a Free Zoom <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
