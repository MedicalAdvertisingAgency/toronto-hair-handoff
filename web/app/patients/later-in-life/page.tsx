import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Hair Transplant Later in Life | Discreet Path After 60 | Dr. Robert Jones, Toronto" },
  description:
    "Hair restoration after sixty in Toronto: discreet design, mature hairline planning, stable donor zones. Dr. Robert Jones. Call (905) 236-1048.",
  alternates: { canonical: "/patients/later-in-life" },
};

export default function LaterInLifePage() {
  return (
    <>
      <PageHero
        backgroundImage="/later-in-life/hero.jpg"
        backgroundPosition="center 25%"
        figureNum="Patients"
        figureLabel="Persona 03"
        eyebrow="Later in Life"
        headline="Looking like"
        italicTail="yourself."
        lead="You waited until the timing was right. Biologically, it often is. Mature donor hair has stabilised, your loss pattern is fully expressed, and a hairline can be designed to suit the face you have now. The procedure is the same; the conversation is different."
        metaRight={<><>Personally reviewed by <strong>Dr. Robert Jones</strong></><br />Discreet by default</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">OPENING</span><span>The honest framing</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Not trying to look thirty. <em>Trying to look like yourself.</em></h2>
          <div className="fs-editorial">
            <p>Most patients in their sixties and seventies who consider hair restoration aren't chasing youth. They're tired of looking in the mirror and seeing someone they don't recognise, older than they feel, more tired than they are, more bald than they should be at this stage. The work is about restoring an honest version of you, not constructing a pretend version.</p>
            <p>The biology often makes this group the most reliable surgical candidates. Loss has stabilised. What's gone is gone; what's left is what's staying. Donor hair is mature and predictable. The hairline can be designed conservatively to suit a 60-year-old face, not aggressively to chase a 30-year-old one.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>Why It Works at This Stage</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Three reasons <em>the timing is right.</em></h2>
          <div className="fs-editorial">
            <p><strong>1. The loss pattern is final.</strong> What you're seeing now is what you'll have in five years and ten. There's no risk of designing around hair that's about to fall out; the surrounding native hair is stable. The result integrates and stays integrated.</p>
            <p><strong>2. Hairline design is calibrated to your age.</strong> A hairline drawn for a 65-year-old sits slightly higher and more conservative than one drawn for a 35-year-old, as it should. The result reads as &ldquo;he's kept his hair well&rdquo; rather than &ldquo;he had work done.&rdquo;</p>
            <p><strong>3. Recovery is straightforward.</strong> Older patients heal a few days slower than younger patients but the difference is small. The procedure itself is identical: same techniques, same hairline-design step, same one-day timeline. By day ten you're presentable. By month twelve, the result is mature.</p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>How We Work With You</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Discreet by <em>default.</em></h2>
          <div className="fs-editorial">
            <p>Patients in this group are typically more private about hair restoration than younger patients. We work that way by default: no waiting-room small talk, scheduled around your other commitments, no &ldquo;before-and-after&rdquo; photo requests unless you offer them. The clinic is set up so you can come and go without crossing other patients.</p>
            <p>Initial consultation is usually a Zoom from your home, with no obligation to come in until you're ready to commit. Photo consultations are reviewed personally by Dr. Jones; the assessment is sent to you in writing, not in a sales call.</p>
            <p>The Toronto.Hair clinic is in Oakville, Ontario, 30 minutes from Pearson Airport, convenient for international and out-of-province travel. We can arrange airport pickup, hotel accommodation, and post-op follow-up by Zoom if you'd prefer not to travel back for routine check-ins.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Discreet next steps</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>The simplest start is a private photo submission. Dr. Jones reviews and sends back an assessment in writing. From there, a quiet Zoom at your convenience.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/contact/book-consultation" className="btn btn--ghost">Book a Discreet Zoom <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
