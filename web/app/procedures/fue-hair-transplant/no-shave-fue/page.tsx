import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "No-Shave FUE Hair Transplant Toronto | Discreet Recovery | Dr. Robert Jones, ABHRS Diplomate" },
  description:
    "No-shave FUE hair transplant in Toronto: no visible donor area, return to life unnoticed. Dr. Robert Jones, ABHRS Diplomate. Call (905) 236-1048.",
  alternates: { canonical: "/procedures/fue-hair-transplant/no-shave-fue" },
};

export default function NoShaveFUEPage() {
  return (
    <>
      <PageHero
        backgroundImage="/no-shave-fue/hero.jpg"
        backgroundPosition="center 30%"
        figureNum="FUE Variant"
        figureLabel="Discreet"
        eyebrow="No-Shave FUE"
        headline="No buzz."
        italicTail="No two-week tell."
        lead="Standard FUE requires shaving the donor area at the back of the head, leaving a buzzed look that takes about two weeks to grow out. No-shave FUE skips the shave entirely. Same procedure, same surgeon, no visible signs you&rsquo;ve had work done."
        metaRight={<><>Performed by <strong>Dr. Robert Jones</strong></><br />No visible recovery at the back</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>How It Works</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Each follicle <em>extracted individually.</em></h2>
          <div className="fs-editorial">
            <p>In standard FUE, the donor area is shaved to about 1mm length to allow the surgeon clear visibility of follicle direction and reliable extraction speed. The shave isn&rsquo;t medically necessary: it&rsquo;s a workflow optimisation. The donor regrows in 7–14 days.</p>
            <p>No-shave FUE skips the shave. Each follicular unit is trimmed individually before extraction, then the surrounding hair is left full-length. The result: from the moment surgery ends, the donor area looks like normal hair. No buzzed strip, no obvious tell.</p>
            <p>The trade-off is time. No-shave FUE is roughly 30–40% slower per graft than standard FUE because each follicle requires more individual handling. That means a smaller maximum graft count per session, and a longer surgery day. Most no-shave cases run 1,500–3,000 grafts.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>Who It's For</span><span className="line" /></div>
          <h2 className="fs-chapter-title">When discretion <em>matters most.</em></h2>
          <div className="fs-editorial">
            <p><strong>Public-facing professionals.</strong> Television personalities, public speakers, executives whose face appears in media regularly. The two-week shaved-back-of-head look isn&rsquo;t practical.</p>
            <p><strong>People with limited recovery time.</strong> Anyone who needs to be back at work or in social settings within days, looking exactly the way they did before, with no visible tell.</p>
            <p><strong>Female patients.</strong> Most women who maintain longer hair don&rsquo;t want a shaved donor visible at any point in recovery. No-shave preserves the existing hair length completely.</p>
            <p><strong>Patients with smaller graft requirements.</strong> If the case is 2,500 grafts or fewer, the time penalty of no-shave is manageable. For larger cases, the trade-off in surgery duration may not be worth it.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Discuss whether no-shave fits</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>Whether no-shave is right for you depends on your graft count, recovery flexibility, and discretion needs. Send photos for an honest read.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/procedures/fue-hair-transplant" className="btn btn--ghost">Standard FUE <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
