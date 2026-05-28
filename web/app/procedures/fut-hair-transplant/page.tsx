import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";
import { MedicalProcedureSchema } from "@/components/seo/StructuredData";

export const metadata: Metadata = {
  title: { absolute: "FUT Hair Transplant Toronto | Maximum Density in One Session | Dr. Robert Jones, ABHRS Diplomate" },
  description:
    "FUT (strip method) hair transplant in Toronto for maximum density in a single session. Dr. Robert Jones, 25 years and 6,000+ procedures. Call (905) 236-1048.",
  alternates: { canonical: "/procedures/fut-hair-transplant" },
  openGraph: {
    title: "FUT Hair Transplant Toronto: Dr. Robert Jones",
    description: "Strip surgery for maximum single-session density. ABHRS Diplomate, ISHRS Fellow. Free photo consultation in Oakville.",
    url: "/procedures/fut-hair-transplant",
    type: "article",
  },
};

const procedureSchemaProps = {
  name: "FUT Hair Transplant (Strip Surgery)",
  description:
    "Follicular Unit Transplantation: donor strip removed and dissected into individual follicular units under microscope. Higher single-session yield than FUE; thin linear donor scar hidden by half-inch hair length.",
  url: "/procedures/fut-hair-transplant",
  recoveryTime: "Sutures out 10–14 days; growth begins 3–6 months post-op; full result at 12 months.",
};

const candidates = [
  { title: "Maximum-density single session", body: "When you want the most grafts possible in one day, FUT delivers higher yields than FUE for the same harvest area. The strip method recovers more follicles per square millimetre of donor scalp." },
  { title: "Larger total area to cover", body: "Severe pattern loss (Norwood V–VII) sometimes needs more grafts than FUE can deliver in a single session. FUT closes the gap." },
  { title: "Hair worn medium-to-long", body: "FUT leaves a thin linear scar at the back of the donor area. Hair styled at half-inch or longer hides it completely. If you don't ever wear short hair, FUT may be the better choice." },
  { title: "Same surgeon, different technique", body: "Same hairline-design standard, same Dr. Jones performing the work, different harvest method. The choice between FUE and FUT comes down to your hair-length preferences and the case requirements, not a quality difference." },
];

const recovery = [
  { day: "Day 0", title: "Surgery day", body: "6–8 hours depending on graft count. Local anesthesia. The strip is harvested from the back of the head, dissected into individual grafts under microscope, and placed into the recipient site Dr. Jones designed." },
  { day: "Day 1–10", title: "Donor recovery", body: "The donor site is closed with sutures or staples. Mild tightness at the back of the head for the first week. Sutures come out at day 10-14, typically a quick visit or done by a local provider." },
  { day: "Day 14", title: "Presentable", body: "Recipient area scabs have come off, hair styled normally over the donor area. The thin linear scar fades over months to a fine line invisible at half-inch hair length and longer." },
  { day: "Month 4–6", title: "New growth", body: "Same biology as FUE: shed → dormancy → emergence. New hairs begin appearing around month four." },
  { day: "Month 12", title: "Final result", body: "Mature density. Twelve months in, most patients can't tell where the work was done." },
];

