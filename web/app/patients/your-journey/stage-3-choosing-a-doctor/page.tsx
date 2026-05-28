import type { Metadata } from "next";
import { JourneyStagePage } from "@/components/page/JourneyStagePage";

export const metadata: Metadata = {
  title: { absolute: "Stage 3: Choosing a Hair Transplant Doctor | Red Flags & Criteria | Toronto.Hair" },
  description:
    "How to evaluate a hair restoration surgeon: criteria that matter, red flags to walk away from. Dr. Robert Jones, ABHRS Diplomate. (905) 236-1048.",
  alternates: { canonical: "/patients/your-journey/stage-3-choosing-a-doctor" },
};

export default function Stage3Page() {
  return (
    <JourneyStagePage
      stage={3}
      heroImg="/jones-technique/hero.jpg"
      heroPos="center 30%"
      title="The criteria"
      italicTail="that actually matter."
      lead="If you&rsquo;ve decided surgery is right, the next decision matters more than the procedure itself: who performs it. The same operation done by a senior surgeon and a Turkey-factory technician produces dramatically different outcomes."
      chapters={[
        {
          label: "What to Look For",
          title: "Five things",
          italicTail: "that should be verifiable.",
          paragraphs: [
            <><strong>1. Years actively performing the technique.</strong> Hair restoration is technically demanding. Surgeons who have done thousands of cases over decades produce more consistent results than those who have done dozens over a few years. Ask. The answer should be specific.</>,
            <><strong>2. Board certification and licensure.</strong> In Canada, that means CPSO (provincial license) plus ABHRS (American Board of Hair Restoration Surgery diplomate) and/or FISHRS (ISHRS Fellow). Check the public registers; they&rsquo;re searchable by name.</>,
            <><strong>3. Published research or contributions to the field.</strong> Surgeons who have published peer-reviewed work or trained others are demonstrably committed to the discipline beyond their own caseload. PubMed search is free.</>,
            <><strong>4. Independent reviews on third-party platforms.</strong> RealSelf, RateMDs, Google. The pattern of reviews over years matters more than any single one. 4.8/5 over 36 reviews tells you much more than 5/5 over 3.</>,
            <><strong>5. Who actually performs the surgery.</strong> In some clinics, the named surgeon does the consultation and a technician does the surgery. Ask explicitly: who performs the extraction? Who designs the hairline? Who supervises the implantation?</>,
          ],
        },
        {
          label: "Red Flags",
          title: "What tells you",
          italicTail: "to keep looking.",
          paragraphs: [
            <><strong>High-pressure sales tactics.</strong> Limited-time offers, &ldquo;book today and save&rdquo;, refusal to provide a written assessment. Hair restoration is permanent surgery; legitimate clinics give you time and space to decide.</>,
            <><strong>Promises a single number on a website.</strong> Per-graft costs and total ranges depend on your case. A clinic that quotes you a number before seeing photos isn&rsquo;t basing it on your situation.</>,
            <><strong>Dramatic before-and-afters with no methodology disclosure.</strong> Where was it taken? When? With what graft count? Reputable clinics include the case data; marketing operations don&rsquo;t.</>,
            <><strong>The surgeon doesn&rsquo;t see you in person.</strong> A consultation with a sales coordinator instead of the operating surgeon means you don&rsquo;t actually know the surgeon&rsquo;s aesthetic, opinion, or care for your case until you&rsquo;re on the table.</>,
            <><strong>No honest &ldquo;you&rsquo;re not a candidate&rdquo; track record.</strong> Every surgeon should turn away patients who aren&rsquo;t good candidates. If the answer is always yes, the answer is rarely right.</>,
          ],
          background: "dark",
        },
      ]}
      prev={{ href: "/patients/your-journey/stage-2-finding-your-solution", label: "Stage 2: Finding Your Solution" }}
      next={{ href: "/patients/your-journey/stage-4-the-consultation", label: "Stage 4: The Consultation" }}
    />
  );
}
