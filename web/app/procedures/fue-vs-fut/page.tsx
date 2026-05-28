import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "FUE vs FUT Hair Transplant | The Honest Comparison | Dr. Robert Jones, Toronto" },
  description:
    "FUE vs FUT compared honestly: scar, recovery, candidacy, density. By Dr. Robert Jones, who performed the world's first large-session FUE in 2003. (905) 236-1048.",
  alternates: { canonical: "/procedures/fue-vs-fut" },
  openGraph: {
    title: "FUE vs FUT: The Honest Comparison",
    description:
      "The surgeon behind the world's first large-session FUE explains the actual differences. Donor harvest, scarring, yield, candidacy.",
    url: "/procedures/fue-vs-fut",
    type: "article",
  },
};

const compareRows: { label: string; fue: string; fut: string }[] = [
  { label: "Donor harvest", fue: "Each follicle extracted individually using a small punch (typically 0.8–1.0 mm).", fut: "A strip of donor scalp removed in one piece; dissected into individual follicular units under microscope." },
  { label: "Visible scar", fue: "No linear scar. Tiny dot scars at each extraction site, invisible at any practical hair length.", fut: "A thin linear scar at the back of the head, typically 1–2 mm wide once healed, hidden by hair worn at half-inch length or longer." },
  { label: "Donor shave", fue: "Donor area shaved to ~1 mm for most cases. (No-shave FUE possible at the cost of session length.)", fut: "Hair around the strip site is left full-length; the donor area is closed under existing hair and never visibly shaved." },
  { label: "Recovery: donor", fue: "Tiny scabs at extraction sites for 5–7 days. Hair regrows within 7–14 days, fully concealing the area.", fut: "Sutures or staples removed at 10–14 days. Linear scar matures over months 3–9; covered by hair length the entire time." },
  { label: "Recovery: recipient", fue: "Identical for both techniques.", fut: "Identical for both techniques." },
  { label: "Single-session yield", fue: "Typically 1,500–4,500 grafts per day; large-session FUE up to 5,500.", fut: "Typically 2,000–4,500 grafts per day; can deliver more grafts per square millimetre of donor area extracted." },
  { label: "Per-graft surgical time", fue: "Slower per-graft to harvest because each extraction is individual.", fut: "Faster per-graft to harvest because dissection happens off-site under microscope while implantation continues." },
  { label: "Best for hair worn", fue: "Any length, including buzzcut and very short styles where a linear scar would show.", fut: "Half-inch length or longer: the linear scar disappears entirely under that length." },
  { label: "Donor area required", fue: "More dispersed donor area; works with smaller donor footprints.", fut: "Requires sufficient laxity and density in a defined strip area." },
  { label: "Future flexibility", fue: "Donor area remains available for future FUT or additional FUE.", fut: "Strip area remains available for future FUE harvest from the existing scar margins." },
  { label: "Anaesthesia", fue: "Local anaesthetic, identical to FUT.", fut: "Local anaesthetic, identical to FUE." },
  { label: "Procedure duration", fue: "Longer surgery day (per graft, slower).", fut: "Shorter surgery day for the same graft count." },
];

