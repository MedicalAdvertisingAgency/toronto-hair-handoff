import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Hair Loss in Your 20s | Early-Onset Pattern Baldness | Dr. Robert Jones, Toronto" },
  description:
    "Hair loss in your 20s: early-onset pattern baldness, treatment timing, why surgery usually waits. Dr. Robert Jones. Call (905) 236-1048.",
  alternates: { canonical: "/hair-loss/hair-loss-in-your-20s" },
};

export default function In20sPage() {
  return (
    <>
      <PageHero
        backgroundImage="/procedures-fue/hero.jpg"
        backgroundPosition="center 25%"
        figureNum="By Life Stage"
        figureLabel="Early"
        eyebrow="Hair Loss in Your 20s"
        headline="Younger than"
        italicTail="you expected."
        lead="Pattern loss showing up in your 20s is more common than you'd think. About 25% of men experience some recession by age 25. The earlier you act on it, the more there is to preserve. The framework, plainly."
        metaRight={<><>Reviewed by <strong>Dr. Robert Jones</strong></><br />~25% of men by age 25</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>What's Going On</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Early-onset patterns <em>progress faster.</em></h2>
          <div className="fs-editorial">
            <p>If you&rsquo;re seeing real recession or thinning in your 20s, you&rsquo;re likely on a more aggressive trajectory than someone whose pattern doesn&rsquo;t emerge until their 40s. Genetic predisposition with early onset typically means: <strong>1.</strong> the pattern will progress further over your lifetime, <strong>2.</strong> the rate of progression may be faster, <strong>3.</strong> the eventual final pattern (Norwood V, VI, VII) is more likely than for late-onset patients.</p>
            <p>That&rsquo;s the bad news. The good news is that early-onset hair loss is the most responsive to early medical intervention. The follicles that haven&rsquo;t yet been miniaturised can often be preserved with finasteride and minoxidil for decades, meaning the pattern that shows up at 35 might be much milder than what would have happened untreated.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>What to Do First</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Medication. <em>Not surgery.</em></h2>
          <div className="fs-editorial">
            <p><strong>1. Start <Link href="/non-surgical/finasteride" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>finasteride</Link> if you can tolerate it.</strong> The earlier you start, the more you preserve. Topical formulations have lower systemic exposure if you&rsquo;re concerned about side effects.</p>
            <p><strong>2. Add <Link href="/non-surgical/minoxidil" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>minoxidil</Link>.</strong> Topical or low-dose oral. The combination is more effective than either alone.</p>
            <p><strong>3. Document with photos.</strong> Front, top-down, both profiles, back. Same lighting, same angles, every six months. This is how you&rsquo;ll actually know if treatment is working.</p>
            <p><strong>4. Don&rsquo;t plan surgery yet.</strong> Surgery on actively progressing early-onset loss produces a result that recedes around the transplanted hair within a few years. Wait until the pattern has stabilised, typically 24+ months on consistent medical therapy.</p>
            <p>Send photos for an honest read on where you are and what to do next. We don&rsquo;t book early-20s patients for surgery in the great majority of cases. The right answer is medication first, surgery later.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>The earlier the better</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>Send photos. Dr. Jones reviews and sends back a written framework: what stage, what to start, when to revisit.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/non-surgical/finasteride" className="btn btn--ghost">Read about finasteride <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
