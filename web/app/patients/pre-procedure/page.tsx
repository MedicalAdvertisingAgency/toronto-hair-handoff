import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Pre-Procedure Hair Transplant Guide | What to Stop, What to Do | Toronto.Hair" },
  description:
    "Hair transplant pre-procedure checklist: medications, alcohol, smoking, sleep, food, styling. Dr. Robert Jones's protocol. Call (905) 236-1048.",
  alternates: { canonical: "/patients/pre-procedure" },
};

export default function PreProcedurePage() {
  return (
    <>
      <PageHero
        backgroundImage="/pre-procedure/hero.jpg"
        backgroundPosition="center 30%"
        figureNum="Care Standards"
        figureLabel="Pre-Op"
        eyebrow="Before Surgery"
        headline="The week"
        italicTail="before."
        lead="A complete pre-procedure checklist: what to start, what to stop, what to expect. The full version is included in the surgical confirmation packet sent after your Zoom consultation; this page is the public-facing summary."
        metaRight={<><>Reviewed by <strong>Dr. Robert Jones</strong></><br />Sent in <strong>surgical packet</strong></>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>Two Weeks Before</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Stop the blood thinners. <em>Start the prep.</em></h2>
          <div className="fs-editorial">
            <p><strong>Stop:</strong> aspirin, ibuprofen (Advil/Motrin), naproxen, fish oil, vitamin E, ginkgo biloba, garlic supplements, and any other blood-thinning agent unless otherwise instructed by your physician. These can increase bleeding during surgery.</p>
            <p><strong>Don&rsquo;t stop:</strong> prescription anticoagulants (warfarin, Eliquis, Xarelto, etc.) without consulting your prescribing physician. We&rsquo;ll coordinate timing with them directly.</p>
            <p><strong>Start (or continue) finasteride and/or minoxidil</strong> if you&rsquo;re on them. Don&rsquo;t start them new in the week before surgery. Wait until two weeks after.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>One Week Before</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Quiet, dry, <em>well-rested.</em></h2>
          <div className="fs-editorial">
            <p><strong>Stop alcohol</strong> 48 hours before surgery. Alcohol thins the blood and worsens swelling.</p>
            <p><strong>Stop smoking</strong> for at least 7 days before and 2 weeks after. Nicotine constricts blood flow to the donor and recipient sites and meaningfully impacts graft survival.</p>
            <p><strong>Sleep.</strong> Going into surgery rested produces a better experience and better recovery. Aim for 8 hours the night before.</p>
            <p><strong>Don&rsquo;t cut your hair</strong> for at least 3–4 weeks before. We need the donor area at standard length so we can plan extraction properly.</p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>Day Before & Morning Of</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Eat. <em>Hydrate.</em></h2>
          <div className="fs-editorial">
            <p><strong>The day before:</strong> eat normal meals. Stay hydrated. Avoid heavy alcohol or unusual food. Get to bed early.</p>
            <p><strong>The morning of:</strong> eat a real breakfast (you&rsquo;ll be at the clinic 8+ hours, lunch is brought in). Wear a loose-collared shirt or zip-front top, as you won&rsquo;t want to pull a sweater over your head at the end of the day. Bring a hat for the trip home.</p>
            <p><strong>Bring:</strong> glasses (we ask you to remove contacts), a phone charger, headphones, anything that helps you relax during the long day.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>The full packet has more</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>
            The complete pre-procedure protocol, including specific medication tapering schedules and any case-specific notes, is in the surgical confirmation packet you&rsquo;ll receive after the Zoom consultation. This page is the public summary.
          </p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/patients/day-of-procedure" className="btn btn--ghost">Day of procedure <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
