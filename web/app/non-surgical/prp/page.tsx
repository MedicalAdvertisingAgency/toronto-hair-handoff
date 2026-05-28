import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "PRP for Hair Loss Toronto | Platelet-Rich Plasma | Dr. Robert Jones, Early Adopter" },
  description:
    "PRP therapy for hair loss in Toronto. The honest research summary: who it works for, who it does not. Dr. Robert Jones. Call (905) 236-1048.",
  alternates: { canonical: "/non-surgical/prp" },
};

export default function PRPPage() {
  return (
    <>
      <PageHero
        backgroundImage="/non-surgical-prp/hero.jpg"
        backgroundPosition="center 30%"
        figureNum="Non-Surgical"
        figureLabel="Regenerative"
        eyebrow="PRP for Hair"
        headline="Platelet-rich plasma."
        italicTail="What the evidence shows."
        lead="PRP is the most popular non-surgical regenerative therapy in hair restoration. It's also one of the most over-promised. Below: what it actually does, who it actually works for, and where the honest limits are."
        metaRight={<><>Reviewed by <strong>Dr. Robert Jones</strong></><br />Among first surgeons to adopt PRP clinically</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>What It Is</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Your blood, <em>concentrated and reinjected.</em></h2>
          <div className="fs-editorial">
            <p>Platelet-rich plasma (PRP) is prepared by drawing your own blood, spinning it in a centrifuge to separate plasma from red blood cells, and concentrating the platelet fraction. The resulting plasma contains 3–5x normal platelet concentration, and platelets release growth factors that, in theory, stimulate hair follicles.</p>
            <p>The PRP is then injected directly into the scalp at the level of the follicle. A typical session takes 30–45 minutes. There's mild scalp tenderness for a day or two; you can resume normal activities the same day.</p>
            <p>Treatment is typically a series: three sessions, four to six weeks apart, then maintenance every six months. The cumulative regimen is what produces measurable change; a single session alone rarely does.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>What Evidence Shows</span><span className="line" /></div>
          <h2 className="fs-chapter-title">The honest <em>research summary.</em></h2>
          <div className="fs-editorial">
            <p>PRP has decent evidence for slowing or modestly improving androgenetic alopecia in patients with early-stage loss and active follicles still present in the affected area. Multiple randomised trials show measurable hair-density increases at 3–6 months in early-pattern hair loss patients.</p>
            <p>Where the evidence weakens: late-stage loss (Norwood V+) where most follicles are already gone or fully miniaturised. PRP cannot regrow hair from a follicle that no longer exists. It can only support follicles that are still present and partially functional.</p>
            <p>PRP is not a substitute for surgery for patients with significant pattern loss. It's an adjunct: useful for slowing progression in early stages, for supporting transplanted areas during the early growth phase, and for patients who genuinely don't want or can't have surgery.</p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>What to Expect</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Modest, real, <em>only for the right candidate.</em></h2>
          <div className="fs-editorial">
            <p>A standard PRP protocol is three sessions, four to six weeks apart, then maintenance every six months. The cumulative regimen is what produces measurable change; a single session alone rarely does.</p>
            <p>Some clinics offer aggressive multi-session packages with marketing claiming dramatic results. We don&rsquo;t. PRP works modestly in the right candidate; it doesn&rsquo;t work at all in the wrong one. The honest first step is photo submission. We&rsquo;ll tell you which you are before recommending anything.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Find out if PRP fits</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>PRP candidacy is determined by your stage and donor density, same first step as any consultation. Send photos and you'll get an honest assessment, including whether PRP alone is enough or whether surgery should be considered.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/contact/book-consultation" className="btn btn--ghost">Book a Free Zoom <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
