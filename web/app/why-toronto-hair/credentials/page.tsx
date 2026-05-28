import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Dr. Robert Jones Credentials | ABHRS, ISHRS Fellow, CPSO #31693 | Toronto Hair Transplant" },
  description:
    "Dr. Robert Jones credentials: ABHRS Diplomate, ISHRS Fellow (FISHRS), CPSO #31693, CCFP, McMaster MD. PubMed publications. Verifiable on every public registry.",
  alternates: { canonical: "/why-toronto-hair/credentials" },
  openGraph: {
    title: "Credentials & Publications: Dr. Robert Jones",
    description: "Verifiable credentials cross-checkable on ABHRS, ISHRS, CPSO public registers.",
    url: "/why-toronto-hair/credentials",
    type: "article",
  },
};

const credentials: { abbr: string; full: string; verifyUrl?: string; verifyLabel?: string }[] = [
  {
    abbr: "MD",
    full: "Doctor of Medicine, McMaster University, Department of Medicine, graduated 1979.",
  },
  {
    abbr: "CCFP",
    full: "Certificant, College of Family Physicians of Canada.",
  },
  {
    abbr: "CPSO #31693",
    full: "Licensed in good standing, College of Physicians and Surgeons of Ontario.",
    verifyUrl: "https://register.cpso.on.ca/physician-info/?cpsonum=31693",
    verifyLabel: "CPSO public register",
  },
  {
    abbr: "ABHRS",
    full: "Diplomate, American Board of Hair Restoration Surgery, certified 2010, recertified 2020. The only psychometrically validated specialty-board exam dedicated to hair restoration surgery (~270 Diplomates worldwide).",
    verifyUrl: "https://abhrs.org/directory/listing/robert-g-jones-md",
    verifyLabel: "ABHRS Diplomate directory",
  },
  {
    abbr: "ISHRS",
    full: "Member in good standing, International Society of Hair Restoration Surgery, since 1996. Twelve attended ISHRS World Congresses with multiple presentations.",
    verifyUrl: "https://ishrs.org/doctor/35503/",
    verifyLabel: "ISHRS member profile",
  },
  {
    abbr: "FISHRS",
    full: "Fellow, International Society of Hair Restoration Surgery, peer-conferred designation since 2015. Recognises sustained leadership, peer-reviewed publication, and contribution to the field.",
    verifyUrl: "https://ishrs.org/doctor/35503/",
    verifyLabel: "ISHRS Fellow profile",
  },
  {
    abbr: "Harvard / Loyola",
    full: "Continuing education in cosmetic laser surgery at Harvard Medical School and Loyola University.",
  },
];

const publications: { citation: string; journal: string; note: string; url: string; urlLabel: string }[] = [
  {
    citation: "Jones R. Body Hair Transplant into Wide Donor Scar.",
    journal: "Dermatologic Surgery, Vol. 34, Issue 6, June 2008, p. 857.",
    note: "Single-author letter. Original report on using body hair (BHT) to fill wide strip-surgery donor scars. Frequently cited as among the earliest BHT-into-scar reports in the dermatologic literature. PubMed ID: 18363725.",
    url: "https://pubmed.ncbi.nlm.nih.gov/18363725/",
    urlLabel: "PubMed (PMID 18363725)",
  },
  {
    citation: "Jones R. Featured Fellow, Ask the Fellows panel.",
    journal: "Hair Transplant Forum International, January 2016 (Vol. 26, Issue 1).",
    note: "Industry-peer panel reflecting on technique and case selection.",
    url: "https://www.ishrs-htforum.org/content/26/1",
    urlLabel: "Hair Transplant Forum, Vol. 26 Issue 1",
  },
];

const firsts: { year: string; title: string; detail: string }[] = [
  {
    year: "2003",
    title: "First large-session FUE worldwide",
    detail: "Performed the world's first large-session FUE: over 1,000 grafts in a single day. Pre-2003, FUE sessions were typically limited to a few hundred grafts.",
  },
  {
    year: "2004",
    title: "First public live-FUE demonstration",
    detail: "Performed the first live demonstration of FUE surgery at a hair transplant conference in Little Rock, Arkansas, introducing the technique to the broader surgical community.",
  },
  {
    year: "2008",
    title: "First peer-reviewed BHT-into-scar report",
    detail: "Published one of the first peer-reviewed reports on using body hair to fill strip-surgery donor scars in Dermatologic Surgery.",
  },
  {
    year: "2018",
    title: "First in Canada: celebrity no-shave FUE",
    detail: "Launched no-shave FUE (performing FUE without shaving the donor area) in Canada. Cision/Newswire press release dated January 31, 2018.",
  },
  {
    year: "2010s",
    title: "Among first to combine PRP + ACell",
    detail: "Among the first surgeons in the world to combine platelet-rich plasma with the ACell cell-regeneration compound for non-surgical hair-loss treatment.",
  },
];

