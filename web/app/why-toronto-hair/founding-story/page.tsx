import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Toronto.Hair Founding Story | Dr. Robert Jones Since 2002 | Hair Transplant Pioneer" },
  description:
    "How Toronto.Hair came to be: Dr. Robert Jones's 25-year practice, the pioneering years, and the parts most clinics wouldn't tell you. (905) 236-1048.",
  alternates: { canonical: "/why-toronto-hair/founding-story" },
};

const timelineCells = [
  { year: "1979", label: "Medical degree, McMaster University" },
  { year: "1996", label: "Joins ISHRS as a member surgeon" },
  { year: "2003", label: "First large-session FUE worldwide" },
  { year: "2004", label: "First public live-FUE demonstration" },
  { year: "2008", label: "Sole-author body hair transplant paper" },
  { year: "2015", label: "Named ISHRS Fellow (FISHRS)" },
  { year: "2018", label: "Partnership with Dr. Huber begins" },
  { year: "2024", label: "Partnership ends; planned two-year hiatus" },
  { year: "2026", label: "Toronto.Hair launches in Oakville" },
];

const research = [
  { url: "https://pubmed.ncbi.nlm.nih.gov/18363725/", title: "Body Hair Transplant Paper", sub: "Jones R. “Body hair transplant into wide donor scar.” Dermatol Surg. 2008;34(6):857" },
];

const credentialsLinks = [
  { url: "https://register.cpso.on.ca/physician-info/?cpsonum=31693", title: "CPSO Public Register", sub: "College of Physicians & Surgeons of Ontario · CPSO #31693 · Robert Glyn Jones" },
  { url: "https://ishrs.org/doctor/35503/", title: "ISHRS Member Profile", sub: "Member since 1996 · Fellow (FISHRS) · 12 World Congresses attended" },
  { url: "https://www.abhrs.com/", title: "ABHRS Certification", sub: "American Board of Hair Restoration Surgery, board-certified" },
  { url: "https://www.cfpc.ca/en/", title: "CCFP Designation", sub: "Certificant, College of Family Physicians of Canada" },
];

const reviewLinks = [
  { url: "https://www.realself.com/dr/robert-jones-oakville-on", title: "RealSelf Profile", sub: "146 photos · 36 reviews (4.8/5) · 201 Q&A · 100% five-star ratings" },
  { url: "https://www.ratemds.com/doctor-ratings/3352151/Dr-Robert-Jones-Oakville-ON.html/", title: "RateMDs Profile", sub: "4.6 / 5 patient rating on Canada's largest physician review site" },
  { url: "https://www.realself.com/dr/robert-jones-oakville-on#photos-849", title: "RealSelf Hair Transplant Cases", sub: "120 before-and-after photographs filed under Hair Transplant" },
  { url: "https://www.realself.com/dr/robert-jones-oakville-on#photos-1494008", title: "RealSelf FUE Cases", sub: "23 before-and-after photographs filed under FUE specifically" },
  { url: "https://hairsite.com/doctor/toronto/dr-jones-hair-transplant/", title: "HairSite Profile", sub: "10+ years as anchor contributor & advisory board member" },
];

const featuredReviews = [
  { url: "https://www.realself.com/review/hair-transplant-great-experience-with-jones", title: "All Around Great Experience", quote: "I had an excellent experience with Dr. Jones and his team. They were courteous, professional, and made me feel comfortable throughout the entire process. Most importantly, they did a superb job with my procedure.", who: "JS00027 · 19 months post-op" },
  { url: "https://www.realself.com/review/oakville-hair-transplant-super-super-super-experience-kidding", title: "Super Super Super Experience", quote: "Dr. Jones and his staff are, in my opinion, First Class and easily rate FIVE BIG STARS. Can't say enough good things about my hair transplant experience. Zero complaints. Excellent in every possible way.", who: "hairguy75 · 5-star rating" },
  { url: "https://www.realself.com/review/oakville-fue-hair-transplant-amazing-results-dr-jones", title: "Amazing Results From Dr. Jones", quote: "Dr. Jones has provided me with a new lease on life. I only had about 1500 grafts but the results have been dramatic and I'm very happy with my surgery. I underwent the no-shave FUE option earlier this year.", who: "Bcan86A · 10 months post-op" },
];

