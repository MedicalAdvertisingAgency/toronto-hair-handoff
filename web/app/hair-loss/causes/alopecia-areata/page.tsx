import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Alopecia Areata | Autoimmune Hair Loss | Dr. Robert Jones, Toronto Hair Transplant" },
  description:
    "Alopecia areata: autoimmune patches that often regrow. When to see a dermatologist, when transplant is appropriate. Dr. Robert Jones. (905) 236-1048.",
  alternates: { canonical: "/hair-loss/causes/alopecia-areata" },
};

export default function AlopeciaAreataPage() {
  return (
    <>
      <PageHero
        backgroundImage="/hairloss-male/hero.jpg"
        backgroundPosition="center 25%"
        figureNum="Causes"
        figureLabel="Autoimmune"
        eyebrow="Alopecia Areata"
        headline="Patches"
        italicTail="that often grow back."
        lead="An autoimmune condition where the immune system targets hair follicles, causing round patches of sudden hair loss. Most cases are self-limiting and the hair regrows. Some don't. That's where the honest conversation begins."
        metaRight={<><>Reviewed by <strong>Dr. Robert Jones</strong></><br />Affects ~2% of the population</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>What It Is</span><span className="line" /></div>
          <h2 className="fs-chapter-title">An autoimmune <em>misfire.</em></h2>
          <div className="fs-editorial">
            <p>Alopecia areata occurs when the immune system mistakenly attacks hair follicles, halting hair production in the affected area. The classic presentation: round, smooth, well-defined patches of sudden hair loss, typically on the scalp but possible anywhere on the body. The skin underneath looks normal: no scarring, no inflammation, no itch.</p>
            <p>The condition affects roughly 2% of the population at some point in their lives, often beginning in childhood or young adulthood. There&rsquo;s a genetic component, and a connection to other autoimmune conditions (thyroid, vitiligo, type 1 diabetes), but the precise trigger for any individual episode is usually unknown: sometimes stress, sometimes nothing identifiable.</p>
            <p>There are several variants: <strong>alopecia areata</strong> (patchy), <strong>alopecia totalis</strong> (entire scalp), and <strong>alopecia universalis</strong> (entire body including eyelashes and brows). The patchy form is by far the most common.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>What Happens Next</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Most cases <em>resolve on their own.</em></h2>
          <div className="fs-editorial">
            <p>About half of patchy cases regrow spontaneously within twelve months without treatment. The hair often grows back fine and white at first, then thickens and re-pigments over the following months. Some people experience a single episode and never another; some have recurring episodes throughout life.</p>
            <p>For active cases, dermatologists typically prescribe corticosteroid injections at the patches (effective at stimulating regrowth in localised cases), topical immunotherapy, or newer JAK-inhibitor medications for more extensive cases. Treatment decisions belong with a dermatologist; this is not surgical territory until the disease is clearly stable.</p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>When Transplant Fits</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Stable disease, <em>cosmetic concern.</em></h2>
          <div className="fs-editorial">
            <p>Hair transplant is not appropriate for active alopecia areata. The immune system that attacked the original follicles will attack transplanted ones too. <strong>The disease must be stable first.</strong> Stability typically means several years without new patches, no active inflammation, and a dermatology assessment confirming the disease is in long-term remission.</p>
            <p>For patients with stable, scar-pattern alopecia areata in cosmetically sensitive areas (eyebrows, hairline, beard), transplant can dramatically improve appearance. The transplanted follicles, being themselves DHT-resistant scalp hair, are not targeted in the same way as the original follicles, so the result is generally durable.</p>
            <p>If you&rsquo;re considering surgery for alopecia areata, the right first step is a dermatology assessment confirming long-term stability, then a photo consultation with us. We&rsquo;ll review the dermatology notes and your goals before recommending anything.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>For active disease, see dermatology first</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>If your alopecia areata is stable and you&rsquo;re considering cosmetic surgery, send photos and the dermatology summary. Dr. Jones reviews and sends back an honest read on whether transplant is appropriate.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/contact/book-consultation" className="btn btn--ghost">Book a Free Zoom <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