const teaching: { title: string; detail: string }[] = [
  {
    title: "100+ physicians trained globally",
    detail: "Personally trained over 100 hair restoration surgeons across Africa, Asia, Australia, Europe, and North America. Many continue to practise the Jones Technique today.",
  },
  {
    title: "12 ISHRS World Congresses attended",
    detail: "Multiple presentations across 12 attended ISHRS World Congresses, the field's principal annual gathering.",
  },
  {
    title: "Hands-on Oakville observerships",
    detail: "Surgeons from around the world have travelled to the Oakville clinic to observe and learn the Jones Technique directly.",
  },
];

export default function CredentialsPage() {
  return (
    <>
      <PageHero
        backgroundImage="/credentials/hero.jpg"
        backgroundPosition="center 35%"
        figureNum="On the Record"
        figureLabel="Verifiable"
        eyebrow="Credentials & Publications"
        headline="Boards. Fellowships."
        italicTail="Peer-reviewed papers."
        lead="The full credentialing record. Cross-checkable on the ABHRS, ISHRS, and CPSO public registers. Publications indexed on PubMed. Every claim below has a source link; none of them require you to take our word."
        metaRight={
          <>
            <strong>CPSO #31693</strong>
            <br />ABHRS Diplomate · ISHRS Fellow
            <br />25+ years of peer-reviewed practice
          </>
        }
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "880px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>Boards & Fellowships</span><span className="line" /></div>
          <h2 className="fs-chapter-title">The credentials, <em>cross-checkable.</em></h2>
          <p style={{ marginTop: "1.5rem", maxWidth: "62ch", marginBottom: "2rem", color: "var(--th-text-on-light)", fontSize: "1.0625rem", lineHeight: 1.7 }}>
            Each credential below is independently verifiable on the relevant public register. Where a verification link exists, it&rsquo;s included alongside the entry.
          </p>
          <div style={{ display: "grid", gap: "1rem", marginTop: "2rem" }}>
            {credentials.map((c) => (
              <article
                key={c.abbr}
                className="row-200-1fr"
                style={{
                  padding: "1.5rem 1.75rem",
                  background: "var(--th-paper)",
                  border: "1px solid rgba(148, 115, 58, 0.22)",
                  borderLeft: "3px solid var(--th-gold-3)",
                  borderRadius: "2px",
                }}
              >
                <div
                  style={{
                    color: "var(--th-gold-3)",
                    fontFamily: "var(--font-mono)",
                    letterSpacing: "0.1em",
                    fontWeight: 600,
                    fontSize: "0.9375rem",
                  }}
                >
                  {c.abbr}
                </div>
                <div>
                  <p style={{ fontSize: "0.9375rem", lineHeight: 1.6, color: "var(--th-text-on-light)", margin: 0 }}>
                    {c.full}
                  </p>
                  {c.verifyUrl ? (
                    <a
                      href={c.verifyUrl}
                      target="_blank"
                      rel="noopener"
                      style={{
                        display: "inline-block",
                        marginTop: "0.75rem",
                        fontSize: "0.8125rem",
                        color: "var(--th-gold-3)",
                        borderBottom: "1px solid rgba(148,115,58,0.4)",
                      }}
                    >
                      Verify on {c.verifyLabel} ↗
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "880px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>Selected Publications</span><span className="line" /></div>
          <h2 className="fs-chapter-title">In the <em>literature.</em></h2>
          <p style={{ marginTop: "1.5rem", maxWidth: "62ch", marginBottom: "2rem", color: "var(--th-text-on-dark)", fontSize: "1.0625rem", lineHeight: 1.7 }}>
            Indexed in PubMed and the ISHRS Hair Transplant Forum International archive. Each citation links to the canonical record.
          </p>
          <div style={{ display: "grid", gap: "1.25rem", marginTop: "2rem" }}>
            {publications.map((p) => (
              <article
                key={p.citation}
                style={{
                  padding: "1.75rem 2rem",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(180, 145, 70, 0.25)",
                  borderLeft: "3px solid var(--th-gold-light)",
                  borderRadius: "2px",
                }}
              >
                <p style={{ fontSize: "1rem", lineHeight: 1.6, color: "var(--th-text-on-dark)", marginBottom: "0.5rem" }}>{p.citation}</p>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.75rem",
                    letterSpacing: "0.12em",
                    color: "var(--th-gold-light)",
                    marginBottom: "0.75rem",
                  }}
                >
                  {p.journal}
                </div>
                <p style={{ fontSize: "0.9375rem", lineHeight: 1.55, color: "var(--th-text-on-dark)", marginBottom: "1rem" }}>{p.note}</p>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener"
                  style={{
                    display: "inline-block",
                    fontSize: "0.875rem",
                    color: "var(--th-gold-light)",
                    borderBottom: "1px solid rgba(180,145,70,0.4)",
                  }}
                >
                  {p.urlLabel} ↗
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "880px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>Firsts & Milestones</span><span className="line" /></div>
          <h2 className="fs-chapter-title">The chronology <em>that distinguishes the practice.</em></h2>
          <ol className="fs-timeline" style={{ marginTop: "2.5rem" }}>
            {firsts.map((f) => (
              <li key={f.year} className="fs-timeline-item">
                <div className="fs-timeline-year">{f.year}</div>
                <h3>{f.title}</h3>
                <p>{f.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "880px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER IV</span><span>Teaching Record</span><span className="line" /></div>
          <h2 className="fs-chapter-title">A teachable, <em>replicable methodology.</em></h2>
          <div style={{ display: "grid", gap: "1.25rem", marginTop: "2.5rem" }}>
            {teaching.map((t) => (
              <article
                key={t.title}
                style={{
                  padding: "1.5rem 1.75rem",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(180, 145, 70, 0.2)",
                  borderRadius: "2px",
                }}
              >
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.125rem", fontWeight: 500, color: "var(--th-gold-light)", marginBottom: "0.5rem" }}>{t.title}</h3>
                <p style={{ fontSize: "0.9375rem", lineHeight: 1.6, color: "var(--th-text-on-dark)", margin: 0 }}>{t.detail}</p>
              </article>
            ))}
          </div>
          <div style={{ marginTop: "2rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link href="/why-toronto-hair/training" className="btn btn--ghost">Surgeons we&rsquo;ve trained <span className="arrow">→</span></Link>
            <Link href="/why-toronto-hair/the-jones-technique" className="btn btn--ghost">The Jones Technique <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER V</span><span>Where to Verify</span><span className="line" /></div>
          <h2 className="fs-chapter-title">None of this <em>requires our word.</em></h2>
          <div className="fs-editorial">
            <p>Each public register below independently lists Dr. Jones&rsquo;s credentialing. Click through and verify directly:</p>
            <ul style={{ display: "grid", gap: "0.875rem", listStyle: "none", padding: 0, margin: "1.5rem 0 0" }}>
              <li style={{ paddingLeft: "1.5rem", borderLeft: "2px solid rgba(148,115,58,0.35)" }}>
                <a href="https://register.cpso.on.ca/physician-info/?cpsonum=31693" target="_blank" rel="noopener" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)", fontSize: "0.9375rem" }}>
                  CPSO public register: CPSO #31693, Robert Glyn Jones ↗
                </a>
              </li>
              <li style={{ paddingLeft: "1.5rem", borderLeft: "2px solid rgba(148,115,58,0.35)" }}>
                <a href="https://abhrs.org/directory/listing/robert-g-jones-md" target="_blank" rel="noopener" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)", fontSize: "0.9375rem" }}>
                  ABHRS Diplomate directory: Robert G. Jones, MD ↗
                </a>
              </li>
              <li style={{ paddingLeft: "1.5rem", borderLeft: "2px solid rgba(148,115,58,0.35)" }}>
                <a href="https://ishrs.org/doctor/35503/" target="_blank" rel="noopener" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)", fontSize: "0.9375rem" }}>
                  ISHRS member profile: Robert Jones, MD, FISHRS ↗
                </a>
              </li>
              <li style={{ paddingLeft: "1.5rem", borderLeft: "2px solid rgba(148,115,58,0.35)" }}>
                <a href="https://pubmed.ncbi.nlm.nih.gov/18363725/" target="_blank" rel="noopener" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)", fontSize: "0.9375rem" }}>
                  PubMed: BHT-into-scar paper (PMID 18363725, 2008) ↗
                </a>
              </li>
              <li style={{ paddingLeft: "1.5rem", borderLeft: "2px solid rgba(148,115,58,0.35)" }}>
                <Link href="/why-toronto-hair/press" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)", fontSize: "0.9375rem" }}>
                  Press &amp; media archive: 22 sourced citations
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>For your case</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>
            Verify the credentials. Read the publications. Then send photos when you&rsquo;re ready. Dr. Jones reviews personally and the written assessment lands within 48 hours.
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