const mediaLinks = [
  { url: "/why-toronto-hair/press#chapter-ii", title: "TSN OverDrive Radio", sub: "National sports radio appearance, TSN Radio Toronto 1050. (Source archive on press page.)" },
  { url: "https://robertjoneshairdoc.com/", title: "Personal Practice Site", sub: "Bio, credentials, ongoing case work: robertjoneshairdoc.com" },
];

const stats = [
  { num: "6,000+", label: "Procedures performed" },
  { num: "100+", label: "Physicians trained globally" },
  { num: "25+", label: "Years performing FUE" },
  { num: "30", label: "Years ISHRS member" },
  { num: "12", label: "ISHRS World Congresses attended" },
  { num: "146", label: "B&A photos on RealSelf" },
  { num: "201", label: "Patient questions answered" },
  { num: "4.8", label: "Average RealSelf rating · 36 reviews" },
];

const ExternalIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M7 17L17 7M17 7H8M17 7V16" />
  </svg>
);

function ResearchLink({ url, title, sub }: { url: string; title: string; sub: string }) {
  return (
    <a href={url} className="fs-research-link" target="_blank" rel="noopener">
      <span className="fs-research-link-text">
        <strong>{title}</strong>
        <span>{sub}</span>
      </span>
      <ExternalIcon />
    </a>
  );
}

const sectionLeadStyle: React.CSSProperties = {
  maxWidth: "62ch",
  marginBottom: "1.5rem",
  color: "var(--th-text-on-light)",
  fontSize: "1.0625rem",
  lineHeight: 1.7,
};

