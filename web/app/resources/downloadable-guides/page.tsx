import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Free Hair Transplant Guides (PDF) | Pre-Op, Post-Op, Candidacy | Toronto.Hair" },
  description:
    "Free downloadable PDF guides on hair restoration: pre-procedure, post-op care, candidacy, hair-loss biology. Dr. Robert Jones. (905) 236-1048.",
  alternates: { canonical: "/resources/downloadable-guides" },
};

const guides = [
  { title: "Pre-Procedure Prep Checklist", desc: "Complete checklist of what to do (and what to stop) in the two weeks before surgery: medications, alcohol, smoking, food, sleep.", coming: "PDF coming soon. See the public summary on the pre-procedure page." },
  { title: "Post-Op Care Reference", desc: "Day-by-day post-procedure care for the first two weeks: wash technique, sleeping, activity restrictions, what to expect.", coming: "PDF coming soon. See the public summary on the post-procedure page." },
  { title: "Candidacy Framework", desc: "The eight questions Dr. Jones works through in every consultation, useful as homework before booking a Zoom.", coming: "PDF coming soon. See the public Am I a Candidate page." },
  { title: "Hair Loss Biology Primer", desc: "DHT, the three growth cycles, and why pattern hair loss progresses the way it does. Plain-language education.", coming: "PDF coming soon. See DHT and Three Cycles articles." },
];

export default function DownloadableGuidesPage() {
  return (
    <>
      <PageHero
        backgroundImage="/jones-technique/hero.jpg"
        backgroundPosition="center 35%"
        figureNum="Resources"
        figureLabel="✦"
        eyebrow="Downloadable Guides"
        headline="Take it"
        italicTail="with you."
        lead="The site&rsquo;s educational content is also being prepared as downloadable PDFs, for offline reference, sharing with family, or printing as part of pre-surgery prep. Below: what&rsquo;s available and what&rsquo;s coming."
        metaRight={<><>Reviewed by <strong>Dr. Robert Jones</strong></><br />PDFs forthcoming</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "880px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>Available Guides</span><span className="line" /></div>
          <h2 className="fs-chapter-title">In production.</h2>

          <p style={{ marginTop: "1.5rem", maxWidth: "60ch", color: "var(--th-text-on-light)", fontSize: "1.0625rem", lineHeight: 1.7 }}>
            We&rsquo;re actively preparing downloadable PDFs of the most-used reference content. While the PDFs are in production, the same content is available on the relevant web pages, linked below.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.25rem", marginTop: "2.5rem" }}>
            {guides.map((g) => (
              <article key={g.title} style={{ padding: "1.75rem 2rem", background: "var(--th-paper)", border: "1px solid rgba(148, 115, 58, 0.22)", borderRadius: "2px" }}>
                <div className="overline" style={{ marginBottom: "0.625rem", color: "var(--th-gold-3)" }}>Guide</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.375rem", fontWeight: 500, lineHeight: 1.2, marginBottom: "0.875rem", color: "var(--th-text-on-light)" }}>
                  {g.title}
                </h3>
                <p style={{ fontSize: "1rem", lineHeight: 1.6, color: "var(--th-text-on-light)", marginBottom: "1rem" }}>
                  {g.desc}
                </p>
                <p style={{ fontSize: "0.875rem", color: "var(--th-text-on-light-2)", fontStyle: "italic", marginBottom: "1rem" }}>
                  {g.coming}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Until PDFs ship</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>
            The full content is on the related pages. The patient-care section covers pre-procedure, post-procedure, and follow-up. The candidacy framework is on the Am I a Candidate page. Send photos when you&rsquo;re ready for a real assessment.
          </p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/resources/blog" className="btn btn--ghost">Browse the library <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
