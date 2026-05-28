import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Book Free Hair Transplant Consultation Toronto | Dr. Robert Jones | (905) 236-1048" },
  description:
    "Book a free 30-minute Zoom consultation directly with Dr. Robert Jones, ABHRS Diplomate. No coordinator gatekeeping, no sales follow-up. Call (905) 236-1048.",
  alternates: { canonical: "/contact/book-consultation" },
};

export default function BookConsultationPage() {
  return (
    <>
      <PageHero
        backgroundImage="/faq/hero.jpg"
        backgroundPosition="center 30%"
        figureNum="Free Consultation"
        figureLabel="✦"
        eyebrow="30 minutes with Dr. Jones"
        headline="Book a free"
        italicTail="Zoom."
        lead="Direct conversation with Dr. Robert Jones. Not a coordinator, not a junior surgeon. Thirty minutes. Honest assessment. No pressure, no time-limited offers, no follow-up sequence designed to convert you."
        metaRight={<><>30 minutes with <strong>Dr. Robert Jones</strong></><br />No coordinator gatekeeping</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">OPENING</span><span>What to expect</span><span className="line" /></div>
          <h2 className="fs-chapter-title">A real consultation. <em>Not a sales call.</em></h2>
          <div className="fs-editorial">
            <p>The Toronto.Hair Zoom consultation is direct: thirty minutes with Dr. Jones, on Zoom, from wherever you are. No coordinator screening you first. No upsell to a paid &ldquo;VIP&rdquo; tier. No countdown timers. No promises that close at midnight.</p>
            <p>Most consultations cover: your specific case in detail, your goals, what the procedure day actually looks like, recovery expectations, the answers to whatever questions you have. By the end of the call, most patients have either booked a date or know they need to wait. Either is a fine outcome.</p>
            <p>If you&rsquo;ve already submitted a photo consultation, the Zoom builds on the written assessment, refining the plan, answering specific concerns, and confirming a surgery date if you&rsquo;re ready. If you haven&rsquo;t, the Zoom can stand on its own: bring photos and your questions.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>Schedule</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Pick a time <em>that works for you.</em></h2>

          <div
            style={{
              border: "1px solid rgba(212, 176, 105, 0.3)",
              borderLeft: "3px solid var(--th-gold)",
              borderRadius: "2px",
              padding: "clamp(2rem, 4vw, 3rem)",
              marginTop: "2rem",
              background: "linear-gradient(180deg, rgba(28, 25, 22, 0.5) 0%, rgba(19, 17, 16, 0.5) 100%)",
              textAlign: "center",
            }}
          >
            <div className="overline" style={{ marginBottom: "1rem", color: "var(--th-gold)" }}>How It Works</div>
            <p style={{ color: "var(--th-text-on-dark)", marginBottom: "1.5rem", maxWidth: "52ch", marginInline: "auto", lineHeight: 1.7, fontSize: "1.125rem" }}>
              We will schedule a Zoom call with you and Dr. Jones after you send in your photos and video with our online consultation tool. Call the clinic at{" "}
              <a href="tel:9052361048" style={{ color: "var(--th-gold)", borderBottom: "1px solid rgba(212,176,105,0.4)" }}>(905) 236-1048</a>{" "}
              and send photos and we&rsquo;ll book your Zoom directly from there.
            </p>
            <Link href="/contact/photo-consultation" className="btn btn--primary">
              Send Photos &amp; Video <span className="arrow">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>How to Prepare</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Bring yourself. <em>Maybe a few photos.</em></h2>
          <div className="fs-editorial">
            <p><strong>1. Quiet space, decent light.</strong> Zoom from anywhere with a stable internet connection. Natural daylight on your face is helpful for Dr. Jones to see your hair clearly.</p>
            <p><strong>2. Recent photos of your scalp.</strong> If you haven&rsquo;t already submitted them, take five quick photos beforehand: front, top-down, both profiles, back. They don&rsquo;t need to be studio-quality, just clear and well-lit.</p>
            <p><strong>3. Old photos if relevant.</strong> Photos from your 20s (before any loss) help with hairline-design discussions, particularly useful if you&rsquo;re considering a hairline restoration.</p>
            <p><strong>4. Your questions.</strong> Write them down beforehand. The point of the consultation is to give you the information you need; specific questions get specific answers.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Photo first, Zoom second</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>
            Most patients send photos first. That gives Dr. Jones context before the Zoom and makes the 30 minutes more useful. Both are free. Both are with him directly.
          </p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <a href="tel:9052361048" className="btn btn--ghost">Call (905) 236-1048 <span className="arrow">→</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
