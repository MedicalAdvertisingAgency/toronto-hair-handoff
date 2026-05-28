import type { Metadata } from "next";
import { HubPage } from "@/components/page/HubPage";

export const metadata: Metadata = {
  title: { absolute: "Hair Loss Resources | Norwood Tool, Graft Calculator, Candidacy Quiz | Toronto.Hair" },
  description:
    "Hair loss self-assessment tools, plain-English education articles, glossary, and Dr. Robert Jones's published research. Free tools. Free consult: (905) 236-1048.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesHub() {
  return (
    <HubPage
      heroImg="/candidate/hero.jpg"
      heroPos="center 30%"
      figureNum="Resources"
      eyebrow="The Library"
      headline="Plain-language"
      italicTail="education."
      lead="Self-assessment tools, plain-language education articles, the verifiable record. The encyclopedia of hair restoration, written, reviewed, and maintained by Dr. Jones."
      groups={[
        {
          label: "Tools",
          intro: <p>Quick interactive references for self-assessment. None replace a proper consultation, but they help you arrive at one with the right framework.</p>,
          links: [
            { href: "/hair-loss/male-pattern-baldness/norwood-scale-explained", title: "The Norwood Scale", desc: "Tap your closest stage and read what it means clinically.", badge: "Self-Assessment" },
            { href: "/hair-loss/female-pattern-hair-loss/ludwig-scale-explained", title: "The Ludwig Scale", desc: "The female pattern equivalent: three stages from mild to severe.", badge: "Self-Assessment" },
            { href: "/hair-loss/am-i-a-candidate", title: "Am I a Candidate?", desc: "Eight questions Dr. Jones works through in every consultation.", badge: "Framework" },
          ],
        },
        {
          label: "Education",
          links: [
            { href: "/hair-loss/dht-and-hair-loss", title: "DHT & Hair Loss", desc: "The hormone behind pattern baldness, plainly explained.", badge: "Biology" },
            { href: "/hair-loss/3-cycles-of-hair-growth", title: "Three Cycles of Hair Growth", desc: "Anagen, catagen, telogen: why post-op shed is normal and medications take months.", badge: "Biology" },
            { href: "/hair-loss/causes/androgenetic-alopecia", title: "Androgenetic Alopecia", desc: "The most common cause. Genetic, hormonal, predictable in pattern.", badge: "Causes" },
            { href: "/hair-loss/causes/telogen-effluvium", title: "Telogen Effluvium", desc: "Stress-driven, illness-driven shedding. Almost always temporary.", badge: "Causes" },
            { href: "/hair-loss/causes/postpartum-hair-loss", title: "Postpartum Hair Loss", desc: "Normal hormonal shed. Almost always reverses within a year.", badge: "Causes" },
          ],
        },
        {
          label: "The Record",
          links: [
            { href: "/why-toronto-hair/credentials", title: "Credentials & Publications", desc: "PubMed-indexed work, public registers, and the verifiable record.", badge: "Verifiable" },
            { href: "/results", title: "Results: Where the Cases Live", desc: "RealSelf, RateMDs. Third-party hosted, patient-uploaded, independently verified.", badge: "Cases" },
            { href: "/results/reviews", title: "All Reviews: 500+ Across Platforms", desc: "RateMDs (234), Birdeye (256), Google (~106), RealSelf (~35). The negatives included.", badge: "Reviews" },
          ],
        },
        {
          label: "External Authorities",
          intro: <p>If you want to read the field, not the marketing. Medical societies, NIH/PubMed papers, regulators, and patient nonprofits: none of them us, none of them competing clinics.</p>,
          links: [
            { href: "/resources/expert-references", title: "Expert References (55+ Outbound Sources)", desc: "Curated authoritative references covering every angle of hair loss research and care.", badge: "External" },
          ],
        },
      ]}
    />
  );
}
