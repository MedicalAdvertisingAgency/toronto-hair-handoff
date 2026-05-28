import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Press & Media | Dr. Robert Jones Toronto Hair Transplant | CTV, CBC, TSN Coverage" },
  description:
    "25 years of press coverage of Dr. Robert Jones: CTV, CBC, TSN interviews, peer-reviewed publications, ISHRS Forum contributions, Gemini-winning Skin Deep role.",
  alternates: { canonical: "/why-toronto-hair/press" },
};

type Item = {
  title: string;
  outlet: string;
  date: string;
  url?: string;
  summary: string;
  quote?: string;
  verifyNote?: string;
};

const pressReleases: Item[] = [
  {
    title: "Celebrity No-Shave FUE Hair Transplant Launches in Canada",
    outlet: "Cision / CNW Newswire",
    date: "January 31, 2018",
    url: "https://www.newswire.ca/news-releases/celebrity-no-shave-fue-hair-transplant-launches-in-canada-hair-is-transplanted-without-a-shaved-donor-site-671924643.html",
    summary:
      `Dr. Jones announced as the first Canadian surgeon to bring "celebrity no-shave FUE" (a Hollywood technique that allows surgeons to extract donor follicles individually without shaving the donor strip) to Canada.`,
    quote:
      "This is changing the hair loss industry, especially for women. Finally, we have a technique where we can remove donor hairs one-by-one without shaving a large donor area. We can then transplant those single hairs into the areas of thinning hair or complete hair loss without anyone noticing. This is truly cutting edge and is taking the hair loss restoration industry by storm.",
  },
  {
    title: "Is Hair Cloning the Future of Hair Restoration?",
    outlet: "Cision / CNW Newswire",
    date: "October 10, 2018",
    url: "https://www.newswire.ca/news-releases/is-hair-cloning-the-future-of-hair-restoration-696637471.html",
    summary:
      "Dr. Jones explains a hair-cloning protocol being perfected by an international team in the UK in which approximately 50 healthy follicle cells are harvested by FUE, cryopreserved, multiplied in culture, and re-implanted. The clinic is positioned as monitoring the science for North American availability.",
    quote: "FUE hair transplant still stands as the best method for hair restoration while we wait for hair cloning to become a reality.",
  },
];

const editorial: Item[] = [
  {
    title: "Body Hair Transplant into Wide Donor Scar (Letter)",
    outlet: "Dermatologic Surgery (Wolters Kluwer / Lippincott)",
    date: "June 2008, Vol. 34, Issue 6, p. 857",
    url: "https://pubmed.ncbi.nlm.nih.gov/18363725/",
    summary:
      "Peer-reviewed letter. Dr. Jones's original report on using body hair (BHT) to fill wide strip-surgery donor scars. Frequently cited as among the earliest BHT-into-scar reports in the dermatologic literature. PMID 18363725.",
  },
  {
    title: "Dr. Robert Jones, Toronto Hair Transplant Center",
    outlet: "Medium (third-party physician profile)",
    date: "Author: Louisville Plastic Surgeon",
    url: "https://medium.com/@DrOdaniel/dr-robert-jones-toronto-hair-transplant-center-7b9eeffaf0ce",
    summary:
      `Profile-style write-up by a US-based physician colleague covering Dr. Jones's clinic, FUE pioneering work, and "The Jones Technique." Independent industry-colleague editorial.`,
  },
  {
    title: "Dockside Magazine feature",
    outlet: "Dockside Magazine (Toronto/Muskoka lifestyle)",
    date: "Date not surfaced",
    url: "https://torontohairtransplant.com/dockside-magazine/",
    summary: "Editorial placement in the Toronto/Muskoka lifestyle magazine.",
    verifyNote: "Original Dockside URL not surfaced; clinic landing page exists.",
  },
];

