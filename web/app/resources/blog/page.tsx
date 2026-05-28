import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Hair Restoration Blog | Toronto Hair Transplant Education | Reviewed by Dr. Robert Jones" },
  description:
    "Plain-language hair restoration articles, reviewed by Dr. Robert Jones, ABHRS Diplomate. Education, not marketing. Free consult: (905) 236-1048.",
  alternates: { canonical: "/resources/blog" },
};

const articles = [
  { href: "/hair-loss/dht-and-hair-loss", title: "DHT and Hair Loss", category: "Biology", excerpt: "The hormone behind pattern baldness. Why finasteride works, why donor hair lasts forever. The biology, plainly." },
  { href: "/hair-loss/3-cycles-of-hair-growth", title: "The Three Cycles of Hair Growth", category: "Biology", excerpt: "Anagen, catagen, telogen. Why post-op shed is normal, why medications take months, why patience matters." },
  { href: "/hair-loss/am-i-a-candidate", title: "Am I a Candidate for Hair Restoration?", category: "Self-Assessment", excerpt: "Eight honest questions Dr. Jones works through in every consultation: the framework for thinking about whether you're a surgical candidate." },
  { href: "/hair-loss/male-pattern-baldness/norwood-scale-explained", title: "The Norwood Scale, Plainly", category: "Reference", excerpt: "Seven stages of male pattern hair loss with clinical considerations for each, and what to do at every stage." },
  { href: "/hair-loss/female-pattern-hair-loss/ludwig-scale-explained", title: "The Ludwig Scale", category: "Reference", excerpt: "Female pattern hair loss has its own classification: three stages from mild diffuse thinning to advanced loss." },
  { href: "/hair-loss/causes/telogen-effluvium", title: "Telogen Effluvium: The Shed That Comes Back", category: "Causes", excerpt: "Stress-driven, illness-driven, postpartum shedding. Almost always temporary, almost always resolves within 12 months." },
  { href: "/hair-loss/causes/postpartum-hair-loss", title: "Postpartum Hair Loss", category: "Causes", excerpt: "After-birth shedding is normal, hormonal, and almost always reverses within a year. Here's the framework." },
  { href: "/hair-loss/causes/menopause-hair-loss", title: "Menopause Hair Loss", category: "Causes", excerpt: "Hormonal change drives real thinning, sometimes reversible, sometimes the unmasking of female pattern. Telling them apart." },
  { href: "/non-surgical/finasteride", title: "Finasteride: Most-Studied Therapy", category: "Treatment", excerpt: "Honest framework for what finasteride does, what the side-effect data actually shows, and how it fits with surgery." },
  { href: "/non-surgical/prp", title: "PRP for Hair: Where the Evidence Is", category: "Treatment", excerpt: "Platelet-rich plasma works modestly in the right candidate. The honest research summary, not the marketing pitch." },
  { href: "/why-toronto-hair/the-jones-technique", title: "The Jones Technique", category: "Methodology", excerpt: "The four pillars: hairline first, large-session FUE when appropriate, surgeon-supervised always, donor-area preserved for life." },
  { href: "/patients/your-journey/stage-1-understanding-hair-loss", title: "Where the Patient Journey Actually Starts", category: "Journey", excerpt: "Most patients arrive long before they're ready for surgery. The first job is figuring out what's happening." },
];

export default function BlogPage() {
  return (
    <>
      <PageHero
        backgroundImage="/blog/hero.jpg"
        backgroundPosition="center 30%"
        figureNum="Resources"
        figureLabel="✦"
        eyebrow="Blog"
        headline="Plain language."
        italicTail="No advertorials."
        lead="Articles on hair loss, treatment, and recovery, written and reviewed by Dr. Robert Jones. Education, not marketing. The encyclopedia we wish existed when we started reading about this."
        metaRight={<><>Reviewed by <strong>Dr. Robert Jones</strong></><br />{articles.length} articles · expanding</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "1080px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>The Library</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Read by topic. <em>Reviewed by surgeon.</em></h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.25rem", marginTop: "2.5rem" }}>
            {articles.map((a) => (
              <Link
                key={a.href}
                href={a.href}
                style={{
                  display: "block",
                  padding: "1.75rem",
                  background: "var(--th-paper)",
                  border: "1px solid rgba(148, 115, 58, 0.22)",
                  borderRadius: "2px",
                  transition: "all 200ms var(--ease-default)",
                }}
              >
                <div className="overline" style={{ marginBottom: "0.875rem", color: "var(--th-gold-3)" }}>{a.category}</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.375rem", fontWeight: 500, lineHeight: 1.2, marginBottom: "0.875rem", color: "var(--th-text-on-light)" }}>
                  {a.title}
                </h3>
                <p style={{ fontSize: "0.9375rem", lineHeight: 1.6, color: "var(--th-text-on-light)", marginBottom: "1.25rem" }}>
                  {a.excerpt}
                </p>
                <span className="btn--link" style={{ color: "var(--th-gold-3)", borderColor: "var(--th-gold-3)" }}>
                  Read article <span className="arrow">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>The library is the start</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>Once you&rsquo;ve read what fits your situation, the next step is photos. Dr. Jones reviews personally and sends back a written assessment within 48 hours.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/resources/glossary" className="btn btn--ghost">Glossary <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
