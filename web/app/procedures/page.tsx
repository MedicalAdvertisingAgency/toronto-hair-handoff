import type { Metadata } from "next";
import { HubPage } from "@/components/page/HubPage";

export const metadata: Metadata = {
  title: { absolute: "Hair Transplant Procedures Toronto | FUE, FUT, Eyebrow, Beard | Dr. Robert Jones, ABHRS Diplomate" },
  description:
    "Surgeon-led hair transplant procedures in Toronto: FUE, FUT, eyebrow, beard, female restoration, and repair work. Dr. Robert Jones, 25 years. Call (905) 236-1048.",
  alternates: { canonical: "/procedures" },
};

export default function ProceduresHub() {
  return (
    <HubPage
      heroImg="/procedures-fue/hero.jpg"
      heroPos="center 25%"
      figureNum="Procedures"
      eyebrow="Surgical & Specialty"
      headline="Whatever you're losing,"
      italicTail="we restore."
      lead="Receding hairline. Thinning crown. Patchy beard. Sparse eyebrows. A previous transplant that didn't take. There's a procedure for each, and you'll know exactly which one fits before you book a thing."
      groups={[
        {
          label: "Surgical",
          intro: <p>The two foundational techniques in hair restoration. Same biology, different donor harvest. Choice depends on hair length preferences, donor supply, and graft demand.</p>,
          links: [
            { href: "/procedures/fue-hair-transplant", title: "FUE Hair Transplant", desc: "Follicular unit extraction: scar-free, single-day, surgeon-led.", badge: "01 / Surgical" },
            { href: "/procedures/fut-hair-transplant", title: "FUT (Strip Surgery)", desc: "Maximum density in a single session. Linear donor scar hidden completely under hair worn at half-inch length or longer.", badge: "02 / Surgical" },
            { href: "/procedures/fue-hair-transplant/large-session-fue", title: "Large-Session FUE", desc: "4,500+ grafts in one day. The technique Dr. Jones pioneered in 2003.", badge: "03 / FUE Variant" },
            { href: "/procedures/fue-hair-transplant/no-shave-fue", title: "No-Shave FUE", desc: "FUE without shaving the donor area, for patients who can't be visibly recovering for two weeks.", badge: "04 / FUE Variant" },
            { href: "/procedures/fue-hair-transplant/body-hair-transplant", title: "Body Hair Transplant", desc: "Beard or chest hair as donor when scalp donor is depleted. Pioneered by Dr. Jones in 2008.", badge: "05 / FUE Variant" },
          ],
        },
        {
          label: "Specialty",
          intro: <p>Detail work and reconstruction. Each procedure has its own technique, candidacy criteria, and aesthetic considerations.</p>,
          links: [
            { href: "/procedures/eyebrow-transplant", title: "Eyebrow Transplant", desc: "Hair-by-hair detail work. Permanent, low-maintenance, no microblading touch-ups.", badge: "06 / Specialty" },
            { href: "/procedures/beard-transplant", title: "Beard Transplant", desc: "FUE beard restoration for patchy or absent facial hair. Calibrated to your face.", badge: "07 / Specialty" },
            { href: "/procedures/female-hair-transplant", title: "Female Hair Transplant", desc: "Diagnosis first, plan second. Female loss requires different anatomy, different workup.", badge: "08 / Specialty" },
            { href: "/procedures/repair-and-revision", title: "Repair & Revision", desc: "Fixing what another clinic got wrong. Twenty-five years of correcting prior work.", badge: "09 / Specialty" },
            { href: "/procedures/hairline-design", title: "Hairline Design", desc: "The most artistic step. Hand-drawn before any graft is placed, calibrated to your face.", badge: "10 / Methodology" },
            { href: "/procedures/fue-vs-fut", title: "FUE vs FUT: Comparison", desc: "The honest read on the two surgical techniques from the surgeon who pioneered large-session FUE in 2003.", badge: "11 / Decision" },
          ],
        },
      ]}
    />
  );
}