export default function FoundingStoryPage() {
  return (
    <>
      <PageHero
        backgroundImage="/founding-story/hero.jpg"
        backgroundPosition="center 30%"
        figureNum="The Founding Story"
        figureLabel="✦"
        eyebrow="By Toronto.Hair"
        headline="Twenty-five years."
        italicTail="On record."
        lead="Dr. Robert Jones is back in private practice. Twenty-five years of hair restoration, and the verifiable record that comes with it, is what you actually get when you book a consultation."
        metaRight={
          <>
            Practising in <strong>Oakville, Ontario</strong>
            <br />
            Founding Medical Director <strong>Dr. Robert Jones</strong>
          </>
        }
      />

      <div className="fs-timeline-strip">
        <div className="fs-timeline-strip-inner">
          {timelineCells.map((cell) => (
            <div key={cell.year} className="fs-timeline-cell">
              <span className="fs-timeline-cell-year">{cell.year}</span>
              <span className="fs-timeline-cell-label">{cell.label}</span>
            </div>
          ))}
        </div>
      </div>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER I</span>
            <span>2003-2004</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">A new technique, <em>at the right time.</em></h2>
          <div className="fs-editorial">
            <p>
              In the early 2000s, hair transplantation was in transition. The dominant technique (strip surgery,
              also called FUT) required removing a strip of scalp from the back of the head, then dissecting it
              into individual follicular units under a microscope. It worked, and worked well, but it left a linear
              scar that limited how short a patient could ever wear their hair afterward.
            </p>
            <p>
              A small group of surgeons globally were experimenting with an alternative. Instead of taking a strip,
              they were extracting follicles one at a time, directly from the scalp, using a small punch. The
              technique was called <strong>follicular unit extraction</strong>, or FUE. It was scar-free, but it was
              also slow, exhausting, and economically unviable for any procedure larger than a few hundred grafts.
              Most surgeons dismissed it as a curiosity.
            </p>
            <p>
              <strong>Dr. Robert Jones</strong>, already an ISHRS member since 1996, with his medical degree from
              McMaster University (1979) and continuing education at Harvard and Loyola, was one of the small group
              taking FUE seriously. In 2003, he performed the world&rsquo;s first <strong>large-session FUE</strong>
              : over a thousand grafts in a single day. The hair restoration field took notice. In 2004, he gave the
              first demonstration FUE surgery at an industry conference in Little Rock, Arkansas. By 2005, he was
              routinely performing 1,500 to 2,000 graft sessions, and his methods would be adopted globally over the
              following decade.
            </p>
          </div>
          <blockquote className="fs-pullquote" style={{ marginTop: "3rem" }}>
            <p className="fs-pullquote-text">
              &ldquo;The technique wasn&rsquo;t new. The idea that you could scale it was. That&rsquo;s what changed
              the field.&rdquo;
            </p>
            <cite className="fs-pullquote-cite">Dr. Robert Jones</cite>
          </blockquote>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER II</span>
            <span>2003-2018</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">The pioneering years. <em>Building the technique.</em></h2>
          <div className="fs-editorial">
            <p>
              For the next fifteen years, Dr. Jones refined what would come to be called the{" "}
              <strong>Jones Technique</strong>, a methodology around large-session FUE that emphasized hairline
              design, donor-site preservation, and natural growth direction. In 2008, he was the sole author on a
              paper in <em>Dermatologic Surgery</em>: <em>&ldquo;Body hair transplant into wide donor
              scar&rdquo;</em>, demonstrating that beard and chest hair could be used as graft donors in patients
              with limited scalp donor supply. The technique he documented in that paper is now standard practice
              across the field.
            </p>
            <p>
              In 2015, after maintaining the educational and leadership criteria the certification requires, he was
              named a <strong>Fellow of the International Society of Hair Restoration Surgery (FISHRS)</strong>, a
              designation that recognizes a sustained commitment to excellence in the field. By that point he had
              also earned certification by the <strong>American Board of Hair Restoration Surgery (ABHRS)</strong>,
              attended over a dozen ISHRS World Congresses, and become an anchor contributor and advisory board
              member at HairSite, one of the longest-running independent hair restoration patient communities
              online.
            </p>
            <p>
              During those years, his Oakville clinic became an international destination. Patients flew in from
              Africa, Asia, Australia, Europe, and the United States. He trained over 100 physicians globally in the
              FUE technique he had pioneered, many of whom continue to use his methodology today. By 2017, the
              practice had performed thousands of procedures, and his cumulative case count would eventually exceed{" "}
              <strong>6,000 procedures</strong>.
            </p>
            <p>
              He was also among the first surgeons to experiment with platelet-rich plasma (PRP) and ACell
              cell-regeneration compounds for non-surgical hair loss treatment.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER III</span>
            <span>2018</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">Joining Dr. Huber. <em>The partnership era.</em></h2>
          <div className="fs-editorial">
            <p>
              In 2018, Dr. Jones joined Dr. Jonathan Huber and Dr. Ashlin Alexander to form{" "}
              <strong>Toronto Hair Transplant Surgeons</strong>, a collaborative practice combining the three
              surgeons&rsquo; expertise under a single roof. The reasoning at the time was sound: shared
              infrastructure, shared support staff, a single Oakville facility large enough to accommodate the volume
              of patients each surgeon was bringing in independently.
            </p>
            <p>
              For six years, the partnership operated as a recognised destination for hair restoration in Canada.
              Patients continued to travel internationally to work with Jones specifically, while the broader practice
              handled cases across all three surgeons. The shared archive (patient before-and-after photographs,
              testimonials, training materials) grew with the partnership and remained one of its most valuable
              assets.
            </p>
            <p>
              But every partnership has a beginning and an end. By 2024, Dr. Jones was ready for what came next.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER IV</span>
            <span>2024-2026</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">Stepping away. <em>Coming back.</em></h2>
          <div className="fs-editorial">
            <p>
              In 2024, the partnership ended. Dr. Jones stepped away from active practice for a planned two-year
              hiatus: time to think about what came next, and to build it without compromise.
            </p>
            <p>
              What stayed with the partnership: the prior websites, the patient archive, and the body of marketing
              material accumulated over those six years. That is how partnership exits work, and why a new clinic
              opening today cannot show twenty-five years of historical case work on its own walls.
            </p>
            <p>
              What Dr. Jones retained was, in some ways, more important: <strong>his methodology, his training
              history, his published research, his conference work, his professional credentials, and his
              reputation</strong>. The Jones Technique didn&rsquo;t transfer to anyone. The training he had given to
              over 100 physicians, the published work, the decades of conference contribution. All of that remained
              his.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER V</span>
            <span>2026</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">What this means <em>for you.</em></h2>
          <div className="fs-editorial">
            <p>
              For new patients, the practical reality is simple: <strong>Dr. Jones is leading your procedure
              himself</strong>. Twenty-five years of doing this. Six thousand-plus procedures. Over 100 physicians
              trained globally in the large-session FUE methodology he refined.
            </p>
            <p>
              That experience translates directly to what you walk away with: a hairline that looks like it always
              grew there, a donor area preserved for life, a recovery you can plan around your life, and an honest
              answer if surgery isn&rsquo;t the right call for you. <strong>Dr. Jones leads every case</strong>:
              consultation, hairline design, and in-room surgical oversight, with a trained clinical team
              executing under his direct supervision. One technique, refined for twenty-five years.
            </p>
            <p>
              The on-site gallery is being rebuilt case by case with patient consent. A year for early results,
              two years for a substantial collection. Until then, the verifiable record speaks for the work: a
              peer-reviewed paper indexed on PubMed, 146 verified cases on RealSelf, twelve ISHRS World Congresses,
              and a CPSO record any patient can pull up themselves. None of it requires taking our word for
              anything.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER VI</span>
            <span>Credentials &amp; Records</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">Where the work <em>is documented.</em></h2>

          <div className="fs-editorial" style={{ maxWidth: "62ch" }}>
            <p>
              For patients who want to verify credentials independently (and we encourage that), Dr. Jones&rsquo;s
              record is publicly accessible across multiple academic, professional, and consumer platforms. None of
              this requires taking our word for anything.
            </p>
          </div>

          <h3 className="overline" style={{ margin: "2.5rem 0 1.25rem", letterSpacing: "0.22em", color: "var(--th-gold-3)" }}>
            Peer-Reviewed Research
          </h3>
          <p style={sectionLeadStyle}>
            Dr. Jones&rsquo;s peer-reviewed work appears in <em>Dermatologic Surgery</em>, the journal of the
            American Society for Dermatologic Surgery. Indexed on PubMed.
          </p>
          <div className="fs-research-grid">
            {research.map((r) => <ResearchLink key={r.url} {...r} />)}
          </div>

          <h3 className="overline" style={{ margin: "3rem 0 1.25rem", letterSpacing: "0.22em", color: "var(--th-gold-3)" }}>
            Professional Credentials
          </h3>
          <p style={sectionLeadStyle}>
            For Canadian patients, the most important verification is the <strong>College of Physicians and Surgeons
            of Ontario</strong>, the regulatory body that licenses every physician in the province. Dr. Jones is
            registered with CPSO #31693 and his current standing is publicly searchable.
          </p>
          <div className="fs-research-grid">
            {credentialsLinks.map((r) => <ResearchLink key={r.url} {...r} />)}
          </div>
          <p
            style={{
              marginTop: "1rem",
              fontSize: "0.9375rem",
              color: "var(--th-text-on-light)",
              lineHeight: 1.6,
              maxWidth: "65ch",
            }}
          >
            Full title:{" "}
            <strong style={{ color: "var(--th-text-on-light)", fontWeight: 700 }}>Robert Jones, BSc, MD, CCFP, ABHRS, FISHRS</strong>{" "}
            : Bachelor of Science, Doctor of Medicine (McMaster, 1979), Certificant of the College of Family
            Physicians of Canada, Diplomate of the American Board of Hair Restoration Surgery, Fellow of the
            International Society of Hair Restoration Surgery.
          </p>

          <h3 className="overline" style={{ margin: "3rem 0 1.25rem", letterSpacing: "0.22em", color: "var(--th-gold-3)" }}>
            Independent Patient Reviews
          </h3>
          <p style={sectionLeadStyle}>
            The most exhaustive collection of Dr. Jones&rsquo;s case work lives on <strong>RealSelf</strong>, an
            independent third-party patient review platform. The profile shows <strong>146 before-and-after
            photographs</strong>, <strong>36 patient reviews averaging 4.8 / 5</strong> with 100% five-star ratings,
            and <strong>201 patient questions answered personally by Dr. Jones</strong>. None of these are controlled
            by us. <strong>RateMDs</strong>, a separate Canadian rating platform, provides a second independent
            record.
          </p>
          <div className="fs-research-grid">
            {reviewLinks.map((r) => <ResearchLink key={r.url} {...r} />)}
          </div>

          <h3 className="overline" style={{ margin: "3rem 0 1.25rem", letterSpacing: "0.22em", color: "var(--th-gold-3)" }}>
            Featured Patient Reviews · RealSelf
          </h3>
          <p style={sectionLeadStyle}>
            A small selection from the public RealSelf profile. Each links directly to the patient&rsquo;s own review
            on RealSelf, not republished here, hosted there.
          </p>
          <div className="fs-review-grid">
            {featuredReviews.map((r) => (
              <a key={r.url} href={r.url} className="fs-review-card" target="_blank" rel="noopener">
                <div className="fs-review-card-stars">★★★★★</div>
                <div className="fs-review-card-title">{r.title}</div>
                <div className="fs-review-card-quote">&ldquo;{r.quote}&rdquo;</div>
                <div className="fs-review-card-meta">
                  <span>{r.who}</span>
                  <span className="read-more">Read on RealSelf ↗</span>
                </div>
              </a>
            ))}
          </div>
          <p style={{ marginTop: "1.5rem", fontSize: "0.9375rem", color: "var(--th-text-on-light)", fontFamily: "var(--font-italic)", fontStyle: "italic" }}>
            Read all 36 reviews on the{" "}
            <a
              href="https://www.realself.com/dr/robert-jones-oakville-on"
              target="_blank"
              rel="noopener"
              style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}
            >
              full RealSelf profile
            </a>
            .
          </p>

          <h3 className="overline" style={{ margin: "3rem 0 1.25rem", letterSpacing: "0.22em", color: "var(--th-gold-3)" }}>
            Media &amp; Public Appearances
          </h3>
          <div className="fs-research-grid">
            {mediaLinks.map((r) => <ResearchLink key={r.url} {...r} />)}
          </div>

          <h3 className="overline" style={{ margin: "3rem 0 1.25rem", letterSpacing: "0.22em", color: "var(--th-gold-3)" }}>
            By The Numbers
          </h3>
          <div className="fs-stats" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))" }}>
            {stats.map((s) => (
              <div key={s.label} className="fs-stat">
                <div className="fs-stat-num">{s.num}</div>
                <div className="fs-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>A note from the medical director</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>
            You&rsquo;ll see other clinics show you their gallery on the homepage, and we will too, eventually. For
            now, we&rsquo;d rather be honest about what we have, what we don&rsquo;t, and where the rest lives.
          </p>
          <p style={{ maxWidth: "52ch", margin: "0 auto", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>
            If you&rsquo;re considering surgery, look at the published work, look at the credentials, look at the
            reviews. Then send us your photos. Twenty-five years of doing this means I can tell you, just from
            looking at your photos, whether you&rsquo;re a good candidate, what to expect, and what it&rsquo;ll
            cost. That&rsquo;s where I can actually help.
          </p>
          <div className="fs-signature">Dr. Robert Jones</div>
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
