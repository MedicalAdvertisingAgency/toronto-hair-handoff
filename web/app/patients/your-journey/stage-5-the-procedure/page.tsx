import type { Metadata } from "next";
import { JourneyStagePage } from "@/components/page/JourneyStagePage";

export const metadata: Metadata = {
  title: { absolute: "Stage 5: Hair Transplant Day | What to Expect Hour by Hour | Toronto.Hair" },
  description:
    "Hair transplant surgery day in Toronto: hairline design, extraction, placement, recovery. Hour by hour. Dr. Robert Jones. Call (905) 236-1048.",
  alternates: { canonical: "/patients/your-journey/stage-5-the-procedure" },
};

export default function Stage5Page() {
  return (
    <JourneyStagePage
      stage={5}
      heroImg="/procedures-fut/hero.jpg"
      heroPos="center 25%"
      title="A long day."
      italicTail="Worth it."
      lead="Surgery day is calm and structured. You arrive at 8:30am, leave by 5–6pm, and most patients describe it as a quiet day rather than a stressful one. Here&rsquo;s what actually happens, hour by hour."
      chapters={[
        {
          label: "Morning",
          title: "Hairline first.",
          italicTail: "Anaesthesia second.",
          paragraphs: [
            <><strong>8:30am:</strong> Arrival. You meet the team, change into a gown, and we go over the day&rsquo;s plan. If you haven&rsquo;t already, you&rsquo;ll meet Dr. Jones and any clinical staff who&rsquo;ll be assisting.</>,
            <><strong>9:00am:</strong> Hairline design. You sit upright at a mirror. Dr. Jones draws the proposed hairline by hand, with a surgical marker, while you watch. He explains every decision, height, irregularity, temple peaks, and adjusts until you&rsquo;re fully satisfied. This step takes 30–45 minutes. There&rsquo;s no time pressure.</>,
            <><strong>9:45am:</strong> Local anaesthesia. Small injections numb the donor area at the back of the head, then the recipient area at the front and crown. Mild pinches that fade in seconds. After this, you&rsquo;re comfortable for the rest of the day.</>,
          ],
        },
        {
          label: "Midday",
          title: "Extraction.",
          italicTail: "Then implantation.",
          paragraphs: [
            <><strong>10:00am – 1:00pm:</strong> Extraction. Dr. Jones extracts each follicular unit from the donor area with a small punch. You lie face-down on a padded table, watch a film or doze, listen to music. Most patients describe this stretch as the longest but not unpleasant.</>,
            <><strong>1:00pm:</strong> Lunch, brought in. You sit up, eat, take a break. Most patients use this time to call home or stretch.</>,
            <><strong>2:00pm – 5:00pm:</strong> Implantation. The trained surgical team places the extracted grafts into the recipient sites Dr. Jones prepared, at the angles and density he specified. He oversees throughout and adjusts in real time. You&rsquo;re sitting up for this stretch; it goes faster than the morning.</>,
          ],
          background: "dark",
        },
        {
          label: "Evening & Aftercare",
          title: "Donor bandaged.",
          italicTail: "Recipient breathing.",
          paragraphs: [
            <><strong>5:00pm – 6:00pm:</strong> Final review. Dr. Jones checks the result, walks you through aftercare, hands you a printed care guide and contact information. You leave with a small bandage on the donor area only; the recipient area is left open to breathe.</>,
            <><strong>That evening.</strong> Dinner at the hotel or home. You sleep on a special pillow we provide that keeps pressure off the recipient area. Mild tightness or tenderness is normal; standard pain medication is rarely needed beyond day two.</>,
            <><strong>Day 1+.</strong> Aftercare instructions are detailed and printed. You&rsquo;ll have direct contact with the clinic if anything looks unexpected. The first photo follow-up is at month one.</>,
          ],
        },
      ]}
      prev={{ href: "/patients/your-journey/stage-4-the-consultation", label: "Stage 4: The Consultation" }}
      next={{ href: "/patients/your-journey/stage-6-recovery-and-results", label: "Stage 6: Recovery & Results" }}
    />
  );
}
