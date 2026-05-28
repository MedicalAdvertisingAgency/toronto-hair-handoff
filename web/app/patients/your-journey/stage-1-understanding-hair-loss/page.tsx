import type { Metadata } from "next";
import { JourneyStagePage } from "@/components/page/JourneyStagePage";

export const metadata: Metadata = {
  title: { absolute: "Stage 1: Understanding Hair Loss | Patient Journey | Toronto Hair Transplant" },
  description:
    "Stage one of the hair restoration journey: understanding what is happening to your hair. By Dr. Robert Jones, ABHRS Diplomate. Free consult: (905) 236-1048.",
  alternates: { canonical: "/patients/your-journey/stage-1-understanding-hair-loss" },
};

export default function Stage1Page() {
  return (
    <JourneyStagePage
      stage={1}
      heroImg="/candidate/hero.jpg"
      heroPos="center 30%"
      title="Where it"
      italicTail="actually starts."
      lead="Most patients arrive here long before they're ready to think about surgery. They've noticed thinning at the temples, more hair in the drain, or a hairline that doesn't look the way they remember. The first job is figuring out what's happening, and whether it's normal."
      summary={
        <p>
          You see something change. You ask: is this normal shedding, or pattern hair loss starting? The answer
          depends on pattern, family history, age, and rate of change. This stage helps you tell the difference.
        </p>
      }
      chapters={[
        {
          label: "Normal Shedding vs. Pattern Loss",
          title: "Some shedding",
          italicTail: "is normal.",
          paragraphs: [
            <>You shed 50–100 hairs a day on average. That&rsquo;s normal. Every follicle cycles through growth, rest, and shedding phases naturally. Seeing a few hairs on your pillow or in the brush isn&rsquo;t hair loss; it&rsquo;s the system working as designed.</>,
            <>Pattern hair loss is different. It&rsquo;s a slow, progressive miniaturisation of follicles in genetically susceptible areas: temples and crown in men, the part line and front in women. The hair gets thinner each cycle, then shorter, then eventually doesn&rsquo;t grow back. By the time you notice, it&rsquo;s usually been progressing for several years.</>,
          ],
        },
        {
          label: "Common Patterns",
          title: "What people",
          italicTail: "actually see first.",
          paragraphs: [
            <><strong>Receding temples (men):</strong> the most common early sign. The &ldquo;M&rdquo; shape begins to define itself; you notice your part is creeping back. Norwood II–III.</>,
            <><strong>Crown thinning (men):</strong> sometimes the first thing other people notice before you do, usually because the crown is hard to see in the mirror. Norwood IV+.</>,
            <><strong>Diffuse thinning at the part line (women):</strong> the part widens slowly over time; the scalp shows through more than it used to. Ludwig I–II.</>,
            <><strong>Postpartum or post-illness shedding:</strong> sudden diffuse shed two to three months after a major stressor. Almost always temporary; see <a href="/hair-loss/causes/telogen-effluvium" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>telogen effluvium</a> for detail.</>,
          ],
          background: "dark",
        },
        {
          label: "What to Do at Stage One",
          title: "Document.",
          italicTail: "Then read.",
          paragraphs: [
            <><strong>1. Take photos.</strong> Front, top-down, both profiles, back of head. Date them. Take new ones every 6 months. Photos under consistent lighting (natural daylight, no hat, hair dry) are the only way to track real progression.</>,
            <><strong>2. Ask family.</strong> Family history is the strongest predictor. If your father, mother, uncles, or grandfathers had pattern loss, the odds are higher you will. Knowing the family pattern also tells you roughly where you&rsquo;re likely to end up.</>,
            <><strong>3. Read about <a href="/hair-loss/dht-and-hair-loss" style={{ color: "var(--th-gold)", borderBottom: "1px solid rgba(212,176,105,0.4)" }}>the biology</a>.</strong> Pattern hair loss is driven by DHT, a hormone derivative that miniaturises susceptible follicles. Understanding this explains why finasteride works, why the donor area is permanent, and why early intervention preserves more.</>,
            <><strong>4. Don&rsquo;t panic.</strong> Stage One is not the time to plan surgery. Most patients at this stage are better served by medical therapy and watchful waiting. Surgery comes later, when pattern is established and stable.</>,
          ],
        },
      ]}
      next={{ href: "/patients/your-journey/stage-2-finding-your-solution", label: "Stage 2: Finding Your Solution" }}
    />
  );
}
