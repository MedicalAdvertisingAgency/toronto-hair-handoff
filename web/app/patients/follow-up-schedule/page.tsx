import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Hair Transplant Follow-Up Schedule | Months 1, 3, 6, 12 | Toronto.Hair" },
  description:
    "Hair transplant follow-up schedule: photos at months 1, 3, 6, and 12, reviewed personally by Dr. Robert Jones. In-person optional. (905) 236-1048.",
  alternates: { canonical: "/patients/follow-up-schedule" },
};

export default function FollowUpPage() {
  return (
    <>
      <PageHero
        backgroundImage="/follow-up/hero.jpg"
        backgroundPosition="center 30%"
        figureNum="Care Standards"
        figureLabel="Follow-Up"
        eyebrow="Follow-Up Schedule"
        headline="Months 1, 3, 6, 12."
        italicTail="On the record."
        lead="Photo follow-ups happen at four standard intervals through the first year of recovery. Dr. Jones reviews each personally and sends written feedback. In-person follow-up is welcome but not required, and is particularly useful for out-of-town patients."
        metaRight={<><>Personally reviewed by <strong>Dr. Robert Jones</strong></><br />Photos sent through <strong>patient portal</strong></>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "780px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>The Schedule</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Four checkpoints. <em>One year.</em></h2>

          <ol className="fs-timeline" style={{ marginTop: "2.5rem" }}>
            <li className="fs-timeline-item">
              <div className="fs-timeline-year">Month 1</div>
              <h3>First photo follow-up</h3>
              <p>Donor area healing assessment, recipient area scab clearance check, early questions about routine. Most patients are presentable; the shed has begun for some. Dr. Jones reviews and sends written feedback within 5 business days.</p>
            </li>
            <li className="fs-timeline-item">
              <div className="fs-timeline-year">Month 3</div>
              <h3>Mid-shed check-in</h3>
              <p>The shed is typically at peak around month three. Many patients are anxious here, as the result looks worse than before surgery. The check-in confirms the shed is normal and on schedule. Dr. Jones&rsquo;s written feedback addresses your specific photos.</p>
            </li>
            <li className="fs-timeline-item">
              <div className="fs-timeline-year">Month 6</div>
              <h3>Early growth assessment</h3>
              <p>New hairs are emerging. Density is at roughly 60–70% of the final result. This is the most rewarding check-in for most patients: visible progress against a real photo timeline. Dr. Jones documents the trajectory and confirms growth is on track.</p>
            </li>
            <li className="fs-timeline-item">
              <div className="fs-timeline-year">Month 12</div>
              <h3>Final mature result</h3>
              <p>Density is final. The result is what it&rsquo;s going to look like long-term. Dr. Jones reviews against the original surgical plan and confirms outcome. This is also the appropriate time to discuss any considered second session if applicable.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>How to Submit</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Same five photos. <em>Same lighting.</em></h2>
          <div className="fs-editorial">
            <p>For each follow-up, submit the same five photos used at consultation: <strong>front, top-down, both profiles, back of head</strong>. Use the same lighting (natural daylight, no hat, hair dry, hair styled the way you usually wear it).</p>
            <p>Consistency in photo conditions is critical for tracking real change. Tiny lighting differences make significant density differences look bigger or smaller than they are. The patient portal sends a reminder before each follow-up window with a checklist.</p>
            <p>Out-of-town patients do follow-up entirely remotely. In-person follow-up is welcome but not required.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Questions between follow-ups?</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>
            Call the clinic any time. Submit photos out-of-cycle if something looks unexpected. We&rsquo;d rather hear from you than have you worry quietly.
          </p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <a href="tel:9052361048" className="btn btn--primary">Call (905) 236-1048 <span className="arrow">→</span></a>
            <Link href="/patients/long-term-care" className="btn btn--ghost">Long-term care <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