const television: Item[] = [
  {
    title: "Skin Deep: Medical Contributor (Recurring)",
    outlet: "Canadian Academy of Cinema & Television Award-winning lifestyle series (Slice Network Canada / Discovery International / Oxygen US)",
    date: "Broadcast in 60+ countries",
    summary:
      "Dr. Jones credited Medical Contributor on Skin Deep, winner of \"Best Lifestyle Series\" at the 16th Annual Gemini Awards. The Gemini-winning credit is a peer-conferred recognition of editorial standards across an entire show.",
  },
  {
    title: "CTV Your Morning: Live Interview on Hair-Loss Drug Research",
    outlet: "CTV / Bell Media, Your Morning",
    date: "March 6, 2019",
    url: "https://www.ctvnews.ca/health/article/cure-for-baldness-bone-drug-could-lead-to-new-hair-growth/",
    summary:
      "Live segment with Dr. Jones reacting to research showing WAY-316606, an osteoporosis compound, enhanced hair growth in lab follicles. Companion CTV News article available at the URL.",
  },
  {
    title: "TSN OverDrive: National Sports Radio Appearance",
    outlet: "TSN Radio Toronto 1050 (Bell Media) with Bryan Hayes, Jamie McLennan, Jeff O'Neill",
    date: "Aired on TSN Radio 1050",
    summary:
      `Dr. Jones joined the OverDrive crew on-air to give Jamie "Noodles" McLennan and other show regulars professional perspective on a visible hair-loss pattern and the surgical and non-surgical options available.`,
    verifyNote: "Original TSN article URL has been removed from the TSN site; broadcast segment is referenced in clinic archives.",
  },
  {
    title: "CBC News: Scalp Micropigmentation Feature",
    outlet: "CBC News (Toronto regional)",
    date: "Date not surfaced",
    summary: "Dr. Jones interviewed on CBC News about scalp micropigmentation, including its role in camouflaging strip-surgery donor scarring and creating apparent density.",
    verifyNote: "Original CBC URL not surfaced; broadcast segment cited in Dr. Jones's bio archives.",
  },
  {
    title: "Canada AM (CTV): Recurring Interviews",
    outlet: "CTV, Canada AM (national breakfast show)",
    date: "Multiple segments across the early-to-mid 2010s",
    summary: "Dr. Jones featured on Canada AM in multiple segments on hair restoration before the show ended in 2016.",
    verifyNote: "Cited in clinic biographies; specific segment URLs not surfaced. Verification recommended.",
  },
];

const tradePress: Item[] = [
  {
    title: `Hair Transplant Forum International: "Ask the Fellows" Panel`,
    outlet: "ISHRS Hair Transplant Forum International",
    date: "January 2016 (Vol. 26, Issue 1)",
    url: "https://www.ishrs-htforum.org/content/26/1",
    summary: "Dr. Jones quoted as one of the FISHRS Fellows in the issue's \"Ask the Fellows\" feature, an industry-peer panel reflecting on technique and case selection.",
  },
  {
    title: "HairSite: Featured Physician (10+ years)",
    outlet: "HairSite.com (international hair-restoration patient/practitioner portal)",
    date: "Long-running",
    url: "https://hairsite.com/doctor/toronto/dr-jones-hair-transplant/",
    summary: "Long-standing featured-physician profile and advisory-board contributor at HairSite, an independent hair-restoration portal that has named Dr. Jones's clinic the No. 1 hair transplant facility in the Toronto area.",
  },
  {
    title: "Hair Restoration Network: Long-Running Patient-Community Threads",
    outlet: "HairRestorationNetwork.com",
    date: "Multi-year",
    url: "https://www.hairrestorationnetwork.com/topic/769-potential-recommendation-of-dr-robert-jones-of-ontario/",
    summary: "Multiple long-running threads on the largest English-language patient hair-restoration community discussing cases and consultation experiences with Dr. Jones.",
  },
  {
    title: "RealSelf: Verified Provider with Expert Q&A Status",
    outlet: "RealSelf (independent third-party patient platform)",
    date: "Active provider profile",
    url: "https://www.realself.com/dr/robert-jones-oakville-on",
    summary: "RealSelf verified-provider profile with patient reviews, before/after gallery (146 photos), 201 Q&A answers personally provided by Dr. Jones, and Expert Q&A status on the platform.",
  },
];

