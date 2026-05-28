import type { Metadata } from "next";
import { JourneyStagePage } from "@/components/page/JourneyStagePage";

export const metadata: Metadata = {
  title: { absolute: "Stage 6: Hair Transplant Recovery & Results | 12-18 Month Timeline | Toronto.Hair" },
  description:
    "Hair transplant recovery and results timeline: the shed, the silence, the early growth, the final result at 12-18 months. Dr. Robert Jones. (905) 236-1048.",
  alternates: { canonical: "/patients/your-journey/stage-6-recovery-and-results" },
};

export default function Stage6Page() {
  return (
    <JourneyStagePage
      stage={6}
      heroImg="/recovery-results/hero.jpg"
      heroPos="center 30%"
      title="Twelve months."
      italicTail="Day by day."
      lead="The procedure is one day. Recovery is twelve months. The patients who get the best results are the ones who trust the timeline and don&rsquo;t panic at the shed. Here&rsquo;s exactly what to expect."
      chapters={[
        {
          label: "Week One",
          title: "Healing.",
          italicTail: "And patience.",
          paragraphs: [
            <><strong>Day 1–3.</strong> Mild swelling around the forehead is normal and temporary. Donor area scabs over in pinpoint dots. Recipient area looks like tiny scabs at each implantation site. Most patients can resume desk work immediately.</>,
            <><strong>Day 7.</strong> Recipient-area scabs begin coming off naturally. Don&rsquo;t pick them; they release on their own as you wash. Hair styled normally over the donor area.</>,
            <><strong>Day 10–14.</strong> Most patients are presentable. Donor area looks like a freshly buzzed haircut. Sutures (FUT only) come out at this point.</>,
          ],
        },
        {
          label: "Weeks 3–8",
          title: "The shed.",
          italicTail: "Don't panic.",
          paragraphs: [
            <>Around weeks 3–6, the transplanted hairs shed. This is normal and expected. The hair shaft falls out, but the follicle is alive and dormant. <strong>The follicles are not lost.</strong> They&rsquo;re entering a resting phase before the new growth cycle begins.</>,
            <>This stage is psychologically the hardest part of recovery. You see hair you paid for falling out and the result looks worse than before surgery. Patients who Google this at 3am and panic call the clinic the next morning are extremely common. <strong>It&rsquo;s normal. The follicle is alive. New growth begins around month four.</strong></>,
            <>The patients who get the best long-term results are the ones who trust the timeline through this phase and don&rsquo;t try to undo what&rsquo;s happening with topicals, supplements, or unnecessary interventions.</>,
          ],
          background: "dark",
        },
        {
          label: "Month 4–12",
          title: "Growth.",
          italicTail: "Slowly, then suddenly.",
          paragraphs: [
            <><strong>Month 4.</strong> First new hairs emerge. They&rsquo;ll be fine and short at first. You&rsquo;ll see roughly 30–40% of the final density appearing.</>,
            <><strong>Month 6.</strong> Density builds steadily. You&rsquo;re at roughly 60–70% of final density. Hair styled normally. Most patients stop thinking about the procedure around this point.</>,
            <><strong>Month 9.</strong> 80–90% of final result. Density looks natural. Most patients say their hair feels like &ldquo;theirs&rdquo; at this point, not a transplant, just hair.</>,
            <><strong>Month 12.</strong> Final mature result. Hair styled however you want. Twelve months in, most patients can&rsquo;t tell where work was done unless they look very carefully. Past month 12, the result is permanent. The transplanted follicles are DHT-resistant and will continue producing hair for life.</>,
          ],
        },
        {
          label: "Photo Follow-Ups",
          title: "On the record.",
          italicTail: "Personally reviewed.",
          paragraphs: [
            <>Photo follow-ups are scheduled at <strong>1, 3, 6, and 12 months</strong>. Submit them through the patient portal or by email. Dr. Jones reviews each personally and sends written feedback. Out-of-town patients do follow-up entirely remotely; in-person follow-up is welcome but not required.</>,
            <>The photo record is yours. You&rsquo;ll have a documented timeline of your own recovery, comparable side-by-side, that confirms the result and gives you a reference if you ever consider future work.</>,
          ],
        },
      ]}
      prev={{ href: "/patients/your-journey/stage-5-the-procedure", label: "Stage 5: The Procedure" }}
    />
  );
}
