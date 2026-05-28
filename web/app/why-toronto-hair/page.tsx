import type { Metadata } from "next";
import { HubPage } from "@/components/page/HubPage";

export const metadata: Metadata = {
  title: { absolute: "Why Toronto.Hair | Dr. Robert Jones | 25 Years, 6,000+ Procedures, World's First Large-Session FUE" },
  description:
    "Founded by Dr. Robert Jones, ABHRS Diplomate and ISHRS Fellow who performed the world's first large-session FUE in 2003. 6,000+ procedures. (905) 236-1048.",
  alternates: { canonical: "/why-toronto-hair" },
};

export default function WhyHub() {
  return (
    <HubPage
      heroImg="/jones-technique/hero.jpg"
      heroPos="center 35%"
      figureNum="Why Toronto.Hair"
      eyebrow="On the Record"
      headline="Twenty-five years."
      italicTail="Verifiable."
      lead="Dr. Robert Jones is back in private practice. The record, the methodology, the credentials, and the team. In plain language, with public registers backing every claim."
      groups={[
        {
          label: "The Story",
          links: [
            { href: "/why-toronto-hair/founding-story", title: "The Founding Story", desc: "Twenty-five years of FUE pioneering, the partnership era, the hiatus, and the return. Including the parts most clinics wouldn't tell you.", badge: "Long Read" },
            { href: "/why-toronto-hair/the-jones-technique", title: "The Jones Technique", desc: "The methodology that defines our practice: hairline design, large-session FUE, surgeon-led oversight, donor preservation.", badge: "Methodology" },
          ],
        },
        {
          label: "The People",
          links: [
            { href: "/why-toronto-hair/medical-director", title: "Dr. Robert Jones", desc: "Founding medical director. ABHRS Diplomate, ISHRS Fellow. 25+ years, 6,000+ procedures. Personally leads every case.", badge: "Surgeon" },
            { href: "/why-toronto-hair/our-team", title: "Our Team", desc: "Surgeon-led, end to end. The clinical team built to support precision, not throughput.", badge: "Clinic" },
            { href: "/why-toronto-hair/training", title: "Surgeons We've Trained", desc: "100+ physicians, five continents. A methodology that's been pressure-tested and replicated.", badge: "Globally" },
          ],
        },
        {
          label: "The Record",
          links: [
            { href: "/why-toronto-hair/credentials", title: "Credentials", desc: "Boards, fellowships, peer-reviewed work. Publicly verifiable on PubMed, CPSO, ISHRS, RealSelf, RateMDs.", badge: "Verifiable" },
            { href: "/why-toronto-hair/press", title: "Press & Media", desc: "TSN OverDrive, Skin Deep TV, podcast appearances. Two decades of public-record commentary.", badge: "Public" },
            { href: "/locations/oakville-flagship", title: "The Oakville Clinic", desc: "Where the work happens. 30 minutes from Pearson, 30 minutes from downtown Toronto. The flagship.", badge: "HQ" },
          ],
        },
      ]}
    />
  );
}
