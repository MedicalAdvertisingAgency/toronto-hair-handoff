import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Dr. Robert Jones, MD | Toronto Hair Transplant Surgeon | ABHRS Diplomate, ISHRS Fellow, CPSO #31693" },
  description:
    "Dr. Robert Jones: ABHRS Diplomate, ISHRS Fellow, CPSO #31693. Performed world's first large-session FUE (2003). 25 years, 6,000+ procedures. Call (905) 236-1048.",
  alternates: { canonical: "/why-toronto-hair/medical-director" },
};

const credentials = [
  { abbr: "MD", full: "Doctor of Medicine, McMaster University (1979)" },
  { abbr: "CCFP", full: "Certificant, College of Family Physicians of Canada" },
  { abbr: "ABHRS", full: "Diplomate, American Board of Hair Restoration Surgery" },
  { abbr: "FISHRS", full: "Fellow, International Society of Hair Restoration Surgery, since 2015" },
  { abbr: "ISHRS", full: "Member in good standing, International Society of Hair Restoration Surgery, since 1996" },
  { abbr: "CPSO", full: "Licensed, College of Physicians and Surgeons of Ontario · CPSO #31693" },
];

const pioneerMilestones = [
  { year: "1996", title: "Joins ISHRS", body: "Member of the International Society of Hair Restoration Surgery, among the longest-tenured members performing surgery in Canada today." },
  { year: "2003", title: "First large-session FUE worldwide", body: "Over a thousand grafts in a single day. The procedure that demonstrated FUE could deliver coverage previously requiring strip surgery." },
  { year: "2004", title: "First demonstration FUE surgery", body: "Industry conference, Little Rock, Arkansas. Methods adopted globally over the following decade." },
  { year: "2008", title: "Sole-author, body hair transplant paper", body: "Dermatologic Surgery: \"Body hair transplant into wide donor scar.\" The technique he documented is now standard practice." },
  { year: "2015", title: "Named ISHRS Fellow (FISHRS)", body: "After sustained contribution to surgical knowledge: twelve World Congresses attended, decades of training, peer-reviewed work." },
  { year: "2026", title: "Founds Toronto.Hair, Oakville", body: "Returning to private practice after a planned two-year hiatus. Founding medical director, leading every case personally." },
];

const stats = [
  { num: "6,000+", label: "Procedures performed" },
  { num: "100+", label: "Physicians trained globally" },
  { num: "25+", label: "Years performing FUE" },
  { num: "30", label: "Years ISHRS member" },
  { num: "146", label: "Cases on RealSelf" },
  { num: "4.8", label: "Avg RealSelf rating" },
];

const research = [
  { url: "https://pubmed.ncbi.nlm.nih.gov/18363725/", title: "Body Hair Transplant Paper", sub: "Jones R. \"Body hair transplant into wide donor scar.\" Dermatol Surg. 2008;34(6):857" },
];

const verifications = [
  { url: "https://register.cpso.on.ca/physician-info/?cpsonum=31693", title: "CPSO Public Register", sub: "College of Physicians & Surgeons of Ontario · CPSO #31693 · Robert Glyn Jones" },
  { url: "https://ishrs.org/doctor/35503/", title: "ISHRS Member Profile", sub: "Member since 1996 · Fellow (FISHRS) · 12 World Congresses" },
  { url: "https://www.realself.com/dr/robert-jones-oakville-on", title: "RealSelf Profile", sub: "146 photos · 36 reviews (4.8/5) · 201 patient questions answered personally" },
  { url: "https://www.ratemds.com/doctor-ratings/3352151/Dr-Robert-Jones-Oakville-ON.html/", title: "RateMDs Profile", sub: "4.6 / 5 patient rating on Canada's largest physician review site" },
];

const ExternalIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M7 17L17 7M17 7H8M17 7V16" />
  </svg>
);

