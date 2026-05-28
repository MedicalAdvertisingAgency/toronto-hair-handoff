import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Large-Session FUE Toronto | 4,500+ Grafts in One Day | Dr. Robert Jones, World's First 2003" },
  description:
    "Large-session FUE in Toronto: 4,500+ grafts in a single day. Dr. Robert Jones performed the world's first in 2003. Maximum coverage, one procedure. (905) 236-1048.",
  alternates: { canonical: "/procedures/fue-hair-transplant/large-session-fue" },
};

export default function LargeSessionFUEPage() {
  return (
    <>
      <PageHero
        backgroundImage="/large-session-fue/hero.jpg"
        backgroundPosition="center 25%"
        figureNum="FUE Variant"
        figureLabel="The Original"
        eyebrow="Large-Session FUE"
        headline="4,500+ grafts."
        italicTail="In one day."
        lead="In 2003, Dr. Jones performed the world&rsquo;s first large-session FUE, over a thousand grafts in a single day. The technique scaled from there. Today, large-session FUE delivers 4,500+ grafts in one procedure for the right candidate."
        metaRight={<><>Pioneered by <strong>Dr. Robert Jones</strong>, 2003</><br />Typical large session <strong>4,500–5,500 grafts</strong></>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>Why It Matters</span><span className="line" /></div>
          <h2 className="fs-chapter-title">One day. <em>Not two.</em></h2>
          <div className="fs-editorial">
            <p>Before Dr. Jones&rsquo;s 2003 demonstration, FUE sessions were limited to a few hundred grafts at a time: too small to deliver coverage for any meaningful pattern loss. Patients with significant loss were directed to FUT (strip surgery) or to multiple FUE sessions spaced months apart.</p>
            <p>The large-session approach changed that. By optimising extraction speed, graft handling between extraction and implantation, and the overall workflow, a single FUE session can deliver coverage previously requiring two separate procedures or a strip surgery.</p>
            <p>For the right candidate, that means <strong>one day instead of two</strong>, faster time-to-final-result, fewer follicles wasted on repeat anaesthesia, and a single recovery instead of two.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>Who Qualifies</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Adequate donor. <em>Stable pattern.</em></h2>
          <div className="fs-editorial">
            <p>Large-session FUE requires extracting more grafts in one day than standard FUE, which means the donor area must support the harvest without depletion. Specifically:</p>
            <p><strong>Donor density &gt; 80 follicular units / cm²</strong> at the back of the head. Below that, large-session risks visible thinning at the donor.</p>
            <p><strong>Donor area &gt; 100 cm²</strong> of available scalp. Smaller donor footprints can&rsquo;t support 4,500-graft sessions without over-harvesting.</p>
            <p><strong>Stable loss pattern.</strong> Same as standard FUE: surgery on actively progressing loss produces a result that recedes around the transplanted area.</p>
            <p><strong>Realistic recovery commitment.</strong> A 4,500-graft day is a long surgery; recovery isn&rsquo;t harder than a smaller session, but the patient needs to commit to following the post-op protocol completely.</p>
            <p>The candidacy review happens at the photo consultation. Dr. Jones evaluates donor density and supply directly from your submitted photos.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Find out if large-session fits</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>Send photos and you&rsquo;ll get a written assessment from Dr. Jones, including whether your donor can support a large-session approach.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/procedures/fue-hair-transplant" className="btn btn--ghost">Standard FUE <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
