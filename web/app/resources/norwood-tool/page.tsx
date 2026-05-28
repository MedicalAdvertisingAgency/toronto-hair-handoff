import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Norwood Scale Self-Assessment Tool | Free Hair Loss Stage Check | Dr. Robert Jones, Toronto" },
  description:
    "Free Norwood Scale self-assessment: identify your stage of male pattern hair loss and get clinical recommendations. Dr. Robert Jones. (905) 236-1048.",
  alternates: { canonical: "/resources/norwood-tool" },
};

const stages = [
  { num: "I", word: "Minimal", body: "Adolescent or pre-adult hairline. Symmetric, sits low on the forehead, no recession at the temples." },
  { num: "II", word: "Early", body: "Mild recession at the temples. The early 'M' shape begins. Typically the first stage where patients consider treatment." },
  { num: "III", word: "Receding", body: "Clearly defined temporal recession; the M shape is visible. The most common stage at which patients book consultations." },
  { num: "IV", word: "Crown", body: "Continued recession at the front plus visible thinning at the crown. The bridge of hair between front and crown is still intact." },
  { num: "V", word: "Severe", body: "The bridge of hair between front and crown begins to thin. Surgery possible, but graft demand is high." },
  { num: "VI", word: "Advanced", body: "Front and crown loss merge; only the donor band at the back and sides remains intact. Donor management is the central challenge." },
  { num: "VII", word: "Most Advanced", body: "Only the back and sides of the head retain hair. Surgery can dramatically improve appearance but cannot restore the original distribution." },
];

export default function NorwoodToolPage() {
  return (
    <>
      <PageHero
        backgroundImage="/candidate/hero.jpg"
        backgroundPosition="center 30%"
        figureNum="Resources"
        figureLabel="Tool"
        eyebrow="Norwood Self-Assessment"
        headline="Find your stage."
        italicTail="Get a written framework."
        lead="The Norwood Scale is the standard medical classification for male pattern hair loss: seven stages from minimal recession to advanced loss. Tap the photo closest to where you are, read the framework, then send photos for a real assessment."
        metaRight={<><>Visual self-assessment</><br />Reviewed by <strong>Dr. Robert Jones</strong></>}
      />

      <section className="section section--paper">
        <div className="container">
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>The Seven Stages</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Tap the closest <em>match.</em></h2>

          <p style={{ marginTop: "1.5rem", maxWidth: "60ch", color: "var(--th-text-on-light)", fontSize: "1.0625rem", lineHeight: 1.7 }}>
            Click any tile to read the clinical considerations for that stage. None of these images replace a real consultation. They&rsquo;re a framework for thinking about where you are, not a diagnosis.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.25rem", marginTop: "2.5rem" }}>
            {stages.map((s, i) => (
              <article key={s.num} style={{ padding: "1.25rem", background: "var(--th-paper)", border: "1px solid rgba(148, 115, 58, 0.25)", borderRadius: "2px", display: "flex", flexDirection: "column", gap: "0.875rem" }}>
                <div style={{ aspectRatio: "1 / 1", backgroundImage: `image-set(url('/intake-form/norwood/norwood-stage-${i + 1}.webp') type("image/webp"), url('/intake-form/norwood/norwood-stage-${i + 1}.png') type("image/png"))`, backgroundSize: "contain", backgroundRepeat: "no-repeat", backgroundPosition: "center" }} role="img" aria-label={`Norwood stage ${s.num}`} />
                <div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6875rem", letterSpacing: "0.22em", color: "var(--th-gold-3)", marginBottom: "0.25rem", textTransform: "uppercase" }}>
                    Stage {s.num} · {s.word}
                  </div>
                  <p style={{ fontSize: "0.875rem", lineHeight: 1.55, color: "var(--th-text-on-light)" }}>{s.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>What Stage Means</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Read the <em>full framework.</em></h2>
          <div className="fs-editorial">
            <p>Once you have a rough sense of your stage, the full Norwood Scale page covers what each stage means for treatment: when surgery fits, when medication first makes more sense, and what realistic outcomes look like.</p>
          </div>
          <div style={{ marginTop: "2rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link href="/hair-loss/male-pattern-baldness/norwood-scale-explained" className="btn btn--ghost">The full Norwood guide <span className="arrow">→</span></Link>
            <Link href="/hair-loss/am-i-a-candidate" className="btn btn--ghost">Am I a candidate? <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>The fastest path to a real answer</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>
            The self-assessment is a framework. The real answer comes from photo submission. Dr. Jones reviews personally and tells you, in writing, what stage you&rsquo;re at and what to do.
          </p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/contact/book-consultation" className="btn btn--ghost">Book a Free Zoom <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
