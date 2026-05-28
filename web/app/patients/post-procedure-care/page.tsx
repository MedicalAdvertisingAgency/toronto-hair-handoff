import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Post-Procedure Hair Transplant Care | Week One Recovery Protocol | Toronto.Hair" },
  description:
    "Hair transplant recovery week one: washing, sleeping position, exercise, alcohol, sun. Dr. Robert Jones's care protocol. Call (905) 236-1048.",
  alternates: { canonical: "/patients/post-procedure-care" },
};

export default function PostProcedurePage() {
  return (
    <>
      <PageHero
        backgroundImage="/post-procedure/hero.jpg"
        backgroundPosition="center 30%"
        figureNum="Care Standards"
        figureLabel="Post-Op"
        eyebrow="The First Week"
        headline="Wash carefully."
        italicTail="Sleep upright."
        lead="The first week is when most patients fixate on doing the right thing. The protocol is simple, and the team will walk you through it before you leave the clinic. This page is the reference."
        metaRight={<><>Sent in <strong>discharge packet</strong></><br />Reviewed by <strong>Dr. Robert Jones</strong></>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>Day 1–3</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Sleep upright. <em>Don't touch the recipient.</em></h2>
          <div className="fs-editorial">
            <p><strong>Sleep:</strong> on the special pillow we provide, head elevated 30–45 degrees. Sleep on your back for the first 3–7 nights to keep pressure off the recipient area.</p>
            <p><strong>Don&rsquo;t touch the recipient area:</strong> grafts are delicate in the first 72 hours. No scratching, no rubbing, no caps that grip. The team will show you how to handle the area when you do need to touch it (cleaning around scabs, etc.).</p>
            <p><strong>Mild swelling around the forehead</strong> is normal and temporary, peaking around day 2–3. Cold compresses on the forehead (not on the grafts) help.</p>
            <p><strong>Pain:</strong> usually mild. Acetaminophen (Tylenol) is fine. Avoid ibuprofen and aspirin for at least 5 days post-op, as they can increase bleeding risk and aren&rsquo;t typically needed.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>First Wash</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Day 3 onward. <em>Gently.</em></h2>
          <div className="fs-editorial">
            <p>Most patients have their first official wash on day 3. The team will demonstrate the technique before discharge, and we provide a printed step-by-step. Key points:</p>
            <p><strong>Use the medical shampoo we provide</strong> for the first week. It&rsquo;s gentle and designed for healing scalp.</p>
            <p><strong>No direct shower stream on the recipient</strong> for at least 7 days. Pour water from a cup over the area or let it run down from the back of your head.</p>
            <p><strong>Don&rsquo;t rub.</strong> Apply shampoo with your fingertips in a gentle dabbing motion. Rinse the same way. The scabs will release on their own over days 7–14. Never pick them.</p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>Activity Restrictions</span><span className="line" /></div>
          <h2 className="fs-chapter-title">What to skip. <em>For how long.</em></h2>
          <div className="fs-editorial">
            <p><strong>Day 1:</strong> rest. Light walking is fine. No flights longer than necessary.</p>
            <p><strong>Day 2–7:</strong> light activity. Walking, desk work, normal daily life. No heavy lifting, no leaning forward (gardening, etc.) which increases head pressure.</p>
            <p><strong>Week 2:</strong> moderate activity. Light cardio (treadmill, easy cycling). Start gentle stretching.</p>
            <p><strong>Week 3+:</strong> normal exercise. Heavy weights, contact sports, swimming. Anything that risks impact to the recipient area waits until week 4.</p>
            <p><strong>Sun exposure:</strong> avoid direct sun on the recipient area for the first 2 weeks. Wear a loose hat outdoors. Once scabs have cleared (day 10–14), normal sun exposure is fine but use sunscreen on the area for the first 6 months.</p>
            <p><strong>Alcohol and smoking:</strong> avoid alcohol for 48 hours post-op (slows healing, worsens swelling). Avoid smoking for at least 2 weeks post-op (constricts blood flow, hurts graft survival).</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Direct contact for any concern</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>
            If anything looks unexpected during recovery, call the clinic directly at (905) 236-1048. We&rsquo;d rather check in early on something minor than miss something that needs attention.
          </p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <a href="tel:9052361048" className="btn btn--primary">Call (905) 236-1048 <span className="arrow">→</span></a>
            <Link href="/patients/follow-up-schedule" className="btn btn--ghost">Follow-up schedule <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
