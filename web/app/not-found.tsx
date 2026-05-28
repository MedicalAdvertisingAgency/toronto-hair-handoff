import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export default function NotFound() {
  return (
    <>
      <PageHero
        backgroundImage="/jones-technique/hero.jpg"
        backgroundPosition="center 35%"
        figureNum="404"
        figureLabel="✦"
        eyebrow="Page Not Found"
        headline="That page"
        italicTail="doesn't exist."
        lead="Either the link is wrong or the page has moved. The links below get you to the most common destinations. If you were looking for something specific, send us a note."
        metaRight={<><>Looking for something? <strong>Try the links below</strong></><br />Or call <strong>(905) 236-1048</strong></>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "880px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>Common Destinations</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Where most patients <em>were heading.</em></h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.25rem", marginTop: "2.5rem" }}>
            <Link href="/contact/photo-consultation" style={{ display: "block", padding: "1.75rem", background: "var(--th-paper)", border: "1px solid rgba(148, 115, 58, 0.22)", borderRadius: "2px" }}>
              <div className="overline" style={{ marginBottom: "0.625rem", color: "var(--th-gold-3)" }}>Most common</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.375rem", fontWeight: 500, marginBottom: "0.625rem", color: "var(--th-text-on-light)" }}>Photo Consultation</h3>
              <p style={{ fontSize: "0.9375rem", lineHeight: 1.55, color: "var(--th-text-on-light)" }}>Send five photos. Dr. Jones reviews personally and sends back a written assessment within 48 hours.</p>
            </Link>
            <Link href="/why-toronto-hair/founding-story" style={{ display: "block", padding: "1.75rem", background: "var(--th-paper)", border: "1px solid rgba(148, 115, 58, 0.22)", borderRadius: "2px" }}>
              <div className="overline" style={{ marginBottom: "0.625rem", color: "var(--th-gold-3)" }}>The story</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.375rem", fontWeight: 500, marginBottom: "0.625rem", color: "var(--th-text-on-light)" }}>Founding Story</h3>
              <p style={{ fontSize: "0.9375rem", lineHeight: 1.55, color: "var(--th-text-on-light)" }}>Twenty-five years on record. Including the parts most clinics wouldn&rsquo;t tell you.</p>
            </Link>
            <Link href="/procedures/fue-hair-transplant" style={{ display: "block", padding: "1.75rem", background: "var(--th-paper)", border: "1px solid rgba(148, 115, 58, 0.22)", borderRadius: "2px" }}>
              <div className="overline" style={{ marginBottom: "0.625rem", color: "var(--th-gold-3)" }}>The procedure</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.375rem", fontWeight: 500, marginBottom: "0.625rem", color: "var(--th-text-on-light)" }}>FUE Hair Transplant</h3>
              <p style={{ fontSize: "0.9375rem", lineHeight: 1.55, color: "var(--th-text-on-light)" }}>The technique Dr. Jones has refined across 25+ years and 6,000+ procedures.</p>
            </Link>
            <Link href="/sitemap" style={{ display: "block", padding: "1.75rem", background: "var(--th-paper)", border: "1px solid rgba(148, 115, 58, 0.22)", borderRadius: "2px" }}>
              <div className="overline" style={{ marginBottom: "0.625rem", color: "var(--th-gold-3)" }}>Find anything</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.375rem", fontWeight: 500, marginBottom: "0.625rem", color: "var(--th-text-on-light)" }}>Sitemap</h3>
              <p style={{ fontSize: "0.9375rem", lineHeight: 1.55, color: "var(--th-text-on-light)" }}>Every page on the site, organised by section. Find whatever you were looking for.</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Or just go home</div>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/" className="btn btn--primary">Toronto.Hair home <span className="arrow">→</span></Link>
            <a href="tel:9052361048" className="btn btn--ghost">Call (905) 236-1048 <span className="arrow">→</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
