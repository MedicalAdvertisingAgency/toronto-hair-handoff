import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Sitemap | Toronto.Hair | All Hair Transplant Pages by Dr. Robert Jones" },
  description:
    "Every page on Toronto.Hair organised by section: procedures, hair loss, non-surgical, patient journey, locations. Dr. Robert Jones. (905) 236-1048.",
  alternates: { canonical: "/sitemap" },
};

const sections = [
  {
    label: "Why Toronto.Hair",
    links: [
      { href: "/why-toronto-hair", label: "Why Toronto.Hair (overview)" },
      { href: "/why-toronto-hair/founding-story", label: "Founding Story" },
      { href: "/why-toronto-hair/medical-director", label: "Dr. Robert Jones" },
      { href: "/why-toronto-hair/the-jones-technique", label: "The Jones Technique" },
      { href: "/why-toronto-hair/credentials", label: "Credentials" },
      { href: "/why-toronto-hair/our-team", label: "Our Team" },
      { href: "/why-toronto-hair/training", label: "Surgeons We've Trained" },
      { href: "/why-toronto-hair/press", label: "Press" },
      { href: "/why-toronto-hair/surgeon-led", label: "Surgeon-Led, Every Step" },
      { href: "/why-toronto-hair/canadian-standards", label: "Canadian Standards" },
      { href: "/why-toronto-hair/built-to-last", label: "Built to Last" },
      { href: "/why-toronto-hair/transparency", label: "Transparency" },
    ],
  },
  {
    label: "Procedures",
    links: [
      { href: "/procedures", label: "All Procedures" },
      { href: "/procedures/fue-hair-transplant", label: "FUE Hair Transplant" },
      { href: "/procedures/fue-hair-transplant/large-session-fue", label: "Large-Session FUE" },
      { href: "/procedures/fue-hair-transplant/no-shave-fue", label: "No-Shave FUE" },
      { href: "/procedures/fue-hair-transplant/body-hair-transplant", label: "Body Hair Transplant" },
      { href: "/procedures/fut-hair-transplant", label: "FUT (Strip Surgery)" },
      { href: "/procedures/eyebrow-transplant", label: "Eyebrow Transplant" },
      { href: "/procedures/beard-transplant", label: "Beard Transplant" },
      { href: "/procedures/female-hair-transplant", label: "Female Hair Transplant" },
      { href: "/procedures/repair-and-revision", label: "Repair & Revision" },
      { href: "/procedures/hairline-design", label: "Hairline Design" },
      { href: "/procedures/fue-vs-fut", label: "FUE vs FUT: Comparison" },
    ],
  },
  {
    label: "Hair Loss",
    links: [
      { href: "/hair-loss", label: "Hair Loss (overview)" },
      { href: "/hair-loss/male-pattern-baldness", label: "Male Pattern Baldness" },
      { href: "/hair-loss/male-pattern-baldness/norwood-scale-explained", label: "Norwood Scale Explained" },
      { href: "/hair-loss/female-pattern-hair-loss", label: "Female Pattern Hair Loss" },
      { href: "/hair-loss/female-pattern-hair-loss/ludwig-scale-explained", label: "Ludwig Scale Explained" },
      { href: "/hair-loss/dht-and-hair-loss", label: "DHT & Hair Loss" },
      { href: "/hair-loss/3-cycles-of-hair-growth", label: "Three Cycles of Hair Growth" },
      { href: "/hair-loss/am-i-a-candidate", label: "Am I a Candidate?" },
      { href: "/hair-loss/hair-loss-in-your-20s", label: "Hair Loss in Your 20s" },
      { href: "/hair-loss/hair-loss-in-your-30s", label: "Hair Loss in Your 30s" },
      { href: "/hair-loss/hair-loss-in-your-40s", label: "Hair Loss in Your 40s" },
      { href: "/hair-loss/causes/androgenetic-alopecia", label: "Causes: Androgenetic Alopecia" },
      { href: "/hair-loss/causes/alopecia-areata", label: "Causes: Alopecia Areata" },
      { href: "/hair-loss/causes/telogen-effluvium", label: "Causes: Telogen Effluvium" },
      { href: "/hair-loss/causes/postpartum-hair-loss", label: "Causes: Postpartum" },
      { href: "/hair-loss/causes/menopause-hair-loss", label: "Causes: Menopause" },
      { href: "/hair-loss/causes/traction-alopecia", label: "Causes: Traction Alopecia" },
      { href: "/hair-loss/causes/scarring-alopecias", label: "Causes: Scarring Alopecias" },
    ],
  },
  {
    label: "Non-Surgical",
    links: [
      { href: "/non-surgical", label: "Non-Surgical (overview)" },
      { href: "/non-surgical/finasteride", label: "Finasteride" },
      { href: "/non-surgical/minoxidil", label: "Minoxidil" },
      { href: "/non-surgical/prp", label: "PRP for Hair" },
      { href: "/non-surgical/exosomes", label: "Exosomes" },
      { href: "/non-surgical/low-level-laser-therapy", label: "Low-Level Laser Therapy" },
      { href: "/non-surgical/scalp-micropigmentation", label: "Scalp Micropigmentation" },
    ],
  },
  {
    label: "Patients",
    links: [
      { href: "/patients", label: "Patients (overview)" },
      { href: "/patients/your-journey/stage-1-understanding-hair-loss", label: "Stage 1: Understanding" },
      { href: "/patients/your-journey/stage-2-finding-your-solution", label: "Stage 2: Solutions" },
      { href: "/patients/your-journey/stage-3-choosing-a-doctor", label: "Stage 3: Choosing" },
      { href: "/patients/your-journey/stage-4-the-consultation", label: "Stage 4: Consultation" },
      { href: "/patients/your-journey/stage-5-the-procedure", label: "Stage 5: Procedure" },
      { href: "/patients/your-journey/stage-6-recovery-and-results", label: "Stage 6: Recovery" },
      { href: "/patients/travel-to-toronto", label: "Travel to Toronto" },
      { href: "/patients/considering-turkey", label: "Considering Turkey?" },
      { href: "/patients/later-in-life", label: "Later in Life" },
      { href: "/patients/faq", label: "FAQ" },
      { href: "/patients/insurance", label: "Insurance" },
      { href: "/patients/pre-procedure", label: "Pre-Procedure Care" },
      { href: "/patients/post-procedure-care", label: "Post-Procedure Care" },
      { href: "/patients/follow-up-schedule", label: "Follow-Up Schedule" },
      { href: "/patients/long-term-care", label: "Long-Term Care" },
    ],
  },
  {
    label: "Results",
    links: [
      { href: "/results", label: "Results (overview)" },
      { href: "/results/reviews", label: "Reviews (631+ across platforms)" },
      { href: "/results/stories", label: "Patient Stories (hub)" },
      { href: "/results/stories/long-term-10-year-followup", label: "Long-Term Patient, 10 Years Post-FUE" },
      { href: "/results/stories/female-patient-no-longer-needs-wig", label: "Female Patient, From Wig to Restoration" },
    ],
  },
  {
    label: "Resources",
    links: [
      { href: "/resources", label: "Resources (overview)" },
      { href: "/resources/blog", label: "Blog" },
      { href: "/resources/glossary", label: "Glossary" },
      { href: "/resources/norwood-tool", label: "Norwood Self-Assessment" },
      { href: "/resources/graft-calculator", label: "Graft Calculator" },
      { href: "/resources/research-and-publications", label: "Research & Publications" },
      { href: "/resources/downloadable-guides", label: "Downloadable Guides" },
      { href: "/resources/celebrity-hair-transplants", label: "Celebrity Hair Transplants (hub)" },
      { href: "/resources/expert-references", label: "Expert References (outbound)" },
    ],
  },
  {
    label: "Locations",
    links: [
      { href: "/locations/oakville-flagship", label: "The Oakville Flagship (HQ)" },
      { href: "/locations/toronto", label: "Toronto" },
      { href: "/locations/mississauga", label: "Mississauga" },
      { href: "/locations/hamilton", label: "Hamilton" },
      { href: "/locations/burlington", label: "Burlington" },
      { href: "/locations/brampton", label: "Brampton" },
      { href: "/locations/markham", label: "Markham" },
      { href: "/locations/vaughan", label: "Vaughan" },
      { href: "/locations/richmond-hill", label: "Richmond Hill" },
      { href: "/locations/ottawa", label: "Ottawa" },
      { href: "/locations/london-ontario", label: "London, Ontario" },
      { href: "/locations/kitchener-waterloo", label: "Kitchener-Waterloo" },
      { href: "/locations/niagara", label: "Niagara" },
      { href: "/locations/windsor", label: "Windsor" },
      { href: "/locations/barrie", label: "Barrie" },
    ],
  },
  {
    label: "Contact & Legal",
    links: [
      { href: "/contact/photo-consultation", label: "Photo Consultation" },
      { href: "/contact/book-consultation", label: "Book a Free Zoom" },
      { href: "/legal/privacy", label: "Privacy Policy" },
      { href: "/legal/terms", label: "Terms of Use" },
      { href: "/legal/accessibility", label: "Accessibility Statement" },
    ],
  },
];