export default function MedicalDirectorPage() {
  return (
    <>
      <PageHero
        backgroundImage="/jones-technique/hero.jpg"
        backgroundPosition="center 35%"
        figureNum="The Surgeon"
        figureLabel="✦"
        eyebrow="Founding Medical Director"
        headline="Dr. Robert Jones."
        italicTail="Twenty-five years of doing this."
        lead="BSc, MD, CCFP, ABHRS, FISHRS. ISHRS member since 1996. Six thousand-plus procedures across a 25+ year practice. Over 100 physicians trained globally. Founding medical director of Toronto.Hair, performing in Oakville."
        metaRight={
          <>
            Practising in <strong>Oakville, Ontario</strong>
            <br />
            CPSO #31693 · ISHRS Fellow
          </>
        }
      />

      {/* Portrait + bio opener */}
      <section className="section section--paper">
        <div className="container">
          <div className="row-bio" style={{ maxWidth: "1100px", margin: "0 auto" }}>
            <div
              style={{
                aspectRatio: "3 / 4",
                backgroundImage: "image-set(url('/team/dr-jones.webp') type('image/webp'), url('/team/dr-jones.png') type('image/png'))",
                backgroundSize: "cover",
                backgroundPosition: "center top",
                border: "1px solid rgba(148, 115, 58, 0.25)",
                borderRadius: "2px",
                boxShadow: "0 24px 60px -20px rgba(21, 17, 10, 0.25), 0 0 60px -10px rgba(148, 115, 58, 0.18)",
              }}
              role="img"
              aria-label="Portrait of Dr. Robert Jones"
            />
            <div>
              <div className="fs-chapter-mark">
                <span className="num">CHAPTER I</span>
                <span>The Surgeon</span>
                <span className="line" />
              </div>
              <h2 className="fs-chapter-title">A career, <em>not a chapter.</em></h2>
              <div className="fs-editorial">
                <p>
                  Dr. Robert Jones earned his medical degree from McMaster University in 1979 with continuing
                  education at Harvard and Loyola. He joined the International Society of Hair Restoration Surgery
                  in 1996, making him among the longest-tenured ISHRS members performing surgery in Canada today.
                </p>
                <p>
                  In 2003 he performed the world&rsquo;s first large-session FUE, demonstrating that the technique
                  could scale to coverage previously achievable only with strip surgery. Over the next two decades he
                  refined the methodology, trained over 100 physicians globally, and led more than 6,000 procedures.
                </p>
                <p>
                  In 2024 he stepped away from a six-year partnership for a planned two-year hiatus. He returns in
                  2026 as founding medical director of Toronto.Hair, in Oakville, personally leading every case.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Career milestones */}
      <section className="section">
        <div className="container" style={{ maxWidth: "780px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER II</span>
            <span>Career Milestones</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">Six moments that <em>defined the technique.</em></h2>

          <ol className="fs-timeline" style={{ marginTop: "2.5rem" }}>
            {pioneerMilestones.map((m) => (
              <li key={m.year} className="fs-timeline-item">
                <div className="fs-timeline-year">{m.year}</div>
                <h3>{m.title}</h3>
                <p>{m.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Stats grid */}
      <section className="section section--light">
        <div className="container">
          <div className="fig-mark" style={{ justifyContent: "center", marginBottom: "3rem" }}>
            <span className="num">FIG. 02</span>
            <span>By the Numbers</span>
            <span className="line" />
          </div>
          <div className="fs-stats">
            {stats.map((s) => (
              <div key={s.label} className="fs-stat">
                <div className="fs-stat-num">{s.num}</div>
                <div className="fs-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials & verification */}
      <section className="section section--paper">
        <div className="container">
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER III</span>
            <span>Credentials &amp; Verification</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">Boards, fellowships, <em>publicly verifiable.</em></h2>

          <div className="fs-editorial" style={{ maxWidth: "62ch", marginBottom: "2rem" }}>
            <p>
              For Canadian patients, the most important verification is the <strong>College of Physicians and
              Surgeons of Ontario</strong>, the regulatory body that licenses every physician in the province.
              Dr. Jones is registered with CPSO #31693. None of the credentials below require taking our word for
              anything; every entry links out to its public register.
            </p>
          </div>

          <ul style={{ display: "grid", gap: "1rem", maxWidth: "780px", margin: "0 auto 3rem", listStyle: "none", padding: 0 }}>
            {credentials.map((c) => (
              <li
                key={c.abbr}
                style={{
                  display: "grid",
                  gridTemplateColumns: "minmax(96px, max-content) 1fr",
                  gap: "1.5rem",
                  alignItems: "baseline",
                  padding: "1rem 1.25rem",
                  background: "rgba(148, 115, 58, 0.06)",
                  border: "1px solid rgba(148, 115, 58, 0.18)",
                  borderRadius: "2px",
                }}
              >
                <strong style={{ color: "var(--th-gold-3)", fontFamily: "var(--font-mono)", letterSpacing: "0.12em", fontSize: "0.875rem" }}>
                  {c.abbr}
                </strong>
                <span style={{ color: "var(--th-text-on-light)", fontSize: "1rem", lineHeight: 1.55 }}>{c.full}</span>
              </li>
            ))}
          </ul>

          <h3 className="overline" style={{ margin: "0 0 1.25rem", letterSpacing: "0.22em", color: "var(--th-gold-3)" }}>
            Public Verification
          </h3>
          <div className="fs-research-grid">
            {verifications.map((v) => (
              <a key={v.url} href={v.url} target="_blank" rel="noopener" className="fs-research-link">
                <span className="fs-research-link-text">
                  <strong>{v.title}</strong>
                  <span>{v.sub}</span>
                </span>
                <ExternalIcon />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Publications */}
      <section className="section">
        <div className="container" style={{ maxWidth: "880px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER IV</span>
            <span>Selected Publications</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">Peer-reviewed <em>on the record.</em></h2>

          <div className="fs-editorial" style={{ maxWidth: "60ch", marginBottom: "2rem" }}>
            <p>
              Dr. Jones&rsquo;s peer-reviewed work appears in <em>Dermatologic Surgery</em>, the journal of the
              American Society for Dermatologic Surgery. Indexed on PubMed.
            </p>
          </div>

          <div className="fs-research-grid">
            {research.map((r) => (
              <a key={r.url} href={r.url} target="_blank" rel="noopener" className="fs-research-link">
                <span className="fs-research-link-text">
                  <strong>{r.title}</strong>
                  <span>{r.sub}</span>
                </span>
                <ExternalIcon />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA shelf */}
      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Work directly with Dr. Jones</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>
            Every consultation is with Dr. Jones. Every case is led and supervised by him personally. The simplest way
            to start is to send photos for an asynchronous review, or book a free Zoom. Both go directly to him,
            not a coordinator.
          </p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">
              Send Your Photos <span className="arrow">→</span>
            </Link>
            <Link href="/contact/book-consultation" className="btn btn--ghost">
              Book a Free Zoom <span className="arrow">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
