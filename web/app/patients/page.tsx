import type { Metadata } from "next";
import { HubPage } from "@/components/page/HubPage";

export const metadata: Metadata = {
  title: { absolute: "Patient Journey & Resources | Toronto Hair Transplant | Dr. Robert Jones" },
  description:
    "The hair transplant patient journey in six stages: from research to recovery. Travel logistics for out-of-town patients, FAQ, post-op care. Call (905) 236-1048.",
  alternates: { canonical: "/patients" },
};

export default function PatientsHub() {
  return (
    <HubPage
      heroImg="/faq/hero.jpg"
      heroPos="center 30%"
      figureNum="For Patients"
      eyebrow="The Journey"
      headline="From first thought"
      italicTail="to final result."
      lead="Most patients arrive thinking about hair restoration long before they're ready to act. The framework below maps that process and gives you the practical logistics for travel, scheduling, and what to expect at every stage."
      groups={[
        {
          label: "Your Journey",
          intro: <p>Six stages. Read in order or jump to where you are. Each stage links to the next.</p>,
          links: [
            { href: "/patients/your-journey/stage-1-understanding-hair-loss", title: "01: Understanding Hair Loss", desc: "Where most patients begin. Figuring out what's happening, whether it's normal, whether it's permanent.", badge: "Stage 1" },
            { href: "/patients/your-journey/stage-2-finding-your-solution", title: "02: Finding Your Solution", desc: "Surgical or non-surgical. The framework for matching the right treatment to where you actually are.", badge: "Stage 2" },
            { href: "/patients/your-journey/stage-3-choosing-a-doctor", title: "03: Choosing a Doctor", desc: "How to evaluate a hair restoration surgeon. The criteria that matter, the red flags that don't.", badge: "Stage 3" },
            { href: "/patients/your-journey/stage-4-the-consultation", title: "04: The Consultation", desc: "What to expect from a Toronto.Hair consultation. Photos first, Zoom second, no coordinator gatekeeping.", badge: "Stage 4" },
            { href: "/patients/your-journey/stage-5-the-procedure", title: "05: The Procedure", desc: "What surgery day actually looks like, hour by hour. Calm, structured, in plain language.", badge: "Stage 5" },
            { href: "/patients/your-journey/stage-6-recovery-and-results", title: "06: Recovery & Results", desc: "Twelve months of recovery. The shed, the silence, the early growth, the final result. Photo follow-ups every step.", badge: "Stage 6" },
          ],
        },
        {
          label: "Logistics & Discreet Paths",
          links: [
            { href: "/patients/travel-to-toronto", title: "Travel to Toronto", desc: "For US and international patients: the realistic logistics, partner hotels, currency math, visa notes.", badge: "Travel" },
            { href: "/patients/considering-turkey", title: "Considering Turkey?", desc: "Two patient deaths in 2025, ISHRS warnings, government travel advisories: the honest read on the Turkey-clinic decision.", badge: "Honest Read" },
            { href: "/patients/later-in-life", title: "Later in Life", desc: "Discreet, considered hair restoration after sixty. Most patients in this group are excellent candidates.", badge: "Persona 03" },
            { href: "/patients/faq", title: "FAQ", desc: "Honest answers to the questions patients actually ask: pre-op, procedure, recovery, travel.", badge: "Reference" },
          ],
        },
      ]}
    />
  );
}
