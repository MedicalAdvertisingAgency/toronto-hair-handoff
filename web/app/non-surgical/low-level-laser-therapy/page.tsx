import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Low-Level Laser Therapy (LLLT) for Hair Loss Toronto | Dr. Robert Jones" },
  description:
    "LLLT (red-light) for hair loss in Toronto: modest evidence for maintenance, reasonable as adjunct. Reviewed by Dr. Robert Jones. Call (905) 236-1048.",
  alternates: { canonical: "/non-surgical/low-level-laser-therapy" },
};

export default function LaserTherapyPage() {
  return (
    <>
      <PageHero
        backgroundImage="/laser-therapy/hero.jpg"
        backgroundPosition="center 30%"
        figureNum="Non-Surgical"
        figureLabel="At-Home"
        eyebrow="Low-Level Laser Therapy"
        headline="Red light."
        italicTail="At home."
        lead="Low-level laser therapy (LLLT) delivers red-spectrum light to the scalp through a wearable cap or comb, with the goal of stimulating follicles. The evidence is modest but real, particularly for early-stage loss as an adjunct to other treatments."
        metaRight={<><>Reviewed by <strong>Dr. Robert Jones</strong></><br />FDA-cleared for hair growth</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>How It Works</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Photobiomodulation, <em>plainly.</em></h2>
          <div className="fs-editorial">
            <p>LLLT uses red-spectrum light (typically 650–680nm wavelength) delivered through laser diodes or LEDs. The light penetrates the scalp to a depth of about 3–5mm (enough to reach the hair follicle&rsquo;s bulb), where it&rsquo;s absorbed by mitochondrial cytochrome oxidase. That triggers a cascade clinicians refer to as &ldquo;photobiomodulation&rdquo;: increased ATP production, increased local blood flow, reduced inflammation, and stem-cell activation in the follicular bulge.</p>
            <p>The net effect on hair: anagen (growth-phase) duration is extended, miniaturised follicles can re-enlarge if intervention is early enough, and shedding rates drop. The mechanism isn&rsquo;t fully understood at the molecular level, but the clinical effect has been measurable across multiple small RCTs.</p>
            <p>FDA-cleared at-home devices for androgenetic alopecia include the <strong>Capillus</strong>, <strong>iRestore</strong>, <strong>HairMax</strong>, and <strong>Theradome</strong> caps. Each has slightly different diode counts, wavelength specs, and session-duration requirements, but the underlying mechanism is the same.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>What the Evidence Shows</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Modest, <em>but real.</em></h2>
          <div className="fs-editorial">
            <p>The 2013 RCT most often cited (Lanzafame et al.) followed 41 men with androgenetic alopecia using a HairMax LaserComb-equivalent device for 16 weeks. Result: a <strong>39% increase in hair count</strong> in the treated group versus sham. Subsequent trials have shown <strong>25–51% more hairs</strong> in treated areas, with reported clinical-effectiveness rates above 80% in study populations.</p>
            <p>Visible improvement typically begins around <strong>3–6 months</strong> of daily use. Density gains plateau by month 12 in most studies. When LLLT is combined with minoxidil or finasteride, the evidence suggests roughly <strong>20–30% additional density benefit</strong> over either treatment alone.</p>
            <p>LLLT maintains and modestly improves existing follicles. It does not regrow hair on completely bald scalp. The expected ceiling is similar to minoxidil monotherapy: useful for early-stage cases, useful as an adjunct, not a substitute for surgical restoration once pattern loss is established.</p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>Where It Fits</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Adjunct, <em>not standalone.</em></h2>
          <div className="fs-editorial">
            <p>LLLT works best as an addition to other treatments, not as a substitute for them. For early-stage androgenetic patients, the combination of <Link href="/non-surgical/finasteride" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>finasteride</Link> + <Link href="/non-surgical/minoxidil" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>minoxidil</Link> + LLLT has stronger evidence than any single therapy alone.</p>
            <p>For surgical patients, LLLT can support the recipient area during the early growth phase (months 4–8) and has some evidence for reducing the post-op shed common in months 1–3. We routinely discuss whether a laser cap fits a specific patient&rsquo;s post-op plan.</p>
            <p>For patients who can&rsquo;t tolerate finasteride (sexual side-effects, post-finasteride concerns, or simple preference), LLLT plus minoxidil is a reasonable combination. Expectations should be modest (visible thickening rather than dramatic regrowth), but it&rsquo;s a real option for patients who want a non-pharmacological component to their plan.</p>
            <p>For women considering medical therapy, LLLT is one of the few options that has FDA clearance for both sexes. For female pattern hair loss, the typical combination is minoxidil + LLLT with optional spironolactone (in consultation with a dermatologist).</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER IV</span><span>Practical Notes</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Cap, comb, <em>or in-clinic.</em></h2>
          <div className="fs-editorial">
            <p><strong>Cap (recommended).</strong> Daily use at home, 6–30 minutes per session depending on the device. Caps deliver uniform light coverage across the scalp, are easy to use consistently, and the better-built models (Capillus, Theradome, iRestore Elite) hold their performance for years.</p>
            <p><strong>Comb.</strong> Requires active brushing through the hair for 8–15 minutes per session. Harder to use consistently than a cap, and produces more variable scalp coverage because the user has to manually move it across the scalp. We generally don&rsquo;t recommend combs over caps unless cost is the deciding factor.</p>
            <p><strong>In-clinic high-power hoods.</strong> Some clinics offer in-office LLLT delivered through hood-style devices that produce higher per-session light energy than at-home units. They require regular visits (typically twice a week) and are more expensive over time than buying a cap. Most of our patients prefer the at-home cap option for convenience.</p>
            <p><strong>FDA clearance matters.</strong> The named devices above (Capillus, iRestore, HairMax, Theradome) have FDA clearance specifically for hair growth in androgenetic alopecia. Unbranded units sold cheaply online often do not, and the diode wavelength, output stability, and quality control on those units are unverified. Stick with named, cleared devices.</p>
            <p><strong>Side-effect profile.</strong> LLLT has essentially no systemic side effects. Reported issues are limited to mild scalp warmth during sessions. There&rsquo;s no interaction with finasteride or minoxidil, no contraindication for surgical patients, no daily-routine commitment beyond wearing the cap during a TV episode or commute.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Discuss the right combination</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>Whether LLLT belongs in your treatment plan depends on your stage, your tolerance for daily routines, and what else you&rsquo;re doing. Send photos for the right framework.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/contact/book-consultation" className="btn btn--ghost">Book a Free Zoom <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
