import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Hair Transplant Glossary | Terms Defined Plainly | Dr. Robert Jones, Toronto" },
  description:
    "Hair restoration terms defined plainly: from anagen to vellus, every term patients encounter. Dr. Robert Jones, ABHRS Diplomate. (905) 236-1048.",
  alternates: { canonical: "/resources/glossary" },
};

const terms = [
  { term: "ABHRS", def: "American Board of Hair Restoration Surgery. Diplomate certification: the field-specific board credential indicating specialised training and continuing education in hair restoration." },
  { term: "Alopecia", def: "Medical term for hair loss of any cause, including androgenetic alopecia (pattern), alopecia areata (autoimmune), telogen effluvium (shedding), scarring alopecias, and more." },
  { term: "Anagen", def: "The active growth phase of the hair cycle. Each follicle stays in anagen for 2–7 years (genetically determined), producing a continuously growing hair shaft." },
  { term: "Androgen", def: "Male sex hormones, including testosterone and dihydrotestosterone (DHT). Drives male pattern hair loss in genetically susceptible men." },
  { term: "Androgenetic Alopecia", def: "Pattern hair loss driven by androgens (DHT) acting on genetically susceptible follicles. The most common cause of hair loss in men and women." },
  { term: "Catagen", def: "The brief 2–3 week transition phase between anagen (growth) and telogen (rest). About 1% of follicles are in catagen at any given time." },
  { term: "CPSO", def: "College of Physicians and Surgeons of Ontario, the regulatory body that licenses every physician in Ontario. Dr. Jones is registered #31693." },
  { term: "DHT (Dihydrotestosterone)", def: "Derivative of testosterone (via 5-alpha-reductase) that miniaturises hair follicles in genetically susceptible scalp areas. Cause of male pattern hair loss." },
  { term: "Donor Area", def: "The back and sides of the scalp where DHT-resistant follicles are harvested for transplantation. The donor area is finite: what's there is what's available, for life." },
  { term: "Finasteride", def: "Oral medication (1mg/day) that inhibits 5-alpha-reductase, dropping scalp DHT by ~70%. Most-studied medical therapy for male pattern hair loss." },
  { term: "FISHRS", def: "Fellow of the International Society of Hair Restoration Surgery. Senior credential awarded for sustained contribution to the field. Dr. Jones holds FISHRS since 2015." },
  { term: "Follicle", def: "The skin structure that produces hair. Each follicle cycles through anagen (growth), catagen (transition), and telogen (rest) phases independently." },
  { term: "Follicular Unit", def: "Naturally occurring grouping of 1–4 hairs that emerge from the same skin opening. The transplant unit in modern hair restoration." },
  { term: "FUE", def: "Follicular Unit Extraction. Surgical technique where each follicular unit is extracted individually using a small punch. Scar-free, surgeon-led." },
  { term: "FUT", def: "Follicular Unit Transplantation (strip surgery). Donor strip is removed and dissected into follicular units under microscope. Higher single-session yield than FUE; leaves a thin linear scar." },
  { term: "Graft", def: "A follicular unit prepared for transplantation. A typical hair restoration session uses 1,500–4,500 grafts." },
  { term: "Hairline Design", def: "Hand-drawn pattern of where transplanted hair will be placed at the front of the scalp. The most artistic step in the procedure and the most permanent decision." },
  { term: "ISHRS", def: "International Society of Hair Restoration Surgery. The field's primary professional society. Dr. Jones has been a member since 1996, FISHRS since 2015." },
  { term: "Ludwig Scale", def: "Classification system for female pattern hair loss: three stages describing diffuse thinning across the top of the scalp with preserved frontal hairline." },
  { term: "Miniaturisation", def: "Progressive thinning and shortening of hair follicles in androgen-susceptible scalp regions. The biological mechanism of pattern hair loss." },
  { term: "Minoxidil", def: "Topical or oral medication that prolongs the anagen phase and increases blood flow to follicles. FDA-approved for hair growth; works alongside finasteride." },
  { term: "Norwood Scale", def: "Classification system for male pattern hair loss: seven stages from minimal recession (I) to most advanced (VII). The clinical standard." },
  { term: "PRP", def: "Platelet-rich plasma. Patient's own blood, concentrated and reinjected into the scalp to stimulate dormant follicles. Modest evidence; works best as an adjunct." },
  { term: "Recipient Site", def: "The thinning or balding scalp area where transplanted grafts are placed. Created by the surgeon at specific angles, depths, and densities before implantation." },
  { term: "RealSelf", def: "Independent third-party patient review platform. Dr. Jones's RealSelf profile holds 146 photos, 36 reviews averaging 4.8 / 5, and 201 patient questions answered." },
  { term: "SMP", def: "Scalp Micropigmentation. Tattoo-style pigment deposited in the scalp to mimic the appearance of stubble or hair density. Useful for advanced loss or scar camouflage." },
  { term: "Telogen", def: "The resting phase of the hair cycle. Follicle is dormant for ~3 months before shedding the existing hair shaft and beginning a new growth cycle." },
  { term: "Telogen Effluvium", def: "Synchronised shedding event triggered by stress, illness, hormonal shift, or medication. Almost always temporary; resolves on its own within 12 months." },
  { term: "Trichology", def: "Specialised study of hair and scalp conditions. Trichologists provide diagnostic and therapeutic services for non-surgical hair concerns." },
  { term: "Vellus Hair", def: "Fine, short, often unpigmented hair, the type that miniaturised follicles produce in late-stage pattern hair loss before stopping production entirely." },
];

export default function GlossaryPage() {
  return (
    <>
      <PageHero
        backgroundImage="/glossary/hero.jpg"
        backgroundPosition="center 35%"
        figureNum="Resources"
        figureLabel="✦"
        eyebrow="Glossary"
        headline="Hair restoration"
        italicTail="terminology, plainly."
        lead="The technical terms patients actually encounter, in plain language, with cross-links to the relevant articles. From anagen to vellus, all the vocabulary you&rsquo;ll need to read the literature or hold a real conversation in consultation."
        metaRight={<><>Reviewed by <strong>Dr. Robert Jones</strong></><br />{terms.length} terms · expanding</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "880px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>The Vocabulary</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Alphabetical. <em>In plain language.</em></h2>

          <div style={{ display: "grid", gap: "1rem", marginTop: "2.5rem" }}>
            {terms.map((t) => (
              <div
                key={t.term}
                className="row-200-1fr"
                style={{
                  padding: "1.25rem 1.5rem",
                  background: "var(--th-paper)",
                  border: "1px solid rgba(148, 115, 58, 0.18)",
                  borderRadius: "2px",
                }}
              >
                <strong style={{ color: "var(--th-gold-3)", fontFamily: "var(--font-display)", fontSize: "1.0625rem", fontWeight: 600 }}>
                  {t.term}
                </strong>
                <p style={{ fontSize: "0.9375rem", lineHeight: 1.6, color: "var(--th-text-on-light)" }}>{t.def}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Read the related articles</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>The glossary defines terms; the articles explain what they actually mean for your case. Start with the candidacy framework or send photos for personal context.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/hair-loss/am-i-a-candidate" className="btn btn--primary">Am I a candidate? <span className="arrow">→</span></Link>
            <Link href="/contact/photo-consultation" className="btn btn--ghost">Send Your Photos <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
