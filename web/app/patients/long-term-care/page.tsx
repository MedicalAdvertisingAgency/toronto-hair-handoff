import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Long-Term Hair Transplant Care | Year 2 and Beyond | Toronto.Hair" },
  description:
    "Long-term hair transplant care in Toronto: maintaining results, ongoing medication, monitoring native hair. Dr. Robert Jones. Call (905) 236-1048.",
  alternates: { canonical: "/patients/long-term-care" },
};

export default function LongTermPage() {
  return (
    <>
      <PageHero
        backgroundImage="/long-term-care/hero.jpg"
        backgroundPosition="center 30%"
        figureNum="Care Standards"
        figureLabel="Long-Term"
        eyebrow="Year Two & Beyond"
        headline="The result"
        italicTail="is permanent."
        lead="The transplanted follicles produce hair for life. They&rsquo;re DHT-resistant by design. The surrounding native hair is what needs ongoing attention. The case for maintenance therapy, plainly."
        metaRight={<><>Lifetime <strong>follicle viability</strong></><br />Maintenance is <strong>about native hair</strong></>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>What's Permanent</span><span className="line" /></div>
          <h2 className="fs-chapter-title">The transplanted hair <em>stays.</em></h2>
          <div className="fs-editorial">
            <p>The follicles moved during your procedure are taken from the back of the head, the genetically DHT-resistant donor area. Once transplanted to the front, top, or crown, those follicles retain their resistance and continue producing hair regardless of androgen levels. They&rsquo;re biologically immune to pattern miniaturisation.</p>
            <p>That&rsquo;s why hair restoration results are durable. Your transplanted hair at year five looks essentially the same as it does at year one. There&rsquo;s no progressive loss of the transplanted area.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>What Needs Attention</span><span className="line" /></div>
          <h2 className="fs-chapter-title">The native hair <em>around it.</em></h2>
          <div className="fs-editorial">
            <p>The hair surrounding the transplanted area is native hair. If your underlying pattern hair loss is androgenetic (the most common cause), the native hair continues to be susceptible to ongoing miniaturisation. Without medical therapy, you can end up with a transplanted patch that holds while the surrounding native hair recedes around it.</p>
            <p>The fix is straightforward: <Link href="/non-surgical/finasteride" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>finasteride</Link> reduces scalp DHT by ~70%, slowing progression and preserving the native hair. <Link href="/non-surgical/minoxidil" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>Minoxidil</Link> can supplement that effect. The combination is the difference between a result that holds at year ten and one that looks compromised.</p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>Annual Review</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Photos every year. <em>Or every two.</em></h2>
          <div className="fs-editorial">
            <p>After the 12-month final-result review, we recommend annual photo submission for the first 3–5 years, then every 2 years after that. This isn&rsquo;t mandatory, but it gives you a continuous photographic record of your own hair, which is useful if you ever consider a second session, and reassuring confirmation that the result is holding.</p>
            <p>Submit through the patient portal in the same format you used at consultation: front, top-down, both profiles, back, natural lighting. Dr. Jones reviews and sends written feedback within 5 business days.</p>
            <p>Patients who continue medical therapy and submit annual reviews tend to maintain their results for life. Patients who skip both sometimes return at year 10 looking for a second session because the surrounding hair has receded around what was originally a beautiful result.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Considering a second session?</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>
            Some patients return for additional density or to address areas not covered in the first procedure. The decision to do a second session depends on remaining donor supply, current pattern stability, and your goals. Send updated photos for an honest read.
          </p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Updated Photos <span className="arrow">→</span></Link>
            <Link href="/non-surgical/finasteride" className="btn btn--ghost">Read about finasteride <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
