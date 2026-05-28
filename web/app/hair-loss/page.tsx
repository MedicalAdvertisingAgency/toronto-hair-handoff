import type { Metadata } from "next";
import { HubPage } from "@/components/page/HubPage";

export const metadata: Metadata = {
  title: { absolute: "Hair Loss Toronto | Patterns, Causes, Candidacy Framework | Dr. Robert Jones, ABHRS Diplomate" },
  description:
    "Plain-English hair loss education: male and female patterns, causes, Norwood and Ludwig scales, candidacy. Reviewed by Dr. Robert Jones. Free consult: (905) 236-1048.",
  alternates: { canonical: "/hair-loss" },
};

export default function HairLossHub() {
  return (
    <HubPage
      heroImg="/candidate/hero.jpg"
      heroPos="center 30%"
      figureNum="Hair Loss"
      eyebrow="The Encyclopedia"
      headline="What's actually"
      italicTail="happening."
      lead="Pattern hair loss, autoimmune patches, postpartum shedding, hormonal changes. They look similar at first but the treatment paths diverge. Below: the framework for understanding what's happening before deciding what to do about it."
      groups={[
        {
          label: "By Pattern",
          links: [
            { href: "/hair-loss/male-pattern-baldness/norwood-scale-explained", title: "The Norwood Scale", desc: "Seven stages of male pattern hair loss: what each looks like, what it means clinically, what treatments fit.", badge: "Men" },
            { href: "/hair-loss/female-pattern-hair-loss/ludwig-scale-explained", title: "The Ludwig Scale", desc: "Three stages of female pattern hair loss: diffuse thinning, preserved frontal hairline, female-specific framework.", badge: "Women" },
            { href: "/hair-loss/dht-and-hair-loss", title: "DHT & Hair Loss", desc: "The hormone behind pattern baldness. Why finasteride works, why donor hair lasts forever.", badge: "Biology" },
            { href: "/hair-loss/3-cycles-of-hair-growth", title: "The Three Growth Cycles", desc: "Anagen, catagen, telogen. Why post-op shed is normal. Why medications take months.", badge: "Biology" },
          ],
        },
        {
          label: "By Cause",
          intro: <p>Pattern loss is the most common but not the only cause. Telling them apart matters because the treatments are different, sometimes radically so.</p>,
          links: [
            { href: "/hair-loss/causes/androgenetic-alopecia", title: "Androgenetic Alopecia", desc: "The most common cause: genetic, hormonal, predictable in pattern. Treatable in stages.", badge: "Most Common" },
            { href: "/hair-loss/causes/alopecia-areata", title: "Alopecia Areata", desc: "Autoimmune patches that often regrow on their own. Surgery only after stable.", badge: "Autoimmune" },
            { href: "/hair-loss/causes/telogen-effluvium", title: "Telogen Effluvium", desc: "Stress-driven, illness-driven, or hormone-driven shedding. Almost always temporary.", badge: "Reversible" },
            { href: "/hair-loss/causes/postpartum-hair-loss", title: "Postpartum Hair Loss", desc: "Hair shedding 3–6 months after birth. Normal, almost always reverses within a year.", badge: "Hormonal" },
            { href: "/hair-loss/causes/menopause-hair-loss", title: "Menopause Hair Loss", desc: "Hormonal changes during perimenopause and menopause. Real, treatable, sometimes reversible.", badge: "Hormonal" },
          ],
        },
        {
          label: "Self-Assessment",
          links: [
            { href: "/hair-loss/am-i-a-candidate", title: "Am I a Candidate?", desc: "Eight honest questions Dr. Jones works through in every consultation. Reading them won't replace a consultation, but it'll tell you whether you're roughly in the candidate zone.", badge: "Framework" },
          ],
        },
      ]}
    />
  );
}
