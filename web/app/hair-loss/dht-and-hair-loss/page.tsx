import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "DHT and Hair Loss | The Hormone Behind Pattern Baldness | Dr. Robert Jones, Toronto" },
  description:
    "DHT and hair loss: the hormone behind pattern baldness. Why finasteride works, why donor hair lasts forever. Reviewed by Dr. Robert Jones. (905) 236-1048.",
  alternates: { canonical: "/hair-loss/dht-and-hair-loss" },
};

export default function DHTPage() {
  return (
    <>
      <PageHero
        backgroundImage="/hairloss-dht/hero.jpg"
        backgroundPosition="center 30%"
        figureNum="Education"
        figureLabel="The Hormone"
        eyebrow="DHT and Hair Loss"
        headline="The hormone"
        italicTail="behind the pattern."
        lead="Dihydrotestosterone (DHT) is the molecule that drives male pattern baldness in genetically susceptible men. Understanding what it does explains why finasteride works, why some follicles resist it, and why donor hair from the back of your head lasts forever."
        metaRight={<><>Reviewed by <strong>Dr. Robert Jones</strong></><br />ABHRS Diplomate · ISHRS Fellow</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>The Biology</span><span className="line" /></div>
          <h2 className="fs-chapter-title">From testosterone <em>to follicle miniaturisation.</em></h2>
          <div className="fs-editorial">
            <p>Testosterone is the primary male sex hormone, produced mostly in the testes. The enzyme <strong>5-alpha-reductase</strong> converts a portion of circulating testosterone into <strong>dihydrotestosterone (DHT)</strong>, a more potent androgen that binds to androgen receptors with three to ten times the affinity of testosterone itself.</p>
            <p>DHT is essential during fetal development and puberty. In adults, it continues to drive secondary sexual characteristics: body hair, deeper voice, prostate maturation. It's also responsible for male pattern hair loss in men whose scalp follicles have inherited DHT sensitivity.</p>
            <p>When DHT binds to receptors on a susceptible follicle, it triggers a cascade that progressively shortens the follicle's growth cycle and miniaturises the hair shaft. Each successive growth cycle produces a thinner, shorter, less pigmented hair, until the follicle stops producing visible hair entirely.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>Why Some Follicles Resist</span><span className="line" /></div>
          <h2 className="fs-chapter-title">The donor area, <em>genetically explained.</em></h2>
          <div className="fs-editorial">
            <p>Not every scalp follicle is DHT-sensitive. The follicles at the back and sides of the head (the &ldquo;donor area&rdquo; in hair restoration) have inherited a genetic profile that makes them resistant to DHT. They produce normal hair throughout life regardless of how much DHT is present.</p>
            <p>This resistance is intrinsic to the follicle itself, not the location. When DHT-resistant donor follicles are transplanted to the front or crown (areas where the original follicles were susceptible), the transplanted follicles retain their resistance. They grow for life in their new location.</p>
            <p>This is why hair transplant results are permanent. The transplanted hair isn't fighting against DHT; it's biologically immune to it.</p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>Blocking DHT</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Why finasteride <em>preserves what's there.</em></h2>
          <div className="fs-editorial">
            <p><Link href="/non-surgical/finasteride" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>Finasteride</Link> inhibits 5-alpha-reductase, the enzyme that converts testosterone into DHT. The result is a roughly 70% drop in scalp DHT levels at standard 1mg daily dosing.</p>
            <p>Lower DHT means slower miniaturisation of susceptible follicles. The hair you have now stays longer; the loss progression slows or stops. In about two-thirds of men, finasteride produces measurable hair regrowth or thickening over five years; in another quarter, it stops further loss without regrowth.</p>
            <p>Finasteride doesn't make follicles DHT-resistant. That's a genetic property. It just reduces the amount of DHT around them. That's why finasteride needs to be taken continuously: stop the medication, DHT levels return, and miniaturisation resumes where it left off.</p>
            <p>For surgical patients, finasteride is the maintenance therapy that preserves the surrounding native hair. The transplanted hair will grow regardless; the native hair around it needs the protection.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Discuss your options</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>Whether finasteride, surgery, or both is the right answer depends on your stage, your goals, and your tolerance for ongoing medication. Send photos for an honest assessment.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/non-surgical/finasteride" className="btn btn--ghost">Read about finasteride <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
