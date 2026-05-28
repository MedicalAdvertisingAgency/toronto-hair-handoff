import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Dr. Robert Jones Research & Publications | PubMed, ISHRS, Hair Restoration Literature" },
  description:
    "Dr. Robert Jones's peer-reviewed publications, ISHRS contributions, and conference presentations on hair restoration. PubMed indexed. (905) 236-1048.",
  alternates: { canonical: "/resources/research-and-publications" },
};

const publications = [
  {
    url: "https://pubmed.ncbi.nlm.nih.gov/18363725/",
    year: "2008",
    citation: "Jones R. \"Body hair transplant into wide donor scar.\"",
    journal: "Dermatologic Surgery, 2008;34(6):857",
    note: "Sole-author paper documenting the use of beard and chest hair as scalp graft donors. The technique described is now standard practice for repair cases and depleted-donor situations.",
  },
];

const ExternalIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M7 17L17 7M17 7H8M17 7V16" />
  </svg>
);

export default function ResearchPage() {
  return (
    <>
      <PageHero
        backgroundImage="/research-pubs/hero.jpg"
        backgroundPosition="center 35%"
        figureNum="Resources"
        figureLabel="✦"
        eyebrow="Research & Publications"
        headline="Peer-reviewed."
        italicTail="PubMed-indexed."
        lead="Dr. Robert Jones&rsquo;s peer-reviewed work in Dermatologic Surgery, the journal of the American Society for Dermatologic Surgery. Publicly accessible on PubMed."
        metaRight={<><>Sole author, <strong>2008 body hair transplant paper</strong></><br />Indexed on <strong>PubMed</strong></>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "880px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>Peer-Reviewed Papers</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Indexed on <em>PubMed.</em></h2>
          <div className="fs-editorial" style={{ maxWidth: "60ch" }}>
            <p>Dr. Jones&rsquo;s peer-reviewed work appears in <em>Dermatologic Surgery</em>, the journal of the American Society for Dermatologic Surgery. Indexed on PubMed and accessible via the National Library of Medicine.</p>
          </div>

          <div style={{ display: "grid", gap: "1.5rem", marginTop: "2.5rem" }}>
            {publications.map((p) => (
              <article key={p.url} style={{ padding: "2rem 2.25rem", background: "var(--th-paper)", border: "1px solid rgba(148, 115, 58, 0.25)", borderLeft: "3px solid var(--th-gold-3)", borderRadius: "2px" }}>
                <div className="overline" style={{ marginBottom: "0.875rem", color: "var(--th-gold-3)" }}>{p.year}</div>
                <p style={{ fontSize: "1rem", lineHeight: 1.6, color: "var(--th-text-on-light)", marginBottom: "0.625rem", fontFamily: "var(--font-display)", fontStyle: "italic" }}>
                  &ldquo;{p.citation}&rdquo;
                </p>
                <p style={{ fontSize: "0.9375rem", color: "var(--th-text-on-light-2)", marginBottom: "1rem", fontFamily: "var(--font-mono)", letterSpacing: "0.04em" }}>
                  {p.journal}
                </p>
                <p style={{ fontSize: "0.9375rem", lineHeight: 1.65, color: "var(--th-text-on-light)", marginBottom: "1.25rem" }}>
                  {p.note}
                </p>
                <a href={p.url} target="_blank" rel="noopener" className="btn--link" style={{ color: "var(--th-gold-3)", borderColor: "var(--th-gold-3)" }}>
                  Read on PubMed <span className="arrow">↗</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>Beyond the Papers</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Conferences. <em>Training.</em></h2>
          <div className="fs-editorial">
            <p>Beyond the formal publications, Dr. Jones&rsquo;s contribution to the hair restoration field includes <strong>twelve attended ISHRS World Congresses</strong> with multiple presentations, the <strong>2004 Little Rock demonstration</strong> that introduced large-session FUE to the broader surgical community, and ongoing <strong>training of over 100 physicians globally</strong> in the Jones Technique.</p>
          </div>
          <div style={{ marginTop: "2rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link href="/why-toronto-hair/training" className="btn btn--ghost">Surgeons We&rsquo;ve Trained <span className="arrow">→</span></Link>
            <Link href="/why-toronto-hair/credentials" className="btn btn--ghost">Full credentials <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Verifiable record</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>
            The papers, the training history, the conference record. All verifiable independently. None of it requires taking our word.
          </p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/why-toronto-hair/credentials" className="btn btn--primary">Full credentials page <span className="arrow">→</span></Link>
            <Link href="/contact/photo-consultation" className="btn btn--ghost">Send Your Photos <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
