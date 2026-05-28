import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Am I a Candidate for a Hair Transplant? | 8 Honest Questions | Dr. Robert Jones, Toronto" },
  description:
    "Eight honest questions to determine if hair transplant surgery is right for you. By Dr. Robert Jones, ABHRS Diplomate. Free consult: (905) 236-1048.",
  alternates: { canonical: "/hair-loss/am-i-a-candidate" },
};

const questions = [
  {
    q: "Is your hair loss stable, or actively progressing?",
    a: "Surgery on someone whose loss is still actively progressing produces a result that recedes around the transplanted hair within a few years. The transplanted follicles stay; the surrounding native hair keeps falling. We want to see at least 12 months of stability (typically through documented finasteride use or pattern observation) before recommending surgery for younger patients.",
  },
  {
    q: "How old are you, and how old were you when loss started?",
    a: "Younger patients with rapid early loss often have aggressive pattern progression that warrants medical therapy first, surgery later. Patients in their 40s and beyond with late-onset loss tend to be the most reliable surgical candidates because progression is slower and the eventual pattern is more predictable.",
  },
  {
    q: "What's your donor density?",
    a: "Hair restoration moves follicles from the back of your head to the front and crown. The donor area is finite: what's there is what's available, for life. Patients with thick, dense donor hair have more grafts to work with than patients with naturally thinner hair. Donor density is determined by examination, not by self-assessment.",
  },
  {
    q: "What stage are you on the Norwood scale?",
    a: "Stages III and IV are the surgical sweet spot: defined recession, intact donor, predictable results. Earlier stages (I–II) are usually better treated medically first. Later stages (V–VII) are still candidates but require realistic expectations and sometimes multiple sessions. See the Norwood Scale page for stage-by-stage detail.",
  },
  {
    q: "Are you on, or willing to take, finasteride?",
    a: "Finasteride blocks the hormone that causes male pattern loss. It's the most studied, most effective medical therapy in the field. Patients who take finasteride preserve their existing hair longer and get better long-term results from surgery. We don't require finasteride to operate, but we do discuss it honestly because it's the difference between maintaining the result for a decade versus a lifetime.",
  },
  {
    q: "What outcome are you actually looking for?",
    a: "&ldquo;I want my hair back the way it was at twenty&rdquo; is rarely achievable. &ldquo;I want to look like myself, just with more hair on top&rdquo; usually is. The more honest you are about goals, the better the surgical plan fits. Density, hairline shape, and area covered are all calibrated to what you actually want, but the calibration only works if the goal is realistic.",
  },
  {
    q: "Do you have any medical conditions that affect surgery?",
    a: "Bleeding disorders, uncontrolled diabetes, autoimmune conditions like alopecia areata, scarring alopecias (lichen planopilaris, frontal fibrosing alopecia), and active scalp inflammation can all affect surgical outcomes. Some are absolute contraindications; some require treatment first; some just require care during planning. Your photo consultation should include any relevant medical history.",
  },
  {
    q: "Can you commit to the recovery and follow-up?",
    a: "Surgery is one day. Recovery is twelve months. The result you'll see at month four isn't the result. It's the early growth phase. Patients who panic at the shed (week 3–6) and try to undo what's happening get worse outcomes than patients who trust the timeline and follow the post-op care. Photo follow-ups at 1, 3, 6, and 12 months are part of the package.",
  },
];

export default function CandidatePage() {
  return (
    <>
      <PageHero
        backgroundImage="/candidate/hero.jpg"
        backgroundPosition="center 30%"
        figureNum="Self-Assessment"
        figureLabel="Hair Loss"
        eyebrow="Am I a Candidate?"
        headline="Eight honest questions."
        italicTail="One honest answer."
        lead="The questions Dr. Jones works through in every consultation, plainly. Reading them won't replace a consultation, but it will tell you whether you're roughly in the candidate zone, and what to expect when you book one."
        metaRight={<><>Reviewed by <strong>Dr. Robert Jones</strong></><br />25 years of consultations</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "780px" }}>
          <div className="fs-chapter-mark"><span className="num">OPENING</span><span>How this works</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Read the questions. <em>Then send photos.</em></h2>
          <div className="fs-editorial">
            <p>The questions below are the real ones, the same ones Dr. Jones works through with every patient in consultation. There's no quiz score at the end. No green light, no red light. Just the honest framework for thinking about whether you're a candidate, and what to expect if you are.</p>
            <p>The fastest way to a definitive answer is photos. Submit five (front, top-down, both profiles, back) and Dr. Jones will tell you, in writing, where you stand. The questions below are the homework before that.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "780px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>The Questions</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Eight questions, <em>in order.</em></h2>

          <div style={{ display: "grid", gap: "2.5rem", marginTop: "2.5rem" }}>
            {questions.map((q, i) => (
              <article key={i} style={{ paddingTop: "2rem", borderTop: "1px solid rgba(212, 176, 105, 0.18)" }}>
                <div className="overline" style={{ marginBottom: "0.875rem", color: "var(--th-gold)" }}>Question {String(i + 1).padStart(2, "0")}</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.5rem, 2.4vw, 1.875rem)", fontWeight: 500, lineHeight: 1.2, marginBottom: "1rem", color: "var(--th-text-on-dark)" }}>{q.q}</h3>
                <p style={{ fontSize: "1.0625rem", lineHeight: 1.75, color: "var(--th-text-on-dark)", maxWidth: "65ch" }} dangerouslySetInnerHTML={{ __html: q.a }} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>If You're Not a Candidate</span><span className="line" /></div>
          <h2 className="fs-chapter-title">The honest <em>alternatives.</em></h2>
          <div className="fs-editorial">
            <p>Some patients aren't surgical candidates. That's not a defeat. It usually means one of three things:</p>
            <p><strong>1. You're too early.</strong> Loss is still actively progressing; surgery now would produce a result that recedes around it. Treat with finasteride and minoxidil, reassess at 12–24 months. Most patients in this category become candidates eventually.</p>
            <p><strong>2. Donor supply is insufficient.</strong> The donor area can't deliver the density required for the coverage you want. Sometimes <Link href="/procedures/fue-hair-transplant/body-hair-transplant" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>body hair transplant</Link> bridges the gap. Sometimes scalp micropigmentation (a non-surgical alternative) creates the appearance of density without grafts.</p>
            <p><strong>3. The underlying cause isn't androgenetic.</strong> Telogen effluvium, alopecia areata, scarring alopecias, and other causes need different treatments. We refer to dermatology or trichology when the diagnosis points elsewhere.</p>
            <p>If you're not a candidate, you'll be told why and pointed at the right next step. Either way, the photo consultation is the starting point.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>The fastest way to a definitive answer</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>Five photos, eight minutes of form. Dr. Jones reviews personally and sends back a written assessment within 48 hours: candidate or not, what's recommended, what it'd cost, what the timeline is.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/contact/book-consultation" className="btn btn--ghost">Book a Free Zoom <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
