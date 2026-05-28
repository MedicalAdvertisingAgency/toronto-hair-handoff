import type { Metadata } from "next";
import { PatientStoryPage } from "@/components/page/PatientStoryPage";

export const metadata: Metadata = {
  title: { absolute: "10-Year Hair Transplant Follow-Up | Long-Term FUE Results | Dr. Robert Jones, Toronto" },
  description:
    "10-year follow-up review from a Dr. Robert Jones FUE patient. The single best indicator of long-term hair transplant durability. (905) 236-1048.",
  alternates: { canonical: "/results/stories/long-term-10-year-followup" },
  openGraph: {
    title: "Long-Term Patient: 10 Years Post-FUE with Dr. Robert Jones",
    description:
      "An FUE patient's review nearly a decade after surgery. Result durability is the metric that matters.",
    url: "/results/stories/long-term-10-year-followup",
    type: "article",
  },
};

export default function LongTermFollowUpStoryPage() {
  return (
    <PatientStoryPage
      patient="Anonymous RateMDs reviewer"
      era="Procedure circa 2014–2015 · Review published in the long-term follow-up window"
      procedure="FUE Hair Transplant"
      primarySourceLabel="RateMDs: Dr. Robert Jones profile"
      primarySourceUrl="https://www.ratemds.com/doctor-ratings/3352151/Dr-Robert-Jones-Oakville-ON.html"
      heroEyebrow="Long-Term Follow-Up"
      heroHeadline="Ten years."
      heroItalicTail="Still natural."
      lead={<>One of the most-asked questions about hair restoration is also the hardest to answer in marketing copy: does the result actually hold? This case is one of the cleanest answers in the public record, a patient documenting the outcome a decade post-procedure.</>}
      story={
        <>
          <p>Hair restoration is sold on before-and-after photos at month 12. What patients actually want to know is whether the result still looks the same at year 5, year 10, year 20. The honest answer is &ldquo;yes if the donor was harvested correctly and the patient maintained the surrounding native hair.&rdquo; The only meaningful proof is long-term follow-up cases that publish their results well after the marketing window.</p>
          <p>This RateMDs review is one such case. Posted by an anonymous reviewer about ten years after his procedure with Dr. Jones, it covers the part of restoration most clinics avoid mentioning publicly: the long-term durability of the work, the integration with surrounding native hair, and whether anybody can tell the difference at all.</p>
          <p>The honest read across Dr. Jones&rsquo;s 25-year archive is that his long-term results hold consistently when patients pair surgical work with medical maintenance therapy (typically finasteride). Without medical maintenance, transplanted hair stays but the surrounding native hair recedes, eventually producing an obvious result floating in a thinning frame. This patient&rsquo;s 10-year outcome is consistent with the with-maintenance pattern.</p>
        </>
      }
      quotes={[
        {
          text: "I am almost 10 years removed from the procedure and it still looks good and natural. He does one strand at a time just like your real hair with high density, so nobody could ever know you even have the procedure.",
          attribution: "RateMDs · 10-year post-op review",
          sourceUrl: "https://www.ratemds.com/doctor-ratings/3352151/Dr-Robert-Jones-Oakville-ON.html",
          sourceLabel: "Read the full review on RateMDs",
        },
      ]}
      clinicalContext={
        <>
          <p><strong>Why long-term follow-up is the metric that matters.</strong> Most hair-restoration before-and-after photos are taken at the 12-month mark, the point at which the transplanted hair has fully grown in but the surrounding native hair has typically not noticeably progressed in its loss pattern. The harder question is what happens in years 3, 5, 10, and 20 as the patient ages.</p>
          <p><strong>What predicts durability.</strong> Three factors. First, the technical quality of the donor harvest: over-harvested donor areas eventually thin and reveal the work. Second, the hairline design: too low or too straight reads as obvious as a patient ages. Third, ongoing medical therapy to preserve the surrounding native hair so the result stays integrated. This patient&rsquo;s description of &ldquo;nobody could ever know you even have the procedure&rdquo; is consistent with all three factors having been managed correctly.</p>
          <p><strong>What this case demonstrates for prospective patients.</strong> Ten years of stable, natural-looking results documented publicly is the kind of evidence patients should weigh more heavily than 12-month before-and-after photos. The fact that this review exists at all, and that the patient took the time to update RateMDs a decade after the procedure, is more useful as social proof than any commissioned marketing material.</p>
          <p><strong>Pair with maintenance.</strong> Read our pages on <a href="/non-surgical/finasteride" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>finasteride</a> and the <a href="/patients/long-term-care" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>long-term care framework</a> for the medical-therapy side of the durability equation.</p>
        </>
      }
    />
  );
}
