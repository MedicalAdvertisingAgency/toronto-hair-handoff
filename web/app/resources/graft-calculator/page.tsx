import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Free Hair Transplant Graft Calculator | How Many Grafts Do You Need? | Dr. Robert Jones, Toronto" },
  description:
    "Free hair transplant graft calculator: estimate how many grafts you need for your case. Real estimate from Dr. Robert Jones. (905) 236-1048.",
  alternates: { canonical: "/resources/graft-calculator" },
};

const ranges = [
  { norwood: "II", area: "Mild temporal recession", grafts: "800 – 1,500", note: "Often medical therapy first; surgery rarely indicated at this stage." },
  { norwood: "III", area: "Receding hairline (M shape)", grafts: "1,500 – 2,500", note: "The most common surgical case at the front of the scalp." },
  { norwood: "III + Crown", area: "Front + early crown", grafts: "2,500 – 3,500", note: "Two-area case; balance density across both regions." },
  { norwood: "IV", area: "Front + visible crown", grafts: "3,000 – 4,000", note: "Larger session typically; balance is critical." },
  { norwood: "V", area: "Front, crown, bridge thinning", grafts: "3,500 – 5,000+", note: "Often a single large session; sometimes two sessions over time." },
  { norwood: "VI", area: "Full top, donor band remaining", grafts: "4,500 – 6,500+ (multi-session)", note: "Donor management critical; planning for second session reserved donor." },
  { norwood: "VII", area: "Most advanced", grafts: "5,000 – 7,000+ (often multi-session)", note: "Realistic expectations essential; sometimes combined with SMP." },
];

export default function GraftCalculatorPage() {
  return (
    <>
      <PageHero
        backgroundImage="/candidate/hero.jpg"
        backgroundPosition="center 30%"
        figureNum="Resources"
        figureLabel="Tool"
        eyebrow="Graft Calculator"
        headline="How many grafts"
        italicTail="do you actually need?"
        lead="A rough framework for how graft requirements scale with pattern stage and area covered. The framework is general; the specific number for your case depends on hair characteristics, donor density, and goals. That comes from a photo consultation."
        metaRight={<><>Framework reviewed by <strong>Dr. Robert Jones</strong></><br />Specific estimates from <strong>photo consultation</strong></>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "880px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>The Framework</span><span className="line" /></div>
          <h2 className="fs-chapter-title">By stage <em>and area.</em></h2>

          <p style={{ marginTop: "1.5rem", maxWidth: "60ch", color: "var(--th-text-on-light)", fontSize: "1.0625rem", lineHeight: 1.7 }}>
            Graft requirements scale with pattern progression and area covered. The ranges below are typical for each stage. Your specific number could be higher or lower depending on hair coarseness (coarser hair covers more visual area per graft), donor density (some patients can support larger sessions), and the density target you actually want at the front.
          </p>

          <div style={{ display: "grid", gap: "0.75rem", marginTop: "2.5rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "minmax(80px, 100px) minmax(180px, 1fr) minmax(180px, 1fr) minmax(0, 2fr)", gap: "1.25rem", padding: "0.75rem 1.5rem", fontFamily: "var(--font-mono)", fontSize: "0.6875rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--th-text-on-light-2)" }}>
              <div>Norwood</div>
              <div>Area covered</div>
              <div>Typical grafts</div>
              <div>Notes</div>
            </div>
            {ranges.map((r) => (
              <div key={r.norwood} style={{ display: "grid", gridTemplateColumns: "minmax(80px, 100px) minmax(180px, 1fr) minmax(180px, 1fr) minmax(0, 2fr)", gap: "1.25rem", padding: "1.25rem 1.5rem", background: "var(--th-paper)", border: "1px solid rgba(148, 115, 58, 0.18)", borderRadius: "2px", alignItems: "baseline" }}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 500, color: "var(--th-gold-3)" }}>{r.norwood}</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "1rem", color: "var(--th-text-on-light)" }}>{r.area}</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "1rem", color: "var(--th-text-on-light)" }}>{r.grafts}</div>
                <div style={{ fontSize: "0.9375rem", lineHeight: 1.5, color: "var(--th-text-on-light)" }}>{r.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>What Affects Your Specific Number</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Beyond stage.</h2>
          <div className="fs-editorial">
            <p><strong>Hair coarseness.</strong> Coarse hair covers more visual area than fine hair at the same density. If your donor hair is naturally thick, the same graft count delivers more apparent density.</p>
            <p><strong>Hair color contrast.</strong> Hair that closely matches scalp color creates the appearance of higher density per graft. Dark hair on light scalp requires more grafts for equivalent visual density.</p>
            <p><strong>Donor density.</strong> Patients with dense donor areas can support larger sessions. Patients with naturally thinner donors are limited in single-session capacity.</p>
            <p><strong>Density target.</strong> A &ldquo;visible-density&rdquo; result requires fewer grafts than a &ldquo;maximum-density&rdquo; result. Discussing your actual goal in consultation refines the count significantly.</p>
            <p><strong>Hairline irregularity.</strong> Natural-looking hairlines use more grafts at the front edge for the soft, irregular appearance, and fewer behind. The shape of the design affects the total count.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Get your specific number</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>The framework above gets you to a rough range. The specific number for your case comes from a photo consultation. Dr. Jones reviews personally and sends back a written estimate within 48 hours.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/hair-loss/male-pattern-baldness/norwood-scale-explained" className="btn btn--ghost">Find your stage <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
