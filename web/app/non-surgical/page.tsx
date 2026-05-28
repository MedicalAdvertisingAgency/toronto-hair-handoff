import type { Metadata } from "next";
import { HubPage } from "@/components/page/HubPage";

export const metadata: Metadata = {
  title: { absolute: "Non-Surgical Hair Loss Treatment Toronto | PRP, Finasteride, Exosomes | Dr. Robert Jones" },
  description:
    "Non-surgical hair loss treatment in Toronto: finasteride, minoxidil, PRP, exosomes, LLLT, and combined regenerative protocol. Dr. Robert Jones. (905) 236-1048.",
  alternates: { canonical: "/non-surgical" },
};

export default function NonSurgicalHub() {
  return (
    <HubPage
      heroImg="/non-surgical-prp/hero.jpg"
      heroPos="center 30%"
      figureNum="Non-Surgical"
      eyebrow="Medical & Regenerative"
      headline="Surgery isn't"
      italicTail="always the answer."
      lead="For early-stage loss, for patients who can't or won't have surgery, and for long-term result preservation alongside surgery: non-surgical options matter. The honest framework for what works, what's overhyped, and what fits your case."
      groups={[
        {
          label: "Pharmaceutical",
          intro: <p>The two best-studied medical therapies. Decades of clinical evidence. Real side-effect profiles, plainly described.</p>,
          links: [
            { href: "/non-surgical/finasteride", title: "Finasteride", desc: "Blocks DHT. Most-studied oral medication for male pattern hair loss. The maintenance therapy that turns surgical results into lifetime results.", badge: "Most Evidence" },
            { href: "/non-surgical/minoxidil", title: "Minoxidil", desc: "Increases blood flow, prolongs growth phase. Topical or oral. Works alongside finasteride or independently.", badge: "Adjunct" },
          ],
        },
        {
          label: "Regenerative",
          intro: <p>Treatments that stimulate dormant follicles. Real science behind some, hype behind others. We adopt cautiously and disclose evidence honestly.</p>,
          links: [
            { href: "/non-surgical/prp", title: "PRP for Hair", desc: "Platelet-rich plasma: modest evidence, real but limited. Works in early-stage candidates; doesn't regrow advanced loss.", badge: "Modest" },
            { href: "/non-surgical/exosomes", title: "Exosomes", desc: "Stem-cell-derived signalling molecules. Encouraging early evidence, real regulatory questions. Cautious adoption.", badge: "Emerging" },
            { href: "/non-surgical/low-level-laser-therapy", title: "Low-Level Laser Therapy", desc: "Red-light therapy through a wearable cap. Modest evidence, low burden. Best as an adjunct to other treatments.", badge: "At-Home" },
          ],
        },
        {
          label: "Cosmetic Density",
          intro: <p>Solutions that create the appearance of density without surgical grafts.</p>,
          links: [
            { href: "/non-surgical/scalp-micropigmentation", title: "Scalp Micropigmentation", desc: "Tattoo-style pigment that mimics stubble or hair density. For advanced loss, scar camouflage, or post-transplant density enhancement.", badge: "Pigment" },
          ],
        },
      ]}
    />
  );
}
