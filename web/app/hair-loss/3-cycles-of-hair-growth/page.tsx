import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "3 Cycles of Hair Growth | Anagen, Catagen, Telogen | Dr. Robert Jones, Toronto" },
  description:
    "The three phases of hair growth: anagen, catagen, telogen. Why post-op shed is normal. Reviewed by Dr. Robert Jones, ABHRS Diplomate. (905) 236-1048.",
  alternates: { canonical: "/hair-loss/3-cycles-of-hair-growth" },
};

const phases = [
  { name: "Anagen", duration: "2–7 years", body: "The active growth phase. The follicle produces a new hair shaft continuously, growing it from the root upward at roughly 1cm per month. About 85–90% of your hair is in anagen at any given time. Genetic factors determine how long anagen lasts for each follicle, and therefore how long your hair can grow before it cycles out." },
  { name: "Catagen", duration: "2–3 weeks", body: "The transition phase. The follicle stops producing hair, the bulb detaches from the blood supply, and the follicle prepares to enter rest. About 1% of your hair is in catagen at any given time. Brief, biologically critical, mostly invisible." },
  { name: "Telogen", duration: "~3 months", body: "The resting phase. The follicle is dormant, the existing hair shaft is held in place but no new growth is happening. About 10–15% of your hair is in telogen at any given time. At the end of telogen, the existing hair is shed (often when a new anagen-phase hair pushes it out from below) and the cycle begins again." },
];

export default function HairCyclePage() {
  return (
    <>
      <PageHero
        backgroundImage="/hairloss-male/hero.jpg"
        backgroundPosition="center 25%"
        figureNum="Education"
        figureLabel="The Biology"
        eyebrow="Three Cycles of Hair Growth"
        headline="Anagen. Catagen."
        italicTail="Telogen."
        lead="Your hair doesn&rsquo;t grow continuously. It cycles through three distinct phases (active growth, brief transition, then rest), and shedding 50 to 100 hairs a day is the system working as designed. Understanding the cycle explains the &lsquo;shed&rsquo; phase of post-op recovery, why finasteride takes months to show effect, and why patience matters."
        metaRight={<><>Reviewed by <strong>Dr. Robert Jones</strong></><br />The biology, plainly</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>The Cycle</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Three phases. <em>Asynchronous.</em></h2>
          <div className="fs-editorial">
            <p>Each individual follicle on your scalp cycles through anagen, catagen, and telogen on its own clock, not synchronised with neighbours. At any given moment, the great majority of your follicles are growing, a small fraction are transitioning, and a modest fraction are resting. The asynchronous nature of the cycle is what gives you a continuous head of hair: you&rsquo;re always shedding old hairs and growing new ones, but never all at once.</p>
            <p>When a triggering event (illness, stress, postpartum hormonal shift) pushes a higher-than-normal percentage of follicles into telogen <em>simultaneously</em>, the synchronisation produces a sudden visible shed three months later. That&rsquo;s telogen effluvium. Normally, the cycle stays asynchronous and shedding stays invisible.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "780px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>The Three Phases</span><span className="line" /></div>
          <h2 className="fs-chapter-title">In detail.</h2>

          <div style={{ display: "grid", gap: "1.5rem", marginTop: "2.5rem" }}>
            {phases.map((p, i) => (
              <article key={p.name} style={{ padding: "1.75rem 2rem", background: "linear-gradient(180deg, rgba(28, 25, 22, 0.6) 0%, rgba(19, 17, 16, 0.6) 100%)", border: "1px solid rgba(212, 176, 105, 0.22)", borderRadius: "2px" }}>
                <div className="overline" style={{ marginBottom: "0.5rem", color: "var(--th-gold)" }}>Phase {i + 1} · {p.duration}</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.5rem, 2.5vw, 2rem)", fontWeight: 500, lineHeight: 1.2, marginBottom: "0.875rem", color: "var(--th-text-on-dark)" }}>{p.name}</h3>
                <p style={{ fontSize: "1.0625rem", lineHeight: 1.75, color: "var(--th-text-on-dark)", maxWidth: "62ch" }}>{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>Why It Matters</span><span className="line" /></div>
          <h2 className="fs-chapter-title">For surgery. <em>And for medication.</em></h2>
          <div className="fs-editorial">
            <p><strong>The post-op &ldquo;shed.&rdquo;</strong> When transplanted follicles are moved to the recipient site, the surgical trauma pushes them into telogen synchronously. Three weeks later, the transplanted hairs shed all at once. Patients see hair they paid for falling out and panic. <strong>The follicle is alive.</strong> It&rsquo;s entering a dormant phase before the new anagen cycle begins. New growth emerges around month four. Trust the cycle.</p>
            <p><strong>Why medication takes months.</strong> Finasteride and minoxidil don&rsquo;t produce visible change immediately. They modify the cycle: prolonging anagen, shortening telogen, gradually thickening miniaturised follicles. Because each follicle is on its own clock, the cumulative effect appears over 3–6 months as more follicles cycle through under the new hormonal/vascular environment.</p>
            <p><strong>Why &ldquo;more shedding&rdquo; on minoxidil is temporary.</strong> Some patients see <em>increased</em> shedding in the first weeks of minoxidil. That&rsquo;s the medication pushing dormant telogen follicles out so they can begin a new anagen cycle. Counter-intuitive but normal.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>The biology is on your side</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>Hair growth and recovery are slower than most patients expect. The result you see at month four isn&rsquo;t the result. It&rsquo;s month four. Trust the cycle.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/hair-loss/dht-and-hair-loss" className="btn btn--ghost">DHT explained <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