export default function SitemapPage() {
  return (
    <>
      <PageHero
        backgroundImage="/jones-technique/hero.jpg"
        backgroundPosition="center 35%"
        figureNum="Sitemap"
        figureLabel="✦"
        eyebrow="Every Page"
        headline="The whole site,"
        italicTail="organised."
        lead="Every page on Toronto.Hair, grouped by section. If you can't find something through navigation, you can find it here."
        metaRight={<><>Last updated <strong>2026</strong></><br />XML version at <strong>/sitemap.xml</strong></>}
      />

      <section className="section section--paper">
        <div className="container">
          {sections.map((section, idx) => (
            <div key={section.label} style={{ marginBottom: idx < sections.length - 1 ? "3rem" : 0 }}>
              <div className="fs-chapter-mark">
                <span className="num">{String(idx + 1).padStart(2, "0")}</span>
                <span>{section.label}</span>
                <span className="line" />
              </div>
              <ul style={{ listStyle: "none", padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "0.625rem" }}>
                {section.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      style={{ display: "block", padding: "0.875rem 1rem", borderLeft: "2px solid rgba(148, 115, 58, 0.3)", color: "var(--th-text-on-light)", fontSize: "1rem", lineHeight: 1.4 }}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>For machines</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>The XML sitemap for search engines lives at <a href="/sitemap.xml" style={{ color: "var(--th-gold)", borderBottom: "1px solid rgba(212,176,105,0.4)" }}>/sitemap.xml</a>. The robots.txt for crawl directives lives at <a href="/robots.txt" style={{ color: "var(--th-gold)", borderBottom: "1px solid rgba(212,176,105,0.4)" }}>/robots.txt</a>.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/" className="btn btn--ghost">Toronto.Hair home <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