const recognition: Item[] = [
  {
    title: "ISHRS Fellow (FISHRS) since 2015",
    outlet: "International Society of Hair Restoration Surgery, peer-conferred designation",
    date: "Member since 1996, Fellow since 2015",
    url: "https://ishrs.org/doctor/35503/",
    summary: "Fellow of the International Society of Hair Restoration Surgery, a peer-conferred designation recognising sustained excellence in the specialty. Dr. Jones has attended 12 ISHRS World Congresses with multiple presentations.",
  },
  {
    title: "ABHRS Diplomate, Certified 2010, Recertified 2020",
    outlet: "American Board of Hair Restoration Surgery",
    date: "2010 / 2020",
    url: "https://abhrs.org/directory/listing/robert-g-jones-md",
    summary: "Board-certified Diplomate of the American Board of Hair Restoration Surgery, the only psychometrically validated specialty-board exam dedicated to hair restoration surgery, with approximately 270 Diplomates worldwide.",
  },
  {
    title: "16th Annual Gemini Award: Best Lifestyle Series (Skin Deep)",
    outlet: "Canadian Academy of Cinema & Television",
    date: "Award credited to Dr. Jones as Medical Contributor on the winning series",
    summary: "Dr. Jones's recurring role as Medical Contributor on Skin Deep contributed to the show's Gemini Award for Best Lifestyle Series, the Canadian Academy of Cinema & Television's top recognition in the category.",
  },
  {
    title: `HairSite: "No. 1 hair transplant facility in the Toronto area"`,
    outlet: "HairSite.com (international patient/practitioner portal)",
    date: "Long-running editorial recognition",
    url: "https://hairsite.com/doctor/toronto/dr-jones-hair-transplant/",
    summary: "Editorial recognition by HairSite, a long-running international hair-restoration portal independent of any clinic.",
  },
  {
    title: "FUE Milestones",
    outlet: "Multiple industry sources",
    date: "2003 / 2004",
    summary:
      "First surgeon worldwide to perform large-session FUE (1,000+ grafts) in 2003. First to perform a live demonstration FUE surgery at a hair-transplant conference in Little Rock, Arkansas in 2004.",
  },
];

const ExternalIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M7 17L17 7M17 7H8M17 7V16" />
  </svg>
);

const ItemCard = ({ item, lightBg }: { item: Item; lightBg?: boolean }) => (
  <article
    style={{
      padding: "1.5rem 1.75rem",
      background: lightBg ? "rgba(255,255,255,0.65)" : "var(--th-paper)",
      border: "1px solid rgba(148, 115, 58, 0.22)",
      borderLeft: "3px solid var(--th-gold-3)",
      borderRadius: "2px",
    }}
  >
    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6875rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--th-text-on-light-2)", marginBottom: "0.75rem" }}>
      {item.outlet} · {item.date}
    </div>
    <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", fontWeight: 600, color: "var(--th-gold-3)", marginBottom: "0.75rem", lineHeight: 1.3 }}>
      {item.title}
    </h3>
    <p style={{ fontSize: "0.9375rem", lineHeight: 1.6, color: "var(--th-text-on-light)", margin: "0 0 1rem" }}>{item.summary}</p>
    {item.quote ? (
      <blockquote style={{ fontStyle: "italic", fontFamily: "var(--font-italic)", fontSize: "0.9375rem", lineHeight: 1.65, color: "var(--th-text-on-light)", margin: "1rem 0", padding: "0.75rem 1rem", borderLeft: "2px solid rgba(148,115,58,0.4)" }}>
        &ldquo;{item.quote}&rdquo;
      </blockquote>
    ) : null}
    {item.verifyNote ? (
      <p style={{ fontSize: "0.75rem", lineHeight: 1.5, color: "var(--th-text-on-light-2)", fontStyle: "italic", margin: "0.5rem 0 1rem" }}>
        ↳ {item.verifyNote}
      </p>
    ) : null}
    {item.url ? (
      <a href={item.url} target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)", fontSize: "0.875rem", fontWeight: 500 }}>
        Read on {new URL(item.url).hostname.replace("www.", "")} <span style={{ fontSize: "0.75rem", opacity: 0.7 }}>↗</span>
      </a>
    ) : null}
  </article>
);

