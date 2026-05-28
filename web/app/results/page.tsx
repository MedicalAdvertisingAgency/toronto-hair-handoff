import type { Metadata } from "next";
import { HubPage } from "@/components/page/HubPage";

export const metadata: Metadata = {
  title: { absolute: "Toronto Hair Transplant Results & Reviews | Dr. Robert Jones | 631+ Verified Reviews at 4.6/5" },
  description:
    "Verified hair transplant results in Toronto: 631+ third-party reviews at 4.6/5 across RateMDs, RealSelf, Birdeye, Google. Patient stories. (905) 236-1048.",
  alternates: { canonical: "/results" },
};

export default function ResultsHub() {
  return (
    <HubPage
      heroImg="/jones-technique/hero.jpg"
      heroPos="center 35%"
      figureNum="Results"
      eyebrow="Verified, Third-Party Hosted"
      headline="Where the work"
      italicTail="actually lives."
      lead="Our on-site gallery is being rebuilt with patient consent, case by case. Until then, and as the deepest archive long-term, Dr. Jones's work lives on RealSelf and RateMDs. Third-party hosted, patient-uploaded, independently verified. None of it controlled by us."
      intro={
        <>
          <p><strong>Why third-party hosting matters.</strong> Photos and reviews on a clinic's own website can be edited, curated, or fabricated. Photos and reviews on RealSelf or RateMDs are uploaded by patients themselves, hosted on platforms outside our control, and verifiable independently. They are the strongest possible signal of what actually happens at the clinic.</p>
          <p>The links below all open external sites. They&rsquo;re your check on us, not our marketing material.</p>
        </>
      }
      groups={[
        {
          label: "RealSelf",
          intro: <p>The most extensive case-work record. 146 photos, 36 reviews averaging 4.8 / 5, 201 patient questions answered personally by Dr. Jones.</p>,
          links: [
            { href: "https://www.realself.com/dr/robert-jones-oakville-on", title: "Full RealSelf Profile", desc: "146 photos · 36 reviews · 4.8/5 · 201 Q&A · 100% five-star ratings", badge: "Profile", external: true },
            { href: "https://www.realself.com/dr/robert-jones-oakville-on#photos-849", title: "Hair Transplant Cases", desc: "120 before-and-after photographs filed under Hair Transplant on RealSelf.", badge: "120 photos", external: true },
            { href: "https://www.realself.com/dr/robert-jones-oakville-on#photos-1494008", title: "FUE-Specific Cases", desc: "23 before-and-after photographs filed under FUE specifically.", badge: "23 photos", external: true },
            { href: "https://www.realself.com/dr/robert-jones-oakville-on#reviews", title: "RealSelf Reviews", desc: "All 36 patient reviews, averaging 4.8 / 5 with 100% five-star ratings.", badge: "36 reviews", external: true },
          ],
        },
        {
          label: "Patient Stories: In Their Own Words",
          intro: <p>Long-form individual cases: the 10-year follow-up patient, the female patient who retired her wig.</p>,
          links: [
            { href: "/results/stories", title: "All Patient Stories", desc: "Verbatim quotes from RealSelf and RateMDs. Every story links to its primary source.", badge: "Hub" },
            { href: "/results/stories/long-term-10-year-followup", title: "Long-Term Patient: 10 Years Post-FUE", desc: "RateMDs review nearly a decade after surgery. The metric that matters for durability.", badge: "RateMDs" },
            { href: "/results/stories/female-patient-no-longer-needs-wig", title: "Female Patient: From Wig to Restoration", desc: "Retired a wig she'd worn since 2012 after two restoration sessions.", badge: "RateMDs" },
          ],
        },
        {
          label: "Other Verified Sources",
          links: [
            { href: "/results/reviews", title: "Aggregated Reviews: 631+ across platforms", desc: "RateMDs (234 · 4.6/5), Birdeye (256), Google (~106), RealSelf (~35). The negatives included, with linked sources.", badge: "Aggregated" },
            { href: "https://www.ratemds.com/doctor-ratings/3352151/Dr-Robert-Jones-Oakville-ON.html/", title: "RateMDs Profile", desc: "4.6 / 5 patient rating on Canada's largest physician review platform. 234 reviews.", badge: "234 reviews", external: true },
            { href: "/why-toronto-hair/press", title: "Press & Media", desc: "22 sourced press citations including the Gemini Award-winning Skin Deep television series, CTV Your Morning, TSN OverDrive.", badge: "Press" },
            { href: "/why-toronto-hair/credentials", title: "Published Research", desc: "PubMed-indexed peer-reviewed work: the 2008 body hair transplant paper in Dermatologic Surgery.", badge: "PubMed" },
          ],
        },
      ]}
    />
  );
}
