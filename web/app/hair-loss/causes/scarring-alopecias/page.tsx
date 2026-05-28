import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Scarring Alopecias | Lichen Planopilaris, Frontal Fibrosing, CCCA | Dr. Robert Jones, Toronto" },
  description:
    "Scarring alopecias: lichen planopilaris, frontal fibrosing, CCCA. Follicle destroyed by inflammation. Dr. Robert Jones. Call (905) 236-1048.",
  alternates: { canonical: "/hair-loss/causes/scarring-alopecias" },
};

export default function ScarringAlopeciasPage() {
  return (
    <>
      <PageHero
        backgroundImage="/hairloss-male/hero.jpg"
        backgroundPosition="center 25%"
        figureNum="Causes"
        figureLabel="Cicatricial"
        eyebrow="Scarring Alopecias"
        headline="When the follicle"
        italicTail="is destroyed."
        lead="Scarring (cicatricial) alopecias are inflammatory conditions that destroy the follicle itself, not just miniaturise it. They include lichen planopilaris, frontal fibrosing alopecia, central centrifugal cicatricial alopecia, and several rarer conditions. Different from pattern hair loss in important ways."
        metaRight={<><>Reviewed by <strong>Dr. Robert Jones</strong></><br />Dermatology assessment <strong>essential</strong></>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>What's Different</span><span className="line" /></div>
          <h2 className="fs-chapter-title">The follicle is <em>actually destroyed.</em></h2>
          <div className="fs-editorial">
            <p>In pattern hair loss, the follicle is miniaturised: it produces progressively thinner hair over time, but the follicle itself remains alive (and can be reactivated by treatments like finasteride and minoxidil). In scarring alopecias, inflammation around the follicle destroys it permanently. The skin where the follicle was becomes scar tissue. New growth from that follicle is not possible.</p>
            <p>The clinical signs differ: scarring alopecias often present with redness, scaling, itching, or tenderness in the affected area, in addition to the hair loss. The hairline edge may appear &ldquo;moth-eaten&rdquo; rather than uniformly receding. Diagnosis typically requires a scalp biopsy by a dermatologist.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>Common Types</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Three patterns <em>worth knowing.</em></h2>
          <div className="fs-editorial">
            <p><strong>Lichen Planopilaris (LPP).</strong> Autoimmune inflammation of the follicle. Patches of hair loss with scarring, often itchy or tender. Affects men and women, more common in middle age.</p>
            <p><strong>Frontal Fibrosing Alopecia (FFA).</strong> A form of LPP that affects the frontal hairline specifically, with a slowly receding hairline that often takes the eyebrows with it. Most common in post-menopausal women but seen in men.</p>
            <p><strong>Central Centrifugal Cicatricial Alopecia (CCCA).</strong> Affects the crown specifically. Most common in women of African descent. Often associated with hair-care practices but with an underlying inflammatory component.</p>
            <p>Other less common scarring alopecias include discoid lupus erythematosus, dissecting cellulitis, and folliculitis decalvans. Each has specific diagnostic criteria and treatment paths.</p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>Treatment & Surgery</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Dermatology first. <em>Surgery rarely.</em></h2>
          <div className="fs-editorial">
            <p>Active scarring alopecia is a dermatology condition, not a surgical one. Treatment goals: stop the inflammation, prevent further scarring, preserve remaining hair. Treatments typically include topical corticosteroids, intralesional injections, hydroxychloroquine, and other immunomodulators depending on the specific diagnosis.</p>
            <p>Surgical restoration in scarring alopecia is rarely appropriate. Transplanting follicles into actively inflamed scar tissue typically produces poor graft survival and risks reactivating the inflammatory process. Even after disease has been quiet for years, outcomes are less predictable than in patients with pattern hair loss.</p>
            <p>If you suspect scarring alopecia, the right first step is a dermatology referral with consideration of scalp biopsy. We&rsquo;re happy to review your case and refer when appropriate, but we won&rsquo;t recommend surgery for active scarring alopecia.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>If you suspect this</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>Send photos and a description of any scalp redness, itching, scaling, or tenderness. We&rsquo;ll review and refer to dermatology if the picture is consistent with scarring alopecia.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/contact/book-consultation" className="btn btn--ghost">Book a Free Zoom <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
