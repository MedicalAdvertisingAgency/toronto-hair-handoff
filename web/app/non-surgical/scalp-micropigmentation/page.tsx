import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Scalp Micropigmentation (SMP) Toronto | Cosmetic Density | Dr. Robert Jones" },
  description:
    "Scalp micropigmentation (SMP) in Toronto for advanced loss, scar camouflage, or density over transplants. Reviewed by Dr. Robert Jones. Call (905) 236-1048.",
  alternates: { canonical: "/non-surgical/scalp-micropigmentation" },
};

export default function SMPPage() {
  return (
    <>
      <PageHero
        backgroundImage="/smp/hero.jpg"
        backgroundPosition="center 30%"
        figureNum="Non-Surgical"
        figureLabel="Pigment"
        eyebrow="Scalp Micropigmentation"
        headline="The look"
        italicTail="of density."
        lead="Scalp micropigmentation (SMP) deposits microscopic dots of pigment into the scalp to mimic the appearance of hair follicles. Useful when surgical restoration isn&rsquo;t enough, or isn&rsquo;t indicated, and you want the look of a closely-shaved head or visible density behind a transplant."
        metaRight={<><>Reviewed by <strong>Dr. Robert Jones</strong></><br />Performed by certified SMP specialists</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>What It Is</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Pigment, <em>not hair.</em></h2>
          <div className="fs-editorial">
            <p>SMP is a specialised tattoo procedure that places thousands of tiny dots of pigment in the scalp to create the visual impression of short stubble. From a normal viewing distance, the result reads as a closely-shaved head with visible follicle density. Up close, it&rsquo;s pigment, not hair.</p>
            <p>Three primary uses: <strong>1.</strong> Standalone, for patients who choose to embrace the shaved look but want the visual density of intact follicles, particularly if their natural pattern is patchy or scarred. <strong>2.</strong> Combined with transplant, placed between transplanted grafts to enhance the perception of density without using more grafts. <strong>3.</strong> Scar camouflage, placed within strip-surgery scars or scarring alopecia patches to blend them with surrounding hair.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>Who It's For</span><span className="line" /></div>
          <h2 className="fs-chapter-title">When transplant <em>isn't the answer.</em></h2>
          <div className="fs-editorial">
            <p><strong>Norwood VII patients with insufficient donor.</strong> When pattern loss is so advanced that transplant alone can&rsquo;t deliver meaningful coverage, SMP can produce a clean, intentional shaved-head look without the patchy appearance of bare scalp.</p>
            <p><strong>Patients with low donor density.</strong> Genetically thin donors that can&rsquo;t support large-session transplants benefit from SMP added behind a smaller transplant. The pigment creates the impression of density that the available grafts couldn&rsquo;t deliver alone.</p>
            <p><strong>Scarring alopecia or burn-scar patients.</strong> SMP can blend scar tissue with surrounding hair, particularly when the scar is too wide or complex for follicular grafting alone.</p>
            <p><strong>Patients who don&rsquo;t want surgery.</strong> SMP is non-surgical, requires no recovery time, and can be added or removed (lasered off) over time. For some patients it&rsquo;s the right standalone answer.</p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>What to Expect</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Multiple sessions. <em>Permanent-ish.</em></h2>
          <div className="fs-editorial">
            <p>A typical SMP series is 3–4 sessions, 2–4 weeks apart. Each session takes 2–4 hours depending on coverage area. The pigment fades modestly over 4–8 years and benefits from a touch-up session at that point. Easy to maintain, easy to adjust.</p>
            <p>Recovery is short: mild redness for 24–48 hours, no time off work needed beyond the sessions themselves. The result becomes visually accurate by the end of the third session.</p>
            <p>SMP is performed by certified specialists who work with the clinic, not by Dr. Jones personally, but under his clinical oversight. The aesthetic decisions (hairline shape, density, pigment colour) are reviewed against his standard before sessions begin.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Discuss SMP candidacy</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>Whether SMP fits, alone or alongside surgery, depends on your stage, donor supply, and goals. Send photos for an honest read.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/contact/book-consultation" className="btn btn--ghost">Book a Free Zoom <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