export default function FUTPage() {
  return (
    <>
      <MedicalProcedureSchema {...procedureSchemaProps} />
      <PageHero
        backgroundImage="/procedures-fut/hero.jpg"
        backgroundPosition="center 25%"
        figureNum="Procedure"
        figureLabel="FUT"
        eyebrow="Follicular Unit Transplantation"
        headline="Maximum density."
        italicTail="Single session."
        lead="Strip surgery: the technique that delivers more grafts in a single day than any other. For patients prioritising coverage and comfortable wearing hair at medium-length so the thin linear donor scar stays hidden."
        metaRight={<><>Performed by <strong>Dr. Robert Jones</strong></><br />Typical session <strong>2,500 – 4,500 grafts</strong></>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>Plain Language</span><span className="line" /></div>
          <h2 className="fs-chapter-title">What FUT <em>actually is.</em></h2>
          <div className="fs-editorial">
            <p>FUT (also called <strong>follicular unit transplantation</strong> or strip surgery) is the original modern hair transplant technique, predating FUE by roughly a decade. A strip of scalp containing healthy donor hair is removed from the back of the head, then dissected under a microscope into individual follicular units that are placed into the recipient site one at a time.</p>
            <p>The donor strip closure leaves a thin linear scar at the back of the head, typically 1 to 2 millimetres wide once healed and invisible under hair worn at half-inch length or longer. The trade-off is straightforward: a small scar in exchange for a higher single-session yield than FUE typically delivers from the same harvest area.</p>
            <p>For patients who don't plan to wear their hair short, FUT is often the better technical choice, and frequently the better economic one.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "1080px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>Candidacy</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Who <em>it's for.</em></h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.25rem", marginTop: "2.5rem" }}>
            {candidates.map((c, i) => (
              <article key={c.title} style={{ padding: "1.75rem", background: "linear-gradient(180deg, rgba(28, 25, 22, 0.6) 0%, rgba(19, 17, 16, 0.6) 100%)", border: "1px solid rgba(212, 176, 105, 0.2)", borderRadius: "2px" }}>
                <div className="overline" style={{ marginBottom: "0.875rem", color: "var(--th-gold)" }}>Candidate {String(i + 1).padStart(2, "0")}</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.375rem", fontWeight: 500, lineHeight: 1.2, marginBottom: "0.875rem", color: "var(--th-text-on-dark)" }}>{c.title}</h3>
                <p style={{ fontSize: "1rem", lineHeight: 1.65, color: "var(--th-text-on-dark)" }}>{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "780px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>FUT vs FUE</span><span className="line" /></div>
          <h2 className="fs-chapter-title">How they <em>actually differ.</em></h2>
          <div className="fs-editorial">
            <p><strong>FUE</strong> extracts each follicle individually with a small punch: no linear scar, slower per-graft to harvest, requires shaving the donor area for most cases. Best when the patient plans to wear hair short, where a linear scar would be visible.</p>
            <p><strong>FUT</strong> takes a strip and dissects it under microscope: leaves a thin linear scar (hidden by half-inch hair), faster per-graft to harvest, no donor shave required, higher single-session yield. Best when the patient consistently wears hair at medium length or longer.</p>
            <p>Both techniques use the same hairs, target the same recipient sites, and deliver permanent results. The difference is in the donor harvest only. The question we ask in consultation isn&rsquo;t &ldquo;FUT or FUE?&rdquo; It&rsquo;s &ldquo;what hair length will you wear, what density do you need, and what donor supply do we have to work with?&rdquo; The answer points to one or the other.</p>
          </div>
          <div style={{ marginTop: "2rem" }}>
            <Link href="/procedures/fue-hair-transplant" className="btn btn--ghost">Compare with FUE <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "780px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER IV</span><span>What FUT Delivers</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Maximum coverage. <em>Single day.</em></h2>
          <div className="fs-editorial">
            <p>FUT shines on the cases FUE struggles with: severe pattern loss, large total areas to cover, patients who want maximum density in one session. The trade-off is the linear donor scar, hidden completely under hair worn at half-inch length or longer.</p>
            <p>Most patients are presentable at two weeks, see early new growth at month four, and hit their mature result at month twelve. The transplanted follicles are DHT-resistant: they grow for life. Donor sutures come out at day 10–14; the linear scar fades over months to a fine line that's invisible at any normal-length haircut.</p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "780px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER V</span><span>Recovery Timeline</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Twelve months, <em>day by day.</em></h2>
          <ol className="fs-timeline" style={{ marginTop: "2.5rem" }}>
            {recovery.map((r) => (
              <li key={r.day} className="fs-timeline-item">
                <div className="fs-timeline-year">{r.day}</div>
                <h3>{r.title}</h3>
                <p>{r.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Find out if FUT fits</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>Send photos and you'll get a written assessment from Dr. Jones: candidate or not, recommended technique (FUT, FUE, or wait), graft count, and a cost range.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/contact/book-consultation" className="btn btn--ghost">Book a Free Zoom <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
