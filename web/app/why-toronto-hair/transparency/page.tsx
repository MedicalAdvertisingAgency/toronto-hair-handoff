import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Toronto.Hair Transparency | Outcomes, History, Methodology | Dr. Robert Jones" },
  description:
    "Open about pricing, outcomes, methodology. Third-party hosted reviews on RateMDs, RealSelf, Birdeye, Google. 631+ verified reviews at 4.6/5. (905) 236-1048.",
  alternates: { canonical: "/why-toronto-hair/transparency" },
};

export default function TransparencyPage() {
  return (
    <>
      <PageHero
        backgroundImage="/jones-technique/hero.jpg"
        backgroundPosition="center 35%"
        figureNum="Standards"
        figureLabel="✦"
        eyebrow="Transparency"
        headline="What we publish."
        italicTail="What we don't."
        lead="Hair restoration marketing is full of claims that look impressive at first and dissolve under examination. We've decided to be honest about what we have, what we don't, and where the rest lives. Below: the specifics."
        metaRight={<><>Verifiable <strong>credentials</strong></><br />Independent <strong>third-party reviews</strong></>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>What's On the Record</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Verifiable. <em>Independent.</em></h2>
          <div className="fs-editorial">
            <p><strong>Credentials.</strong> CPSO #31693, ISHRS Fellow since 2015, ABHRS Diplomate, CCFP. All publicly searchable on the respective registers. No claims that aren&rsquo;t verifiable.</p>
            <p><strong>Published research.</strong> Peer-reviewed work in <em>Dermatologic Surgery</em>, indexed on PubMed. Linked from the credentials page.</p>
            <p><strong>Patient reviews.</strong> Hosted on RealSelf, RateMDs, Google. All third-party platforms outside our control. None of them are curated by us. Read the bad along with the good.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>What's Honestly Limited</span><span className="line" /></div>
          <h2 className="fs-chapter-title">No on-site gallery <em>yet.</em></h2>
          <div className="fs-editorial">
            <p>Our biggest current limitation: <strong>the on-site before-and-after gallery.</strong> Toronto.Hair launched in 2026 after Dr. Jones returned from a planned hiatus, and the historical case archive stayed with the prior partnership. The full origin is documented in the founding story, including the parts most clinics wouldn&rsquo;t tell you.</p>
            <p>We&rsquo;re rebuilding the gallery case-by-case with patient consent. Twelve months for early results, twenty-four for a substantial collection. Until then, the verifiable record (RealSelf, RateMDs, peer-reviewed papers, CPSO) speaks for the work. We&rsquo;ve decided to be honest about that, rather than pretend otherwise.</p>
          </div>
          <div style={{ marginTop: "2rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link href="/why-toronto-hair/founding-story" className="btn btn--ghost">The full founding story <span className="arrow">→</span></Link>
            <Link href="/results" className="btn btn--ghost">Where the cases live <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>What We Won't Do</span><span className="line" /></div>
          <h2 className="fs-chapter-title">A short list. <em>For honesty.</em></h2>
          <div className="fs-editorial">
            <p><strong>1. Quote prices on the website.</strong> Pricing fluctuates with demand and depends on case specifics. Quoting one number on a brochure misrepresents the actual cost. The honest answer for any specific case is &ldquo;send photos for a written assessment.&rdquo;</p>
            <p><strong>2. Use stock-photo before-and-afters as our case work.</strong> Every visible patient on this site is either a real Dr. Jones case (with consent) or clearly framed as a stock illustration in surrounding copy. Stock photography of smiling patients implying our case work is a disservice to actual patients.</p>
            <p><strong>3. Recommend treatments that don&rsquo;t fit.</strong> If you&rsquo;re not a surgical candidate, you&rsquo;ll be told. If a competing technique would serve you better, you&rsquo;ll be told. The right answer for your situation is the answer you&rsquo;ll get, even if it&rsquo;s &ldquo;wait&rdquo; or &ldquo;go elsewhere.&rdquo;</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Verify everything</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>None of what we say should require taking our word. Cross-check the credentials. Read the third-party reviews. Pull up the public registers. Then send photos when you&rsquo;re ready.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/why-toronto-hair/credentials" className="btn btn--primary">Verifiable credentials <span className="arrow">→</span></Link>
            <Link href="/contact/photo-consultation" className="btn btn--ghost">Send Your Photos <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
