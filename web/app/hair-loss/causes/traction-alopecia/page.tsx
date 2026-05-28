import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Traction Alopecia | Hair Loss From Tight Hairstyles | Dr. Robert Jones, Toronto" },
  description:
    "Traction alopecia from tight braids, weaves, ponytails, hairpieces. Often reversible if caught early. Dr. Robert Jones. Call (905) 236-1048.",
  alternates: { canonical: "/hair-loss/causes/traction-alopecia" },
};

export default function TractionAlopeciaPage() {
  return (
    <>
      <PageHero
        backgroundImage="/hairloss-female/hero.jpg"
        backgroundPosition="center 30%"
        figureNum="Causes"
        figureLabel="Mechanical"
        eyebrow="Traction Alopecia"
        headline="Tension-driven."
        italicTail="Often reversible."
        lead="Hair loss caused by sustained mechanical tension on the follicle: tight braids, weaves, ponytails, hairpieces, prolonged hat use. Often reversible if caught early; can progress to scarring if the tension continues for years."
        metaRight={<><>Reviewed by <strong>Dr. Robert Jones</strong></><br />Often <strong>reversible early</strong></>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>What's Happening</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Tension at <em>the follicle.</em></h2>
          <div className="fs-editorial">
            <p>Hair follicles are anchored in the skin by connective tissue. When the follicle is pulled repeatedly (through tight braiding, weaving, sewn-in extensions, hairpieces with strong adhesives, or prolonged tight ponytails) the connective tissue weakens. The hair shaft is shed, and over time the follicle itself can be damaged.</p>
            <p>The pattern is distinctive: thinning at the hairline (especially the temples and forehead edge), the area where weight and tension pull most. The clinical name is <em>traction alopecia</em>. It&rsquo;s most common in women who&rsquo;ve worn protective styles, weaves, or extensions for years, but it occurs in any patient with sustained mechanical tension on the follicles.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>The Reversibility Window</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Catch it early. <em>Stop the tension.</em></h2>
          <div className="fs-editorial">
            <p><strong>Early stage</strong> (months to a few years of repeated tension): The follicles are stressed but not destroyed. Removing the tension source (switching to looser styles, taking breaks from extensions, avoiding tight hats) usually allows full or near-full regrowth over 6–12 months.</p>
            <p><strong>Progressed stage</strong> (many years of tension): Some follicles have scarred. Removing the tension halts further loss but doesn&rsquo;t restore what&rsquo;s been damaged. Surgical restoration is sometimes appropriate, but only after the underlying condition is documented as stable.</p>
            <p><strong>Late stage with scarring</strong>: When traction alopecia has caused scarring (cicatricial changes), surgical restoration is more complicated and outcomes are less predictable. A dermatology assessment is the right first step.</p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>When Surgery Fits</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Stable disease. <em>Adequate donor.</em></h2>
          <div className="fs-editorial">
            <p>If you&rsquo;ve stopped the offending styling, your dermatologist confirms the disease has stabilised, and the cosmetic concern remains, surgical restoration may be appropriate. The same considerations as any female restoration apply: pattern stability, donor density, realistic expectations.</p>
            <p>The key first step is the dermatology assessment confirming stability. Surgery on active traction alopecia would produce a transplanted area that itself becomes vulnerable to the same mechanical stress if the styling habits don&rsquo;t change.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Stop the tension first</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>If you suspect traction alopecia, the most important first step is removing the tension source. After several months without tension, send photos and we can assess whether the loss is reversing on its own or whether further evaluation is needed.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/procedures/female-hair-transplant" className="btn btn--ghost">Female restoration <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
