const SITE_URL = "https://toronto.hair";

const organization = {
  "@context": "https://schema.org",
  "@type": ["Organization", "MedicalBusiness", "MedicalClinic"],
  "@id": `${SITE_URL}/#organization`,
  name: "Toronto.Hair",
  alternateName: ["Toronto Hair", "Toronto Hair Transplant", "Dr. Robert Jones Hair Transplant"],
  url: SITE_URL,
  logo: `${SITE_URL}/og-image.jpg`,
  image: `${SITE_URL}/og-image.jpg`,
  description:
    "Founded by Dr. Robert Jones, ABHRS Diplomate and ISHRS Fellow who performed the world's first large-session FUE in 2003. Surgeon-led hair restoration in Oakville, serving Toronto and the Greater Toronto Area.",
  slogan: "The hair you should have had.",
  founder: {
    "@id": `${SITE_URL}/#dr-robert-jones`,
  },
  medicalSpecialty: ["Surgery", "DermatologicSurgery", "Plastic surgery", "Hair restoration"],
  availableService: [
    { "@type": "MedicalProcedure", name: "FUE Hair Transplant", url: `${SITE_URL}/procedures/fue-hair-transplant` },
    { "@type": "MedicalProcedure", name: "FUT Hair Transplant", url: `${SITE_URL}/procedures/fut-hair-transplant` },
    { "@type": "MedicalProcedure", name: "Eyebrow Transplant", url: `${SITE_URL}/procedures/eyebrow-transplant` },
    { "@type": "MedicalProcedure", name: "Beard Transplant", url: `${SITE_URL}/procedures/beard-transplant` },
    { "@type": "MedicalProcedure", name: "Female Hair Transplant", url: `${SITE_URL}/procedures/female-hair-transplant` },
    { "@type": "MedicalProcedure", name: "Repair and Revision Hair Transplant", url: `${SITE_URL}/procedures/repair-and-revision` },
    { "@type": "MedicalProcedure", name: "Body Hair Transplant", url: `${SITE_URL}/procedures/fue-hair-transplant/body-hair-transplant` },
    { "@type": "MedicalProcedure", name: "Large-Session FUE", url: `${SITE_URL}/procedures/fue-hair-transplant/large-session-fue` },
    { "@type": "MedicalProcedure", name: "No-Shave FUE", url: `${SITE_URL}/procedures/fue-hair-transplant/no-shave-fue` },
    { "@type": "MedicalTherapy", name: "Platelet-Rich Plasma (PRP) Therapy", url: `${SITE_URL}/non-surgical/prp` },
    { "@type": "MedicalTherapy", name: "Low-Level Laser Therapy (LLLT)", url: `${SITE_URL}/non-surgical/low-level-laser-therapy` },
    { "@type": "MedicalTherapy", name: "Finasteride", url: `${SITE_URL}/non-surgical/finasteride` },
    { "@type": "MedicalTherapy", name: "Minoxidil", url: `${SITE_URL}/non-surgical/minoxidil` },
    { "@type": "MedicalTherapy", name: "Scalp Micropigmentation", url: `${SITE_URL}/non-surgical/scalp-micropigmentation` },
    { "@type": "MedicalTherapy", name: "Exosome Therapy", url: `${SITE_URL}/non-surgical/exosomes` },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "1495 Cornwall Rd, Suite 31",
    addressLocality: "Oakville",
    addressRegion: "ON",
    postalCode: "L6J 0B2",
    addressCountry: "CA",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 43.4675,
    longitude: -79.6877,
  },
  telephone: "+1-905-236-1048",
  email: "drrobertjoneshair@gmail.com",
  priceRange: "$$$$",
  areaServed: [
    { "@type": "City", name: "Toronto" },
    { "@type": "City", name: "Oakville" },
    { "@type": "City", name: "Mississauga" },
    { "@type": "City", name: "Hamilton" },
    { "@type": "City", name: "Burlington" },
    { "@type": "City", name: "Brampton" },
    { "@type": "City", name: "Vaughan" },
    { "@type": "City", name: "Markham" },
    { "@type": "City", name: "Richmond Hill" },
    { "@type": "City", name: "Ottawa" },
    { "@type": "City", name: "London" },
    { "@type": "City", name: "Kitchener-Waterloo" },
    { "@type": "City", name: "Niagara" },
    { "@type": "City", name: "Barrie" },
    { "@type": "City", name: "Windsor" },
    { "@type": "AdministrativeArea", name: "Ontario" },
    { "@type": "Country", name: "Canada" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "17:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.6",
    bestRating: "5",
    worstRating: "1",
    ratingCount: "631",
    reviewCount: "631",
  },
  sameAs: [
    "https://www.realself.com/dr/robert-jones-oakville-on",
    "https://www.ratemds.com/doctor-ratings/3352151/Dr-Robert-Jones-Oakville-ON.html",
    "https://ishrs.org/doctor/35503",
    "https://abhrs.org/directory/listing/robert-g-jones-md",
    "https://register.cpso.on.ca/physician-info/?cpsonum=31693",
    "https://reviews.birdeye.com/toronto-hair-transplant-centre-155620686486337",
  ],
};

const physician = {
  "@context": "https://schema.org",
  "@type": "Physician",
  "@id": `${SITE_URL}/#dr-robert-jones`,
  name: "Dr. Robert Jones",
  givenName: "Robert",
  familyName: "Jones",
  honorificPrefix: "Dr.",
  honorificSuffix: "MD, FISHRS",
  alternateName: ["Dr. Robert G. Jones", "Robert Glyn Jones"],
  jobTitle: "Hair Restoration Surgeon, Founder of Toronto.Hair",
  url: `${SITE_URL}/why-toronto-hair/medical-director`,
  image: `${SITE_URL}/jones-technique/hero.jpg`,
  description:
    "Performed the world's first large-session FUE in 2003. ABHRS Diplomate (2010, recertified 2020). ISHRS Fellow (FISHRS) since 2015. Over 6,000 procedures across a 25+ year practice. Trained 100+ physicians globally.",
  worksFor: { "@id": `${SITE_URL}/#organization` },
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "McMaster University",
    department: "Department of Medicine",
  },
  hasCredential: [
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "license",
      name: "CPSO License",
      identifier: "CPSO #31693",
      recognizedBy: { "@type": "Organization", name: "College of Physicians and Surgeons of Ontario" },
    },
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "certification",
      name: "ABHRS Diplomate",
      recognizedBy: { "@type": "Organization", name: "American Board of Hair Restoration Surgery" },
    },
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "fellowship",
      name: "Fellow, International Society of Hair Restoration Surgery (FISHRS)",
      recognizedBy: { "@type": "Organization", name: "International Society of Hair Restoration Surgery" },
    },
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "certification",
      name: "CCFP - Certificant of the College of Family Physicians of Canada",
    },
  ],
  medicalSpecialty: ["Surgery", "Hair restoration", "DermatologicSurgery"],
  award: [
    "First surgeon worldwide to perform large-session FUE (>1,000 grafts), 2003",
    "First in Canada to launch celebrity no-shave FUE, 2018",
  ],
  knowsLanguage: ["en-CA"],
  memberOf: [
    { "@type": "Organization", name: "International Society of Hair Restoration Surgery", url: "https://ishrs.org" },
    { "@type": "Organization", name: "American Board of Hair Restoration Surgery", url: "https://abhrs.org" },
    { "@type": "Organization", name: "College of Physicians and Surgeons of Ontario", url: "https://www.cpso.on.ca" },
    { "@type": "Organization", name: "College of Family Physicians of Canada" },
  ],
  workLocation: {
    "@id": `${SITE_URL}/#organization`,
  },
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "Toronto.Hair",
  description: "Surgeon-led hair restoration in Oakville and the Greater Toronto Area, founded by Dr. Robert Jones.",
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en-CA",
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/sitemap?q={search_term_string}` },
    "query-input": "required name=search_term_string",
  },
};

export function StructuredData() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(physician) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
    </>
  );
}

export type BreadcrumbItem = { name: string; url: string };

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${SITE_URL}${item.url}`,
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />;
}

export type FAQItem = { question: string; answer: string };

export function FAQSchema({ items }: { items: FAQItem[] }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />;
}

export function MedicalProcedureSchema({
  name,
  description,
  url,
  recoveryTime,
}: {
  name: string;
  description: string;
  url: string;
  recoveryTime?: string;
}) {
  const ld: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name,
    description,
    url: url.startsWith("http") ? url : `${SITE_URL}${url}`,
    procedureType: "https://schema.org/SurgicalProcedure",
    bodyLocation: "Scalp",
    preparation: "Photo consultation, written candidacy assessment, in-person or Zoom pre-op review.",
    followup: "Photo follow-up at 1, 3, 6, and 12 months.",
    performer: { "@id": `${SITE_URL}/#dr-robert-jones` },
    location: { "@id": `${SITE_URL}/#organization` },
  };
  if (recoveryTime) {
    ld.expectedPrognosis = recoveryTime;
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />;
}
