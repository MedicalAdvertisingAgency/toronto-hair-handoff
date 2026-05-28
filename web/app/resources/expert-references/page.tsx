import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Expert Hair Loss References | ISHRS, NIH, PubMed Sources | Toronto.Hair" },
  description:
    "Authoritative hair loss references: ISHRS, ABHRS, NIH, PubMed, academic medical centres, regulators. Curated by Dr. Robert Jones. (905) 236-1048.",
  alternates: { canonical: "/resources/expert-references" },
};

type Resource = { label: string; url: string; description: string };
type Category = { num: string; title: string; intro?: string; resources: Resource[] };

const categories: Category[] = [
  {
    num: "I",
    title: "Medical societies & regulatory authorities",
    intro: "The bodies that license, certify, and discipline. If you want to verify a surgeon, this is where you go first.",
    resources: [
      { label: "ISHRS — Patient Hub", url: "https://ishrs.org/patients/", description: "Patient education portal of the International Society of Hair Restoration Surgery (1,000+ surgeons in 70 countries)." },
      { label: "ISHRS — Consumer Alert: Hair Mills", url: "https://ishrs.org/patients/consumer-alert/", description: "Society warning about technician-driven clinics and unqualified operators." },
      { label: "ABHRS — Diplomate Directory", url: "https://abhrs.org/", description: "American Board of Hair Restoration Surgery. Verify a surgeon's diplomate status (~270 worldwide)." },
      { label: "ABHRS — Certification Page", url: "https://abhrs.org/certification/", description: "Explains the only psychometrically validated exam dedicated to hair restoration surgery." },
      { label: "AAD — Hair Loss Resource Center", url: "https://www.aad.org/public/diseases/hair-loss", description: "American Academy of Dermatology hub covering every major cause of hair loss." },
      { label: "AAD — Diagnosis and Treatment of Hair Loss", url: "https://www.aad.org/public/diseases/hair-loss/treatment/diagnosis-treat", description: "Dermatologist-authored overview of how hair loss is worked up and treated." },
      { label: "AAD — Male Pattern Hair Loss Treatment", url: "https://www.aad.org/public/diseases/hair-loss/treatment/male-pattern-hair-loss-treatment", description: "Plain-language guide to evidence-based options for men." },
      { label: "AAD — Female Pattern Hair Loss", url: "https://www.aad.org/public/diseases/hair-loss/types/female-pattern", description: "Patient guide specifically addressing thinning hair in women." },
      { label: "Canadian Dermatology Association — Hair Conditions", url: "https://dermatology.ca/public-patients/diseases-conditions/hair-conditions/", description: "National society's hub for hair-condition patient information." },
      { label: "Canadian Dermatology Association — Alopecia", url: "https://dermatology.ca/public-patients/hair/alopecia/", description: "Plain-English overview of pattern baldness, alopecia areata, and scarring alopecias." },
      { label: "CPSO — Public Physician Register", url: "https://register.cpso.on.ca/", description: "College of Physicians and Surgeons of Ontario. Verify any Ontario physician's licence and history. Dr. Jones is registered #31693." },
      { label: "CPSO — What's Public About Doctors", url: "https://www.cpso.on.ca/public/services/physician-register/what-s-public-(and-what-s-not)-about-doctors", description: "Explains exactly what disclosure information is on the public register." },
    ],
  },
  {
    num: "II",
    title: "Peer-reviewed literature (NIH / PubMed / open-access)",
    intro: "If you want to read what surgeons read: the actual primary literature, with PubMed IDs and direct links.",
    resources: [
      { label: "Norwood 1975 — Male pattern baldness: classification and incidence", url: "https://pubmed.ncbi.nlm.nih.gov/1188424/", description: "PMID 1188424. The original paper establishing the modern Norwood-Hamilton classification still used worldwide today." },
      { label: "Ludwig 1977 — Classification of androgenetic alopecia in females", url: "https://pubmed.ncbi.nlm.nih.gov/921894/", description: "PMID 921894. The original British Journal of Dermatology paper introducing the three-grade Ludwig scale." },
      { label: "StatPearls — Androgenetic Alopecia", url: "https://www.ncbi.nlm.nih.gov/books/NBK430924/", description: "NBK430924. Continuously updated peer-reviewed reference covering pathophysiology, diagnosis, and management." },
      { label: "StatPearls — Hair Transplantation", url: "https://www.ncbi.nlm.nih.gov/books/NBK547740/", description: "NBK547740. Peer-reviewed reference chapter on FUT, FUE, recipient design, and complications." },
      { label: "StatPearls — Alopecia Areata", url: "https://www.ncbi.nlm.nih.gov/books/NBK537000/", description: "NBK537000. Comprehensive reference chapter on autoimmune hair loss." },
      { label: "StatPearls — Telogen Effluvium", url: "https://www.ncbi.nlm.nih.gov/books/NBK430848/", description: "NBK430848. Reference chapter on stress- and illness-related diffuse shedding." },
      { label: "StatPearls — Minoxidil", url: "https://www.ncbi.nlm.nih.gov/books/NBK482378/", description: "NBK482378. Pharmacology, dosing, and adverse-effect reference for minoxidil." },
      { label: "StatPearls — Anatomy, Hair", url: "https://www.ncbi.nlm.nih.gov/books/NBK513312/", description: "NBK513312. Hair follicle anatomy and growth-cycle reference." },
      { label: "Endotext — Male Androgenetic Alopecia", url: "https://www.ncbi.nlm.nih.gov/books/NBK278957/", description: "NBK278957. Open-access endocrinology reference covering hormonal mechanisms in detail." },
      { label: "Gupta & Mysore — Classifications of Patterned Hair Loss: A Review", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4812885/", description: "PMC4812885. Open-access review covering Hamilton, Norwood, Ludwig, Savin, and BASP scales together." },
      { label: "Classification of Male-pattern Hair Loss — open-access analysis", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5596658/", description: "PMC5596658. Detailed analysis of the Hamilton-Norwood system and its variants with diagrams." },
      { label: "BAD Living Guideline for Alopecia Areata 2024", url: "https://academic.oup.com/bjd/article/192/2/190/7829170", description: "British Association of Dermatologists' 49-recommendation evidence-based guideline (British Journal of Dermatology)." },
      { label: "NEJM — Hair Loss in Women (Olsen)", url: "https://www.nejm.org/doi/10.1056/NEJMcp072110", description: "New England Journal of Medicine clinical-practice review on female pattern hair loss." },
      { label: "NEJM — Phase 3 Trials of Baricitinib for Alopecia Areata", url: "https://www.nejm.org/doi/full/10.1056/nejmoa2110343", description: "Pivotal trial data underlying recent JAK inhibitor approvals for alopecia areata." },
    ],
  },
  {
    num: "III",
    title: "Trusted health information",
    intro: "Mainstream academic medical centres and government health services. None of these are clinics; they're institutional patient information.",
    resources: [
      { label: "Mayo Clinic — Hair loss: Symptoms and causes", url: "https://www.mayoclinic.org/diseases-conditions/hair-loss/symptoms-causes/syc-20372926", description: "Patient-facing overview of the major causes of hair loss." },
      { label: "Mayo Clinic — Hair loss: Diagnosis and treatment", url: "https://www.mayoclinic.org/diseases-conditions/hair-loss/diagnosis-treatment/drc-20372932", description: "Companion page covering workup and evidence-based treatment options." },
      { label: "Cleveland Clinic — Hair Loss", url: "https://my.clevelandclinic.org/health/diseases/21753-hair-loss", description: "General patient guide to causes, treatments, and prevention." },
      { label: "Cleveland Clinic — Male Pattern Baldness (Androgenic Alopecia)", url: "https://my.clevelandclinic.org/health/diseases/24515-male-pattern-baldness-androgenic-alopecia", description: "Stage-by-stage explanation with treatment overview." },
      { label: "Cleveland Clinic — Hair Loss in Women", url: "https://my.clevelandclinic.org/health/diseases/16921-hair-loss-in-women", description: "Patient guide focused on female pattern hair loss and other causes in women." },
      { label: "Cleveland Clinic — Hair Loss Treatments", url: "https://my.clevelandclinic.org/health/treatments/8307-hair-loss-treatments", description: "Overview of medical and surgical treatment options." },
      { label: "Harvard Health — Treating hair loss in men: What works?", url: "https://www.health.harvard.edu/skin-and-hair-health/treating-hair-loss-in-men-what-works", description: "Harvard Medical School-affiliated guide to evidence-based options." },
      { label: "Harvard Health — Hereditary-Patterned Baldness", url: "https://www.health.harvard.edu/a_to_z/hereditary-patterned-baldness-a-to-z", description: "A-to-Z reference on androgenetic alopecia." },
      { label: "Harvard Health — Treating female pattern hair loss", url: "https://www.health.harvard.edu/staying-healthy/treating-female-pattern-hair-loss", description: "Harvard guide to treatment specifically in women." },
      { label: "Harvard Health — Finasteride side effects after stopping", url: "https://www.health.harvard.edu/newsletter_article/should-i-worry-about-finasteride-side-effect-reports", description: "Balanced look at persistent side-effect concerns." },
      { label: "NHS UK — Hair loss", url: "https://www.nhs.uk/symptoms/hair-loss/", description: "UK National Health Service plain-English overview." },
      { label: "NHS UK — Coping tips for women with hair loss", url: "https://www.nhs.uk/conditions/hair-loss/coping-tips-for-women/", description: "Practical NHS guidance for women." },
      { label: "MedlinePlus — Hair Loss / Alopecia", url: "https://medlineplus.gov/hairloss.html", description: "NIH / National Library of Medicine consumer health hub." },
      { label: "MedlinePlus Genetics — Androgenetic Alopecia", url: "https://medlineplus.gov/genetics/condition/androgenetic-alopecia/", description: "NIH genetics primer on the inheritance of pattern hair loss." },
      { label: "MedlinePlus Encyclopedia — Hair loss", url: "https://medlineplus.gov/ency/article/003246.htm", description: "NLM medical-encyclopedia entry covering causes and care." },
      { label: "NIAMS — Alopecia Areata", url: "https://www.niams.nih.gov/health-topics/alopecia-areata", description: "National Institute of Arthritis and Musculoskeletal and Skin Diseases (NIH) patient resource." },
    ],
  },
  {
    num: "IV",
    title: "Drug & treatment information",
    intro: "Regulators and authoritative drug references. For finasteride, minoxidil, and dutasteride questions, this is the primary source.",
    resources: [
      { label: "Health Canada — Drug Product Database (search)", url: "https://health-products.canada.ca/dpd-bdpp/", description: "Official Canadian database of every drug authorized for sale, by DIN or ingredient." },
      { label: "Health Canada — Notice: Minoxidil non-prescription status", url: "https://www.canada.ca/en/health-canada/services/drugs-health-products/drug-products/prescription-drug-list/notice-minoxidil.html", description: "Official notice changing 5% minoxidil to non-prescription status in Canada." },
      { label: "FDA Label — PROPECIA (finasteride 1 mg)", url: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2022/020788s030lbl.pdf", description: "Current FDA-approved prescribing information for finasteride 1 mg." },
      { label: "FDA Label — PROSCAR (finasteride 5 mg)", url: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2021/020180s049lbl.pdf", description: "FDA prescribing information for the BPH-strength finasteride product." },
      { label: "FDA Label — Men's Rogaine 5% Solution", url: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2015/020834Orig1s014lbl.pdf", description: "FDA-approved label for 5% topical minoxidil (men)." },
      { label: "FDA Label — Women's Rogaine 5% Foam", url: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/021812Orig1s014lbl.pdf", description: "FDA label for the women's 5% minoxidil foam." },
      { label: "FDA Label — AVODART (dutasteride)", url: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2020/021319s032lbl.pdf", description: "FDA prescribing information for dutasteride. Note: dutasteride is not FDA-approved for hair loss specifically." },
      { label: "FDA Alert — Compounded Topical Finasteride Risks (April 2025)", url: "https://www.fda.gov/drugs/human-drug-compounding/fda-alerts-health-care-providers-compounders-and-consumers-potential-risks-associated-compounded", description: "Federal warning that compounded topical finasteride is not FDA-approved and is linked to systemic adverse events." },
      { label: "MedlinePlus Drug Info — Finasteride", url: "https://medlineplus.gov/druginfo/meds/a698016.html", description: "NIH/NLM patient drug-information sheet." },
      { label: "MedlinePlus Drug Info — Minoxidil Topical", url: "https://medlineplus.gov/druginfo/meds/a689003.html", description: "NIH/NLM patient drug-information sheet for topical minoxidil." },
      { label: "Drugs.com — Finasteride Side Effects", url: "https://www.drugs.com/sfx/finasteride-side-effects.html", description: "Aggregated, citation-backed reference for common, severe, and long-term side effects." },
      { label: "Drugs.com — Minoxidil Topical Side Effects", url: "https://www.drugs.com/sfx/minoxidil-topical-side-effects.html", description: "Same reference format for topical minoxidil." },
    ],
  },
  {
    num: "V",
    title: "Patient advocacy & nonprofits",
    intro: "If your hair loss is something other than pattern hair loss (alopecia areata, scarring alopecia, or a condition affecting a child), these are the people whose entire job is to support patients.",
    resources: [
      { label: "National Alopecia Areata Foundation (NAAF)", url: "https://www.naaf.org/", description: "Founded 1981; the leading US patient-advocacy and research-funding nonprofit for alopecia areata." },
      { label: "NAAF — Helpful Resources", url: "https://www.naaf.org/find-alopecia-areata-support/helpful-resources/", description: "Curated support, treatment, and insurance resources." },
      { label: "NAAF — Get Support", url: "https://www.naaf.org/find-alopecia-areata-support/", description: "Support groups, one-on-one phone support, and youth mentor programs." },
      { label: "Canadian Alopecia Areata Foundation (CANAAF)", url: "https://www.canaaf.org/", description: "Canada's national patient organization for alopecia areata." },
      { label: "CANAAF — Newly Diagnosed", url: "https://www.canaaf.org/newly-diagnosed/", description: "Onboarding resources for Canadian patients receiving a new alopecia areata diagnosis." },
      { label: "Children's Alopecia Project (CAP)", url: "https://childrensalopeciaproject.org/", description: "The only US 501(c)(3) devoted specifically to children living with alopecia." },
      { label: "Canadian Skin Patient Alliance — Alopecia", url: "https://canadianskin.ca/alopecia/58-diagnosis-and-treatment-5", description: "Pan-Canadian skin-patient advocacy organization's alopecia information." },
    ],
  },
  {
    num: "VI",
    title: "Classification systems (academic sources)",
    intro: "If you want to look up exactly what 'Norwood IV' or 'Ludwig II' means, the original papers are open-access.",
    resources: [
      { label: "Norwood 1975 — original paper", url: "https://pubmed.ncbi.nlm.nih.gov/1188424/", description: "PMID 1188424. The seminal paper defining the Norwood-Hamilton stages still used today." },
      { label: "Ludwig 1977 — original paper", url: "https://pubmed.ncbi.nlm.nih.gov/921894/", description: "PMID 921894. The British Journal of Dermatology paper defining the three-grade Ludwig scale for women." },
      { label: "Hamilton-Norwood scale — Wikipedia summary", url: "https://en.wikipedia.org/wiki/Hamilton%E2%80%93Norwood_scale", description: "Cited public reference summarizing both Hamilton's 1951 and Norwood's 1975 work." },
      { label: "Ludwig scale — Wikipedia summary", url: "https://en.wikipedia.org/wiki/Ludwig_scale", description: "Public reference summarizing the female pattern grading system." },
      { label: "Gupta & Mysore — Comprehensive review", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4812885/", description: "PMC4812885. Open-access review covering Norwood, Ludwig, Savin, BASP and other systems together." },
      { label: "Quantitative assessment of female pattern hair loss (Savin scale)", url: "https://www.sciencedirect.com/science/article/pii/S1027811715000208", description: "Peer-reviewed paper discussing the Savin density scale and its clinical use." },
    ],
  },
];

const totalResources = categories.reduce((acc, c) => acc + c.resources.length, 0);

export default function ExpertReferencesPage() {
  return (
    <>
      <PageHero
        backgroundImage="/jones-technique/hero.jpg"
        backgroundPosition="center 35%"
        figureNum="Resources"
        figureLabel="External"
        eyebrow="Expert References"
        headline={`${totalResources} sources.`}
        italicTail="None of them us."
        lead="Hair-loss research from organisations who have nothing to sell you. Medical societies, NIH/PubMed papers, regulators, mainstream academic medical centres, and patient nonprofits: every link below is to a third-party authority. We deliberately excluded competing clinics and clinic-blog content."
        metaRight={<><strong>{totalResources}</strong> outbound references<br />Curated and verified, May 2026</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">WHY THIS PAGE</span><span>Real signal, no clinic blogs</span><span className="line" /></div>
          <h2 className="fs-chapter-title">If you Google &ldquo;hair transplant,&rdquo; <em>you mostly find ads.</em></h2>
          <div className="fs-editorial">
            <p>Most of the hair-loss content online is written by clinics, including ours. The conflict of interest is structural and inescapable: clinics that publish content do so to attract patients. That doesn&rsquo;t make all clinic content wrong, but it does mean a patient looking for unbiased information needs a different starting point.</p>
            <p>This page is that starting point. Every link below goes to a medical society, a peer-reviewed paper, a national regulator, a mainstream academic medical centre, or a patient-advocacy nonprofit. The list is curated by category and each entry has a one-sentence summary so you can pick what&rsquo;s relevant to your case without having to read every link.</p>
            <p>If you find a credible authority we&rsquo;ve missed, particularly Canadian sources or international medical-society resources, let us know and we&rsquo;ll add it. The goal is genuinely useful, not exhaustive.</p>
          </div>
        </div>
      </section>

      {categories.map((cat) => (
        <section key={cat.num} className={cat.num === "II" || cat.num === "IV" || cat.num === "VI" ? "section section--paper" : "section"}>
          <div className="container" style={{ maxWidth: "880px" }}>
            <div className="fs-chapter-mark"><span className="num">CHAPTER {cat.num}</span><span>{cat.title}</span><span className="line" /></div>
            <h2 className="fs-chapter-title">{cat.title}</h2>
            {cat.intro ? (
              <div className="fs-editorial">
                <p>{cat.intro}</p>
              </div>
            ) : null}

            <div style={{ display: "grid", gap: "1rem", marginTop: "2.5rem" }}>
              {cat.resources.map((r) => (
                <a
                  key={r.url}
                  href={r.url}
                  target="_blank"
                  rel="noopener"
                  style={{
                    display: "block",
                    padding: "1.25rem 1.5rem",
                    background: cat.num === "II" || cat.num === "IV" || cat.num === "VI" ? "rgba(255,255,255,0.65)" : "var(--th-paper)",
                    border: "1px solid rgba(148, 115, 58, 0.18)",
                    borderRadius: "2px",
                    textDecoration: "none",
                  }}
                >
                  <div style={{ color: "var(--th-gold-3)", fontFamily: "var(--font-display)", fontSize: "1.0625rem", fontWeight: 600, marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    {r.label}
                    <span style={{ opacity: 0.6, fontSize: "0.75rem" }}>↗</span>
                  </div>
                  <p style={{ fontSize: "0.9375rem", lineHeight: 1.55, color: "var(--th-text-on-light)", margin: 0 }}>
                    {r.description}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>For your own case</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>
            The references above tell you how the field works. Your own case still needs a direct read. Send photos and Dr. Jones reviews personally, including, where appropriate, a referral elsewhere if our clinic isn&rsquo;t the right fit.
          </p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/resources" className="btn btn--ghost">Resources hub <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