export default function PressPage() {
  return (
    <>
      <PageHero
        backgroundImage="/press/hero.jpg"
        backgroundPosition="center 30%"
        figureNum="On the Record"
        figureLabel="✦"
        eyebrow="Press & Media"
        headline="Twenty-five years."
        italicTail="In the public record."
        lead="Public-record media coverage of Dr. Robert Jones across 25+ years: Cision press releases, CTV / TSN / CBC television and radio interviews, peer-reviewed dermatologic-surgery publications, ISHRS Forum contributions, the Gemini-winning Skin Deep medical-contributor role, and independent industry profiles. Each item links to the original source."
        metaRight={
          <>
            <strong>22 sourced citations</strong>
            <br />
            Across television, radio, peer-reviewed, and trade press
          </>
        }
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "880px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>Press Releases</span><span className="line" /></div>
          <h2 className="fs-chapter-title">On the <em>wire.</em></h2>
          <div style={{ display: "grid", gap: "1.25rem", marginTop: "2.5rem" }}>
            {pressReleases.map((item) => (
              <ItemCard key={item.title} item={item} />
            ))}
            <p style={{ fontSize: "0.875rem", color: "var(--th-text-on-light-2)", margin: "1rem 0 0", fontStyle: "italic" }}>
              Full Cision feed: <a href="https://www.newswire.ca/news/dr.-robert-jones/" target="_blank" rel="noopener" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>newswire.ca/news/dr.-robert-jones</a>
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "880px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>Television & Radio</span><span className="line" /></div>
          <h2 className="fs-chapter-title">National <em>broadcast.</em></h2>
          <p style={{ marginTop: "1.5rem", maxWidth: "62ch", color: "var(--th-text-on-dark)", fontSize: "1.0625rem", lineHeight: 1.7, marginBottom: "2rem" }}>
            Dr. Jones is a recurring contributor across major Canadian broadcast outlets, most notably as a credited Medical Contributor on the Gemini Award-winning lifestyle series Skin Deep, which was broadcast in 60+ countries.
          </p>
          <div style={{ display: "grid", gap: "1.25rem", marginTop: "2rem" }}>
            {television.map((item) => (
              <ItemCard key={item.title} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "880px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>Peer-Reviewed & Trade Press</span><span className="line" /></div>
          <h2 className="fs-chapter-title">In the <em>literature.</em></h2>
          <div style={{ display: "grid", gap: "1.25rem", marginTop: "2.5rem" }}>
            {tradePress.map((item) => (
              <ItemCard key={item.title} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "880px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER IV</span><span>Editorial & Online</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Independent <em>profiles.</em></h2>
          <div style={{ display: "grid", gap: "1.25rem", marginTop: "2.5rem" }}>
            {editorial.map((item) => (
              <ItemCard key={item.title} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "880px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER V</span><span>Industry Recognition</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Peer-conferred <em>credentials.</em></h2>
          <div style={{ display: "grid", gap: "1.25rem", marginTop: "2.5rem" }}>
            {recognition.map((item) => (
              <ItemCard key={item.title} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">FOR PRESS</span><span>Media inquiries</span><span className="line" /></div>
          <h2 className="fs-chapter-title">If you&rsquo;re writing <em>about hair restoration.</em></h2>
          <div className="fs-editorial">
            <p>Dr. Jones is available for editorial commentary on hair-restoration technique, FUE history, the Canadian regulatory environment, the international hair-tourism market (including the 2025 Istanbul incidents), and the science of medical hair-loss treatments. Print, broadcast, and podcast inquiries welcome.</p>
            <p>For press contact, write to <a href="mailto:drrobertjoneshair@gmail.com" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>drrobertjoneshair@gmail.com</a> or call <a href="tel:9052361048" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>(905) 236-1048</a>. We respond to legitimate press inquiries within one business day.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>For your own consultation</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>
            Twenty-five years of public-record commentary is one signal. The verifiable patient case archive on RealSelf and RateMDs is another. The simplest path is to send photos and let Dr. Jones review your case directly.
          </p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/results/reviews" className="btn btn--ghost">Patient reviews <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
