import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";
import { MedicalProcedureSchema } from "@/components/seo/StructuredData";

export const metadata: Metadata = {
  title: { absolute: "Female Hair Transplant Toronto | Designed for Female Patterns | Dr. Robert Jones, ISHRS Fellow" },
  description:
    "Female hair restoration in Toronto, designed for female patterns. Diagnosis first, then plan. Dr. Robert Jones, ISHRS Fellow. Call (905) 236-1048.",
  alternates: { canonical: "/procedures/female-hair-transplant" },
  openGraph: {
    title: "Female Hair Transplant Toronto: Dr. Robert Jones",
    description: "Female hair restoration: diagnosis-first, honest answers. Free photo consultation in Oakville.",
    url: "/procedures/female-hair-transplant",
    type: "article",
  },
};

export default function FemaleHairTransplantPage() {
  return (
    <>
            <MedicalProcedureSchema
        name="Female Hair Transplant"
        description="Female hair restoration with diagnosis-first approach. Surgical and non-surgical options assessed honestly."
        url="/procedures/female-hair-transplant"
        recoveryTime="Same as standard FUE/FUT recovery: 7-14 days visible recovery; growth 3-6 months; full result 12 months."
      /><PageHero
        backgroundImage="/procedures-female/hero.jpg"
        backgroundPosition="center 30%"
        figureNum="Specialty"
        figureLabel="Persona 05"
        eyebrow="Female Hair Restoration"
        headline="Diagnosis first."
        italicTail="Then the right plan."
        lead="Female hair loss is more complicated than male, and most clinics treat it like an afterthought. The first job here isn't to plan a transplant. It's to figure out what's actually happening, and whether surgery is the right answer at all."
        metaRight={<><>Personally reviewed by <strong>Dr. Robert Jones</strong></><br />Trichology referrals when indicated</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">OPENING</span><span>The honest framing</span><span className="line" /></div>
          <h2 className="fs-chapter-title">You were probably told <em>women aren't candidates.</em></h2>
          <div className="fs-editorial">
            <p>That answer is wrong roughly half the time. Female pattern hair loss has different anatomy, different causes, and different treatment options than male pattern loss, and the diagnosis matters more than it does in men. Surgery is sometimes the right answer. It's also often not. Knowing the difference takes a proper workup.</p>
            <p>What follows is the honest version of what to expect, in the order it actually happens.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "780px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>The Workup</span><span className="line" /></div>
          <h2 className="fs-chapter-title">What we look at <em>before recommending surgery.</em></h2>
          <ol className="fs-timeline" style={{ marginTop: "2.5rem" }}>
            <li className="fs-timeline-item">
              <div className="fs-timeline-year">Step 01</div>
              <h3>Pattern identification</h3>
              <p>Female pattern loss usually shows as diffuse thinning over the top of the scalp with a preserved frontal hairline (Ludwig pattern). If your hairline is also receding, that's atypical for female pattern and points to other causes.</p>
            </li>
            <li className="fs-timeline-item">
              <div className="fs-timeline-year">Step 02</div>
              <h3>Bloodwork and hormones</h3>
              <p>Thyroid disorders, iron deficiency, vitamin D deficiency, and androgen excess can all drive hair loss, and all are reversible with treatment of the underlying cause. Surgery on someone with untreated hypothyroidism is the wrong answer; treating the thyroid is the right one. Bloodwork comes before any surgical plan.</p>
            </li>
            <li className="fs-timeline-item">
              <div className="fs-timeline-year">Step 03</div>
              <h3>Trichology referral, where indicated</h3>
              <p>Some cases benefit from a trichoscopy exam (a magnified scalp examination that can distinguish androgenetic alopecia from telogen effluvium, alopecia areata, scarring alopecias, or stress-driven shedding). We refer to a trichologist when the diagnosis isn't obvious from photos.</p>
            </li>
            <li className="fs-timeline-item">
              <div className="fs-timeline-year">Step 04</div>
              <h3>Donor evaluation</h3>
              <p>Female donor anatomy differs from male. Donor density at the back of the head is typically lower; the donor area is also smaller because we work around longer hair patterns. We assess whether your donor can support the coverage you want.</p>
            </li>
            <li className="fs-timeline-item">
              <div className="fs-timeline-year">Step 05</div>
              <h3>Surgical recommendation, or not</h3>
              <p>If the workup points to female pattern hair loss with adequate donor and stable progression, FUE or FUT may be appropriate. If it points to a non-surgical cause, you'll be told that, with treatment recommendations or referrals to the right specialist.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>When Surgery Fits</span><span className="line" /></div>
          <h2 className="fs-chapter-title">The cases <em>where it works.</em></h2>
          <div className="fs-editorial">
            <p>Female restoration works best when: pattern is stable (loss has plateaued, not actively progressing), donor density is adequate, the cause is genuinely androgenetic (not telogen effluvium or another reversible condition), and goals are realistic.</p>
            <p>The technique is the same as for men: typically <Link href="/procedures/fue-hair-transplant" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>FUE</Link>, occasionally <Link href="/procedures/fut-hair-transplant" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>FUT</Link> if maximum density in a single session is the priority. The hairline-design step is even more important in female cases because the existing hairline is preserved and the work is integrated behind it.</p>
            <p>Recovery timeline and result expectations track the same arc as male procedures: visible recovery in 7–14 days, growth from month 3, full result at month 12. Send photos and you&rsquo;ll get a specific case assessment in writing within 48 hours.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Start with photos</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>The honest first step is photo submission: front, top-down, both profiles, back. Dr. Jones reviews personally and sends back what he sees, with referrals to bloodwork or trichology if those come first.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/contact/book-consultation" className="btn btn--ghost">Book a Free Zoom <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
