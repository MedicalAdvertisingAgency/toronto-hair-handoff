import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Body Hair Transplant Toronto | Beard or Chest as Donor | Dr. Robert Jones, Pioneered 2008" },
  description:
    "Body hair transplant in Toronto using beard or chest as donor when scalp supply is insufficient. Pioneered by Dr. Robert Jones (2008 paper). Call (905) 236-1048.",
  alternates: { canonical: "/procedures/fue-hair-transplant/body-hair-transplant" },
};

export default function BodyHairPage() {
  return (
    <>
      <PageHero
        backgroundImage="/body-hair/hero.jpg"
        backgroundPosition="center 30%"
        figureNum="FUE Variant"
        figureLabel="Advanced"
        eyebrow="Body Hair Transplant"
        headline="When scalp"
        italicTail="isn't enough."
        lead="For patients with depleted scalp donor (from prior surgery, advanced loss, or genetically thin donor), beard or chest hair can supplement the harvest. Pioneered by Dr. Jones in his 2008 paper, now standard practice for advanced repair cases."
        metaRight={<><>Pioneered by <strong>Dr. Robert Jones</strong>, 2008</><br />For depleted-donor cases</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>The 2008 Paper</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Body hair, <em>scalp donor.</em></h2>
          <div className="fs-editorial">
            <p>In 2008, Dr. Jones published the sole-author paper{" "}<em>&ldquo;Body hair transplant into wide donor scar&rdquo;</em> in <em>Dermatologic Surgery</em>, demonstrating that beard and chest hair could be successfully transplanted to scalp recipient sites in patients with depleted scalp donor supply. The technique he documented in that paper is now standard practice across the field.</p>
            <p>The biology: beard and chest follicles are not DHT-resistant in the same way as scalp donor at the back of the head, but in their new scalp environment, they continue producing hair indefinitely. The transplanted hair takes on some scalp-hair characteristics over the first year (slightly finer, slightly more cycling), but it grows for life.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>When It's Used</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Specific cases. <em>Specific reasons.</em></h2>
          <div className="fs-editorial">
            <p><strong>Repair cases with prior over-harvested scalp donor.</strong> When a previous surgeon depleted the back-of-head donor, body hair can supplement what&rsquo;s available for repair work.</p>
            <p><strong>Norwood VI–VII patients with naturally thin scalp donor.</strong> When pattern loss is severe and scalp donor density is also genetically low, body hair can deliver the additional grafts needed for meaningful coverage.</p>
            <p><strong>Wide donor scars from old strip surgery.</strong> Beard or chest hair can be transplanted into the linear scar to camouflage it, making the scar invisible at any hair length.</p>
            <p>Body hair is rarely the primary donor in first-time surgery. It&rsquo;s a second-line resource for cases where scalp donor alone can&rsquo;t deliver the result the patient wants.</p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>What to Expect</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Slightly different. <em>Permanent.</em></h2>
          <div className="fs-editorial">
            <p>The procedure is more time-intensive than standard scalp FUE because beard/chest follicle extraction is technically harder. Recovery in the donor area (face/chest) is straightforward: small pinpoint scars that heal nearly invisibly.</p>
            <p>The transplanted hair grows at body-hair pace initially, then gradually adopts a more scalp-like cycle. Trim as needed; the transplanted body hair grows continuously rather than reaching a fixed length, so trimming is the main maintenance.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>For complex cases</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>If you&rsquo;ve been told elsewhere that you&rsquo;re not a candidate because of donor depletion, send photos. Dr. Jones reviews repair and depleted-donor cases personally.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/procedures/repair-and-revision" className="btn btn--ghost">Repair & Revision <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
