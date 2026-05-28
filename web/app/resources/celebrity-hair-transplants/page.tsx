import type { Metadata } from "next";
import { HubPage } from "@/components/page/HubPage";

export const metadata: Metadata = {
  title: { absolute: "Celebrity Hair Transplants Analyzed | Expert Visual Analysis by Dr. Robert Jones, Toronto" },
  description:
    "Expert analysis of celebrity hair transplants by Dr. Robert Jones, ABHRS Diplomate. Visual evidence, techniques used, estimated grafts. (905) 236-1048.",
  alternates: { canonical: "/resources/celebrity-hair-transplants" },
};

const celebrities = [
  { slug: "wayne-rooney", name: "Wayne Rooney", note: "Confirmed FUT in 2011 via Twitter, refined 2013. Gold-standard public-record case." },
  { slug: "drake", name: "Drake", note: "Confirmed COVID-related telogen effluvium, IG comment, Aug 2021" },
  { slug: "joe-rogan", name: "Joe Rogan", note: "Self-disclosed three FUT procedures with regret about the donor scar (JRE podcast)" },
  { slug: "andre-agassi", name: "Andre Agassi", note: "Acknowledged hairpiece use in his 2009 autobiography Open" },
  { slug: "matthew-mcconaughey", name: "Matthew McConaughey", note: "Publicly DENIED transplant; attributes regrowth to Regenix product line" },
  { slug: "john-travolta", name: "John Travolta", note: "Publicly debuted shaved head January 2019 (with daughter Ella, GMA)" },
  { slug: "jude-law", name: "Jude Law", note: "Embraces his receding hairline rather than restoring (Men's Journal)" },
  { slug: "jeff-bezos", name: "Jeff Bezos", note: "Natural donor-zone regrowth visible July 2025 (Sun Valley appearance)" },
  { slug: "the-weeknd", name: "The Weeknd", note: "Album-cycle styling changes, clarified as deliberate, not restoration" },
  { slug: "tyra-banks", name: "Tyra Banks", note: "Confirmed stress-induced alopecia in 2011 WSJ interview" },
  { slug: "ariana-grande", name: "Ariana Grande", note: "Acknowledged traction alopecia from extensions and bleaching" },
  { slug: "keira-knightley", name: "Keira Knightley", note: "Acknowledged 5+ years of wig use due to chemical-processing damage (TIME)" },
  { slug: "naomi-campbell", name: "Naomi Campbell", note: "Acknowledged traction alopecia from braids/weaves over modeling career" },
  { slug: "jada-pinkett-smith", name: "Jada Pinkett Smith", note: "Public alopecia areata diagnosis, disclosed 2018 on Red Table Talk" },
  { slug: "cristiano-ronaldo", name: "Cristiano Ronaldo", note: "Co-founder/major investor in Insparya hair-restoration clinic chain" },
  { slug: "mo-salah", name: "Mo Salah", note: "July 2024 buzz cut + visible donor shedding (Liverpool.com)" },
  { slug: "daniel-craig", name: "Daniel Craig", note: "Style-press hairpiece speculation across Bond cycle 2006–2021" },
  { slug: "nicolas-cage", name: "Nicolas Cage", note: "Deliberately appeared balding for 2023's Dream Scenario role" },
];

export default function CelebrityHubPage() {
  return (
    <HubPage
      heroImg="/jones-technique/hero.jpg"
      heroPos="center 35%"
      figureNum="Resources"
      eyebrow="Celebrity Hair Transplants"
      headline="Public figures."
      italicTail="Cited record."
      lead="Public-record analysis of figures who have themselves disclosed hair work, or where credible mainstream press has covered it. We don&rsquo;t speculate without a source. Each profile lists what was actually said, by whom, and links to the original publication."
      intro={
        <>
          <p><strong>Filtered for sourcing:</strong> we removed every entry where the analysis amounts to forum chatter or clinic-blog speculation. What remains: cases where the subject themselves confirmed work (Rooney, Rogan, Agassi, Travolta), denied it (McConaughey), or where mainstream press has documented the relevant facts (Drake / Bezos / Salah / Knightley / Banks / Grande / Pinkett Smith). Plus a small set of "deliberately chose not to restore" cases (Jude Law, the Weeknd as styling-only, Daniel Craig as hairpiece-rumor) for educational completeness.</p>
          <p>For your own case, the only way to know what&rsquo;s achievable is a direct consultation. Send photos and Dr. Jones reviews personally.</p>
        </>
      }
      groups={[
        {
          label: "Sourced Public-Figure Analysis",
          intro: <p>{celebrities.length} cases with citable public-record sourcing. Each links to a profile with the actual disclosure status, technique read, and external citations to where the case was documented.</p>,
          links: celebrities.map((c) => ({
            href: `/resources/celebrity-hair-transplants/${c.slug}`,
            title: c.name,
            desc: c.note,
            badge: "Analysis",
          })),
        },
      ]}
    />
  );
}
