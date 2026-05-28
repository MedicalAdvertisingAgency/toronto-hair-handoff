import type { Metadata } from "next";
import { JourneyStagePage } from "@/components/page/JourneyStagePage";

export const metadata: Metadata = {
  title: { absolute: "Stage 4: Hair Transplant Consultation Toronto | Free Photo & Zoom | Dr. Robert Jones" },
  description:
    "Free hair transplant consultation in Toronto: photo or Zoom, directly with Dr. Robert Jones. Written assessment in 48 hours. (905) 236-1048.",
  alternates: { canonical: "/patients/your-journey/stage-4-the-consultation" },
};

export default function Stage4Page() {
  return (
    <JourneyStagePage
      stage={4}
      heroImg="/stage-4/hero.jpg"
      heroPos="center 30%"
      title="What"
      italicTail="we'll talk about."
      lead="The Toronto.Hair consultation is photo-first, Zoom-second, in-person only when you&rsquo;re ready. It&rsquo;s with Dr. Jones directly, not a coordinator. Written assessment back within 48 hours. No follow-up unless you ask."
      chapters={[
        {
          label: "Photo Consultation",
          title: "Five photos.",
          italicTail: "Eight minutes.",
          paragraphs: [
            <>The photo consultation is the fastest way from &ldquo;I&rsquo;m thinking about this&rdquo; to &ldquo;I have a written plan from a senior surgeon.&rdquo; Submit five photos (front, top-down, both profiles, back of head) plus a short questionnaire. Dr. Jones reviews personally and sends back a written assessment within 48 hours.</>,
            <>The assessment includes: <strong>candidacy</strong> (yes, no, or wait), <strong>recommended technique</strong> (FUE, FUT, or non-surgical), <strong>estimated graft count</strong>, and a high-level plan. It does not include a sales pitch. If you&rsquo;re not a candidate, you&rsquo;re told why and pointed at the right next step.</>,
            <>It&rsquo;s free. It comes by email. There&rsquo;s no follow-up unless you ask for one.</>,
          ],
        },
        {
          label: "Zoom Consultation",
          title: "Thirty minutes.",
          italicTail: "Real conversation.",
          paragraphs: [
            <>If the photo assessment leaves you with questions or you&rsquo;re ready to talk through specifics, book a Zoom. Thirty minutes, directly with Dr. Jones. Not a coordinator, not a junior surgeon, not a sales rep.</>,
            <>The Zoom covers: your specific case in more detail, your goals, what the procedure day actually looks like, recovery expectations, the answers to whatever questions you have. By the end of the call, most patients have either booked a date or know they need to wait. Either is a fine outcome.</>,
            <>It&rsquo;s free. There&rsquo;s no obligation. There&rsquo;s no follow-up unless you ask.</>,
          ],
          background: "dark",
        },
        {
          label: "What to Bring",
          title: "Yourself.",
          italicTail: "And maybe old photos.",
          paragraphs: [
            <>You don&rsquo;t need to prepare. The questions you have are the right questions. Old photos (from your 20s, before loss began) can help with hairline-design discussions, but they&rsquo;re not required.</>,
            <>If you have a specific concern, about a competing clinic&rsquo;s recommendation, about a previous procedure, or about a medical condition that might affect surgery, bring it up. The point of the consultation is to give you the information you actually need, not the information that sounds good.</>,
          ],
        },
      ]}
      prev={{ href: "/patients/your-journey/stage-3-choosing-a-doctor", label: "Stage 3: Choosing a Doctor" }}
      next={{ href: "/patients/your-journey/stage-5-the-procedure", label: "Stage 5: The Procedure" }}
    />
  );
}
