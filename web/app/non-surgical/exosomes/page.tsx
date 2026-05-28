import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Exosomes for Hair Loss Toronto | Where the Science Is | Dr. Robert Jones" },
  description:
    "Exosome therapy for hair loss in Toronto: the honest science, regulatory framework, and who is a candidate. Dr. Robert Jones. Call (905) 236-1048.",
  alternates: { canonical: "/non-surgical/exosomes" },
};

export default function ExosomesPage() {
  return (
    <>
      <PageHero
        backgroundImage="/exosomes/hero.jpg"
        backgroundPosition="center 30%"
        figureNum="Non-Surgical"
        figureLabel="Regenerative"
        eyebrow="Exosomes for Hair"
        headline="Where the science"
        italicTail="actually is."
        lead="Exosomes are the most-hyped non-surgical hair therapy of the last few years. Our position is restrained: the early evidence is encouraging, the regulatory and quality-control questions are real, and most patients are better served by treatments with longer track records."
        metaRight={<><>Reviewed by <strong>Dr. Robert Jones</strong></><br />Cautious adoption</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>What They Are</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Cellular signalling, <em>concentrated.</em></h2>
          <div className="fs-editorial">
            <p>Exosomes are tiny extracellular vesicles released by cells (typically by stem cells in the lab) that carry proteins, lipids, and RNA molecules. They&rsquo;re a primary mechanism cells use to communicate with one another. The hypothesis behind exosome therapy in hair restoration is that injecting concentrated exosomes into the scalp can stimulate dormant follicles to re-enter the active growth phase.</p>
            <p>The early in-vitro and small clinical studies are promising. Several measure increased hair density and follicle thickness over 3–6 months in early-stage hair loss patients. The biology is plausible; the data is real.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>The Honest Caveats</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Where the questions <em>still sit.</em></h2>
          <div className="fs-editorial">
            <p><strong>Regulatory:</strong> Exosome products are not FDA-approved or Health Canada-approved for hair restoration. They&rsquo;re typically marketed as &ldquo;cosmetic&rdquo; or as research products, which means quality control and dosing standardisation vary substantially between suppliers.</p>
            <p><strong>Source variability:</strong> Exosomes derived from umbilical-cord-derived stem cells, adipose-derived stem cells, and bone-marrow-derived stem cells all have different molecular profiles. The clinical evidence is split across these sources, and it&rsquo;s not yet clear which produces the best hair-restoration outcome.</p>
            <p><strong>Cost-benefit relative to alternatives:</strong> For most early-stage patients, the proven medical therapies (finasteride, minoxidil, sometimes PRP) produce comparable or better outcomes at lower cost and with longer track records.</p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>Our Position</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Cautious. <em>Honest.</em></h2>
          <div className="fs-editorial">
            <p>We don&rsquo;t recommend exosomes as a first-line treatment. For most patients, the evidence-based approach is finasteride and/or minoxidil for early stages, surgery for established patterns, and PRP as a supportive adjunct in select cases. Exosomes are interesting research; they&rsquo;re not yet a replacement for what works.</p>
            <p>We&rsquo;re actively monitoring the evidence. If a regulated, standardised exosome product with strong RCT data becomes available, we&rsquo;ll add it to the toolkit. Until then, we&rsquo;d rather be honest about what we don&rsquo;t yet know than charge for an unproven treatment.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Discuss what's right for you</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>Send photos for an honest read. Dr. Jones will recommend what fits your case based on actual evidence, not on what&rsquo;s trending in industry marketing.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/non-surgical/prp" className="btn btn--ghost">PRP: better evidence <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