export default function FUEvsFUTPage() {
  return (
    <>
      <PageHero
        backgroundImage="/procedures-fue/hero.jpg"
        backgroundPosition="center 25%"
        figureNum="Comparison"
        figureLabel="FUE vs FUT"
        eyebrow="The Honest Comparison"
        headline="FUE vs FUT."
        italicTail="Plainly explained."
        lead="The two surgical hair-restoration techniques differ in donor harvest only. Both deliver permanent results, both target the same recipient sites, both use identical follicular units. The choice between them is determined by your hair-length preferences, donor anatomy, and case requirements. Not by &ldquo;which is better.&rdquo;"
        metaRight={<><strong>Reviewed by Dr. Robert Jones</strong><br />First large-session FUE worldwide, 2003</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>The Common Misconception</span><span className="line" /></div>
          <h2 className="fs-chapter-title">&ldquo;Which is <em>better.</em>&rdquo;</h2>
          <div className="fs-editorial">
            <p>FUE and FUT aren&rsquo;t competing techniques where one wins. They&rsquo;re two different donor-harvest approaches that deliver the same end result: permanent hair restoration via individual follicular-unit transplantation, by different paths.</p>
            <p>The marketing in this industry frequently presents FUE as the &ldquo;modern&rdquo; or &ldquo;advanced&rdquo; option and FUT as the &ldquo;older&rdquo; or &ldquo;outdated&rdquo; one. That framing is misleading. FUT remains the right answer for a meaningful proportion of cases, particularly those involving high graft volumes, longer hairstyles, or specific donor anatomy. The correct question isn&rsquo;t &ldquo;FUE or FUT?&rdquo; It&rsquo;s &ldquo;what do you actually want, and what does your donor allow?&rdquo;</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "1080px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>The Side-by-Side</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Where they <em>actually differ.</em></h2>

          <div style={{ marginTop: "2.5rem", border: "1px solid rgba(148, 115, 58, 0.25)", borderRadius: "2px", overflow: "hidden", background: "rgba(28,25,22,0.55)" }}>
            <div style={{ display: "grid", gridTemplateColumns: "minmax(180px, 1fr) 1.4fr 1.4fr", gap: 0, fontFamily: "var(--font-mono)", fontSize: "0.6875rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--th-gold-light)" }}>
              <div style={{ padding: "1rem 1.25rem", borderBottom: "1px solid rgba(148,115,58,0.3)" }}> </div>
              <div style={{ padding: "1rem 1.25rem", borderBottom: "1px solid rgba(148,115,58,0.3)", borderLeft: "1px solid rgba(148,115,58,0.18)" }}>FUE</div>
              <div style={{ padding: "1rem 1.25rem", borderBottom: "1px solid rgba(148,115,58,0.3)", borderLeft: "1px solid rgba(148,115,58,0.18)" }}>FUT</div>
            </div>
            {compareRows.map((row, i) => (
              <div key={row.label} style={{ display: "grid", gridTemplateColumns: "minmax(180px, 1fr) 1.4fr 1.4fr", borderTop: i === 0 ? "none" : "1px solid rgba(148,115,58,0.18)" }}>
                <div style={{ padding: "1.25rem", fontFamily: "var(--font-display)", fontSize: "0.9375rem", fontWeight: 500, color: "var(--th-gold-light)", borderRight: "1px solid rgba(148,115,58,0.18)" }}>
                  {row.label}
                </div>
                <div style={{ padding: "1.25rem", fontSize: "0.9375rem", lineHeight: 1.55, color: "var(--th-text-on-dark)", borderRight: "1px solid rgba(148,115,58,0.18)" }}>
                  {row.fue}
                </div>
                <div style={{ padding: "1.25rem", fontSize: "0.9375rem", lineHeight: 1.55, color: "var(--th-text-on-dark)" }}>
                  {row.fut}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>Decision Framework</span><span className="line" /></div>
          <h2 className="fs-chapter-title">The questions <em>that decide it.</em></h2>
          <div className="fs-editorial">
            <p><strong>1. What hair length do you actually wear?</strong> If your hair is consistently half-inch or longer (you don&rsquo;t buzz it, you don&rsquo;t fade tight at the back), FUT&rsquo;s linear scar is invisible, and the technique&rsquo;s efficiency advantages favour you. If you cut short or buzz, FUE is the answer.</p>
            <p><strong>2. How many grafts do you actually need?</strong> Larger graft volumes (4,000+) are increasingly competitive between the techniques but historically FUT delivered higher single-session yields. For a 5,000-graft case, FUT may complete in one day what FUE would split across two.</p>
            <p><strong>3. What does your donor look like?</strong> Patient-specific. Some donor anatomy favours strip closure; some favours dispersed FUE harvest. The candidacy review answers this directly.</p>
            <p><strong>4. Are you a returning patient with prior FUT?</strong> Donor anatomy shifts after a strip. We can still perform FUE around an existing FUT scar, and routinely do.</p>
            <p><strong>5. Are you a returning patient with prior FUE?</strong> Same answer in the other direction. Donor capacity is what it is regardless of technique.</p>
            <p>For your specific case the answer comes from a written photo-consultation review with Dr. Jones. We&rsquo;ll tell you which technique fits (and the case for it) before you commit to anything.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER IV</span><span>Twenty-Five Years of Both</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Why this comparison <em>is well-founded.</em></h2>
          <div className="fs-editorial">
            <p>Dr. Jones performed the world&rsquo;s first large-session FUE in 2003, when single-session FUE volumes were still in the low-hundreds. He has also performed thousands of FUT cases across his 25-year practice, including being recognised as the first surgeon in North America to offer the trichophytic closure technique that minimises FUT donor scarring.</p>
            <p>The honest read on FUE vs FUT, then, comes from a surgeon who pioneered large-session FUE and who has done both for decades. The above comparison is straight from that experience, not from a marketing-driven preference for one technique over the other.</p>
            <p>For more on the methodology and Dr. Jones&rsquo;s personal approach, see <Link href="/why-toronto-hair/the-jones-technique" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>The Jones Technique</Link>.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>For your specific case</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>
            Send photos. Dr. Jones reviews personally and the written assessment includes which technique fits, with the specific case for it.
          </p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/procedures/fue-hair-transplant" className="btn btn--ghost">FUE detail <span className="arrow">→</span></Link>
            <Link href="/procedures/fut-hair-transplant" className="btn btn--ghost">FUT detail <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
