import type { Metadata } from "next";
import { HubPage } from "@/components/page/HubPage";

export const metadata: Metadata = {
  title: { absolute: "Toronto Hair Transplant Patient Stories | Real Cases | Dr. Robert Jones" },
  description:
    "Verbatim hair transplant patient stories from Dr. Robert Jones's 25-year archive: 10-year follow-up, female restoration cases, with primary sources. (905) 236-1048.",
  alternates: { canonical: "/results/stories" },
};

export default function StoriesHubPage() {
  return (
    <HubPage
      heroImg="/jones-technique/hero.jpg"
      heroPos="center 35%"
      figureNum="Patient Stories"
      eyebrow="In Their Own Words"
      headline="Real cases."
      italicTail="Cited sources."
      lead="Patient stories from Dr. Robert Jones&rsquo;s 25+ years of practice: verbatim quotes from the public-record case archive on RealSelf and RateMDs. Each story links to its primary source so you can read the full review unedited."
      groups={[
        {
          label: "Featured Stories",
          intro: <p>Each story below excerpts a real, third-party-platform-published case. We don&rsquo;t republish full reviews. We excerpt and link, so you read the patient&rsquo;s own words on the platform that hosts them. No curation by us.</p>,
          links: [
            {
              href: "/results/stories/long-term-10-year-followup",
              title: "Long-Term Patient: 10 Years Post-FUE",
              desc: "RateMDs review from a patient nearly a decade after his procedure. The single most useful indicator of result durability.",
              badge: "RateMDs",
            },
            {
              href: "/results/stories/female-patient-no-longer-needs-wig",
              title: "Female Patient: From Wig to Restoration",
              desc: "RateMDs review from a female patient who&rsquo;d worn a wig since 2012 and had enough density after two sessions to retire it.",
              badge: "RateMDs",
            },
          ],
        },
        {
          label: "More Stories",
          intro: <p>Where to read the rest of the public-record case archive:</p>,
          links: [
            { href: "/results/reviews", title: "All Reviews: 631+ Across Platforms", desc: "RateMDs (234), Birdeye (256), Google (~106), RealSelf (~35). The negatives included.", badge: "Reviews" },
            { href: "/results", title: "Results Hub", desc: "Where the verifiable case archive lives.", badge: "Hub" },
          ],
        },
      ]}
    />
  );
}
