import type { Metadata } from "next";
import { JourneyStagePage } from "@/components/page/JourneyStagePage";

export const metadata: Metadata = {
  title: { absolute: "Stage 2: Finding Your Hair Loss Solution | FUE, FUT, Non-Surgical | Toronto.Hair" },
  description:
    "Matching the right hair loss treatment to your case: FUE, FUT, finasteride, PRP. The framework by Dr. Robert Jones. Call (905) 236-1048.",
  alternates: { canonical: "/patients/your-journey/stage-2-finding-your-solution" },
};

export default function Stage2Page() {
  return (
    <JourneyStagePage
      stage={2}
      heroImg="/stage-2/hero.jpg"
      heroPos="center 25%"
      title="Surgical."
      italicTail="Non-surgical. Both."
      lead="Once you know it&rsquo;s pattern hair loss, the next question is what to do about it. The honest framework: medical therapy first for early stages, surgery for established patterns, both together for long-term preservation."
      chapters={[
        {
          label: "Medical First, Almost Always",
          title: "If you're early.",
          italicTail: "Medication is the answer.",
          paragraphs: [
            <>For Norwood I–II men and Ludwig I women, the right first step is almost always <a href="/non-surgical/finasteride" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>finasteride</a> (men) and/or <a href="/non-surgical/minoxidil" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>minoxidil</a> (everyone). They preserve what you have, sometimes regrow what was recently lost, and stabilise the pattern.</>,
            <>Surgery on early-stage loss often produces a result that recedes around the transplanted hair within a few years. The surrounding native hair keeps falling because nothing was done to slow it. Medical therapy first; surgery later, when the pattern is stable and worth restoring.</>,
          ],
        },
        {
          label: "When Surgery Fits",
          title: "Stable pattern.",
          italicTail: "Adequate donor.",
          paragraphs: [
            <>Surgical candidacy looks like this: pattern has stabilised over at least 12 months (typically through documented finasteride use or simple observation), donor density at the back of the head is intact, and what you&rsquo;ve lost has been replaced with bare skin or fully miniaturised hair (not still-active follicles).</>,
            <>The two surgical techniques: <a href="/procedures/fue-hair-transplant" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>FUE</a> (no linear scar, slower per-graft to harvest, ideal if you ever wear hair short) and <a href="/procedures/fut-hair-transplant" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>FUT</a> (linear scar hidden by half-inch hair, faster per-graft to harvest, ideal if you consistently wear hair at medium length or longer). For the side-by-side, see <a href="/procedures/fue-vs-fut" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>FUE vs FUT</a>. The right choice depends on your hair length preferences, donor supply, and what you actually want to walk away with.</>,
          ],
          background: "dark",
        },
        {
          label: "Combined Approach",
          title: "Both, together.",
          italicTail: "For most patients.",
          paragraphs: [
            <>The strongest long-term result combines surgery + medical therapy. Surgery moves DHT-resistant follicles to the recipient area; medical therapy preserves the surrounding native hair so the result integrates and stays integrated as you age.</>,
            <>Without medical therapy, the transplanted hair stays but the surrounding native hair recedes around it, eventually producing an obvious result floating in a thinning frame. With medical therapy, the native hair is preserved and the result holds for decades.</>,
            <>You don&rsquo;t have to commit to medical therapy to be a surgical candidate. But you should know it&rsquo;s the difference between a 10-year and a lifetime result.</>,
          ],
        },
      ]}
      prev={{ href: "/patients/your-journey/stage-1-understanding-hair-loss", label: "Stage 1: Understanding Hair Loss" }}
      next={{ href: "/patients/your-journey/stage-3-choosing-a-doctor", label: "Stage 3: Choosing a Doctor" }}
    />
  );
}
