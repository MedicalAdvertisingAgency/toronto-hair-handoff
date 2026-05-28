import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Norwood Scale Explained | 7 Stages of Male Pattern Baldness | Dr. Robert Jones, Toronto" },
  description:
    "Norwood Scale plainly explained: seven stages of male pattern hair loss with clinical considerations. Reviewed by Dr. Robert Jones. (905) 236-1048.",
  alternates: { canonical: "/hair-loss/male-pattern-baldness/norwood-scale-explained" },
};

const stages = [
  { num: "I", name: "Minimal loss", img: "1", body: "Adolescent or pre-adult hairline. Symmetric, sits low on the forehead, no recession at the temples. Rarely a candidate for surgery. Treat any active loss with finasteride or minoxidil and follow over 12–24 months." },
  { num: "II", name: "Early temporal recession", img: "2", body: "Mild recession at the temples, with the early 'M' shape beginning. Typically the first stage where patients consider treatment. Non-surgical options first; surgical reserved for stable, well-defined cases." },
  { num: "III", name: "Receding hairline", img: "3", body: "Clearly defined temporal recession; the M shape is visible. The most common stage at which patients book consultations. Often a strong FUE candidate: donor supply is intact, recipient area is well-defined, results are predictable." },
  { num: "IV", name: "Recession plus crown", img: "4", body: "Continued recession at the front plus visible thinning at the crown. The bridge of hair between front and crown is still intact. Surgical candidate; case planning balances density across both areas." },
  { num: "V", name: "Severe loss, bridge thinning", img: "5", body: "The bridge of hair between front and crown begins to thin. Surgical possible, but graft demand is high. Sometimes requires multiple sessions or large-session FUE/FUT to deliver coverage." },
  { num: "VI", name: "Bridge gone, large area", img: "6", body: "Front and crown loss merge; only the donor band at the back and sides remains intact. Donor management becomes the central challenge: preserving donor for future cases is critical." },
  { num: "VII", name: "Most advanced", img: "7", body: "Only the back and sides of the head retain hair. The most advanced pattern. Surgery can dramatically improve appearance but cannot restore the original hair distribution. Realistic expectations are essential." },
];

export default function NorwoodPage() {
  return (
    <>
      <PageHero
        backgroundImage="/norwood-scale/hero.jpg"
        backgroundPosition="center 25%"
        figureNum="Education"
        figureLabel="Hair Loss"
        eyebrow="The Norwood Scale"
        headline="Seven stages."
        italicTail="Plain language."
        lead="The Norwood Scale is the standard medical classification for male pattern hair loss: seven stages from minimal recession to advanced loss. Knowing your stage doesn't tell you what to do; it tells the surgeon what to plan for."
        metaRight={<><>Defined by <strong>Dr. James Norwood, 1975</strong></><br />Used worldwide as the clinical standard</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>What It Is</span><span className="line" /></div>
          <h2 className="fs-chapter-title">A clinical tool, <em>not a verdict.</em></h2>
          <div className="fs-editorial">
            <p>The Norwood Scale was published by Dr. James Norwood in 1975 as a way to classify male pattern hair loss objectively. It's used by every hair restoration surgeon in the world to plan treatment, estimate graft requirements, and communicate clearly between practitioners.</p>
            <p>It's not a diagnosis. It's a description. The scale tells us where you are on the typical progression. It does not predict where you'll end up, how fast you'll get there, or what treatment is right for you. Those questions need a proper consultation.</p>
            <p>Below: the seven stages, what each looks like, and the clinical considerations for each.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>The Seven Stages</span><span className="line" /></div>
          <h2 className="fs-chapter-title">From minimal to <em>most advanced.</em></h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem", marginTop: "2.5rem" }}>
            {stages.map((s) => (
              <article key={s.num} style={{ padding: "1.75rem", background: "linear-gradient(180deg, rgba(28, 25, 22, 0.7) 0%, rgba(19, 17, 16, 0.7) 100%)", border: "1px solid rgba(212, 176, 105, 0.22)", borderRadius: "2px", display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div style={{ aspectRatio: "1 / 1", backgroundImage: `image-set(url('/intake-form/norwood/norwood-stage-${s.img}.webp') type("image/webp"), url('/intake-form/norwood/norwood-stage-${s.img}.png') type("image/png"))`, backgroundSize: "contain", backgroundRepeat: "no-repeat", backgroundPosition: "center", filter: "brightness(1.05) contrast(1.05)" }} role="img" aria-label={`Norwood stage ${s.num}`} />
                <div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6875rem", letterSpacing: "0.22em", color: "var(--th-gold)", marginBottom: "0.5rem", textTransform: "uppercase" }}>Stage {s.num}</div>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.375rem", fontWeight: 500, color: "var(--th-text-on-dark)", marginBottom: "0.625rem" }}>{s.name}</h3>
                  <p style={{ fontSize: "0.9375rem", lineHeight: 1.6, color: "var(--th-text-on-dark)" }}>{s.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>How It's Used</span><span className="line" /></div>
          <h2 className="fs-chapter-title">What stage <em>means for treatment.</em></h2>
          <div className="fs-editorial">
            <p><strong>Stages I–II:</strong> Almost always non-surgical. Finasteride (oral or topical) and minoxidil (topical) are the proven medical therapies. Reassess at 12 and 24 months. Surgery rarely justified at this stage because the loss may stabilise on its own.</p>
            <p><strong>Stages III–IV:</strong> The bulk of surgical patients. Donor supply is intact, recipient area is well-defined, results are predictable. <Link href="/procedures/fue-hair-transplant" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>FUE</Link> or <Link href="/procedures/fut-hair-transplant" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>FUT</Link> both work; the choice depends on graft demand, hair length preferences, and budget.</p>
            <p><strong>Stages V–VII:</strong> Surgery still possible but requires careful donor management and realistic expectations. Sometimes a single large-session is enough; sometimes two or three sessions over years are needed to achieve coverage. Honest planning matters most at this stage.</p>
            <p>The Norwood stage is one input. Donor density, hair characteristics (coarse vs fine, curly vs straight), age, family history, and your goals all factor in. The right answer for you is determined in consultation, not by a chart.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Find your stage</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>Tap your closest stage on the photo consultation form, or send photos and Dr. Jones will tell you. Either way you'll get a written assessment back: what stage, what treatment fits, what's realistic.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/hair-loss/am-i-a-candidate" className="btn btn--ghost">Take the candidacy test <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
