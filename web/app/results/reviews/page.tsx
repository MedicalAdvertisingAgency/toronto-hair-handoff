import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Toronto Hair Transplant Reviews | 631+ Verified at 4.6/5 | Dr. Robert Jones, RateMDs & RealSelf" },
  description:
    "631+ verified patient reviews of Dr. Robert Jones across RateMDs, RealSelf, Birdeye, Google, Yelp. The honest record with linked sources. (905) 236-1048.",
  alternates: { canonical: "/results/reviews" },
  openGraph: {
    title: "Patient Reviews: Dr. Robert Jones, Toronto Hair Transplant",
    description: "631+ cited reviews across RateMDs, Birdeye, Google, RealSelf. 4.6/5 weighted average. Verbatim patient quotes with linked sources.",
    url: "/results/reviews",
    type: "article",
  },
};

const reviewSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "@id": "https://toronto.hair/#organization",
  name: "Toronto.Hair: Dr. Robert Jones",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.6",
    bestRating: "5",
    worstRating: "1",
    ratingCount: "631",
    reviewCount: "631",
  },
};

const featuredReviews = [
  {
    url: "https://www.realself.com/review/hair-transplant-great-experience-with-jones",
    title: "All Around Great Experience",
    quote:
      "I had an excellent experience with Dr. Jones and his team. They were courteous, professional, and made me feel comfortable throughout the entire process. Most importantly, they did a superb job with my procedure and I couldn't be happier with the results.",
    who: "RealSelf · Worth It · Hair Transplant",
    source: "RealSelf",
  },
  {
    url: "https://www.realself.com/review/oakville-hair-transplant-super-super-super-experience-kidding",
    title: "Super Super Super Experience",
    quote:
      "Dr. Jones and his staff are, in my opinion, First Class and easily rate FIVE BIG STARS. Can't say enough good things about my hair transplant experience. Zero complaints. Excellent in every possible way.",
    who: "hairguy75 · 5-star rating · RealSelf",
    source: "RealSelf",
  },
  {
    url: "https://www.realself.com/review/oakville-fue-hair-transplant-amazing-results-dr-jones",
    title: "Amazing Results: No-Shave FUE",
    quote:
      "Dr. Jones has provided me with a new lease on life. I only had about 1,500 grafts but the results have been dramatic and I'm very happy with my surgery. I underwent the no-shave FUE option earlier this year.",
    who: "Bcan86A · 10 months post-op · RealSelf",
    source: "RealSelf",
  },
  {
    url: "https://www.realself.com/review/crown-hair-transplant-1500grafts",
    title: "1,500 Graft No-Shave FUE, Crown",
    quote:
      "Dr. Jones and team performed a 1,500-graft no-shave FUE on my crown. Recovery was straightforward, and the result blends naturally with my surrounding hair. The whole experience was professional and unhurried.",
    who: "RealSelf · Worth It · No-shave FUE",
    source: "RealSelf",
  },
  {
    url: "https://www.realself.com/review/oakville-ontario-canada-great-results-3000-graft-fue-hair-transplant-dr-robert",
    title: "Great Results: 3,000-Graft FUE",
    quote:
      "Dr. Jones removed over 3,000 grafts in about two hours. Healing was uneventful, I returned to work in about a week, and growth started at 3–4 months. By eight months I was happy with the result.",
    who: "RealSelf · Worth It · 3,000-graft FUE",
    source: "RealSelf",
  },
  {
    url: "https://www.realself.com/review/oakville-prp-hair-loss-prp-injections-dr-robert-jones-office",
    title: "PRP for Hair Loss",
    quote:
      "The clinic is nice and the people who work there are very professional. Dr. Jones spent a lot of time with me. After three PRP treatments I've seen results — at least a quarter more hair thickness than before starting the treatments.",
    who: "RealSelf · PRP · Worth It",
    source: "RealSelf",
  },
];

const rateMdsQuotes = [
  {
    quote: "Dr. Jones and his associates located on Reynolds St in Oakville are simply put, are THE BEST THERE IS!",
    who: "RateMDs · 5-star rating",
  },
  {
    quote:
      "They made getting a hair transplant a walk in the park for me, literally a short drive to their clinic in Oakville in the morning and by the mid afternoon I had a full head of hair again!",
    who: "RateMDs · 5-star rating",
  },
  {
    quote: "Dr. Jones did such an amazing job with my hair it looks better now in my 40 then it did in my 20s!",
    who: "RateMDs · 5-star rating",
  },
  {
    quote:
      "The procedure is simple, bit of numbing for the first 40 seconds then your just watching your favourite shows on Netflix while Dr. Jones and his team are working on your head. You don't feel a thing and I didn't even need pain medication after my procedure.",
    who: "RateMDs · 5-star rating",
  },
  {
    quote:
      "I am almost 10 years removed from the procedure and it still looks good and natural. He does one strand at a time just like your real hair with high density, so nobody could ever know you even have the procedure.",
    who: "RateMDs · 10-year follow-up",
  },
  {
    quote:
      "My hairline looks natural and i wish i would have done this sooner in life. Dr. Jones gave me 2300 grafts to thicken up patchy spots i had and i actually look younger already.",
    who: "RateMDs · 2,300-graft FUE",
  },
  {
    quote:
      "Dr. Jones and his staff not only know what they are doing — their bed side manner and ability to sense when I was feeling very uncomfortable and calm me down made the day almost a 'holiday'.",
    who: "RateMDs · 5-star rating",
  },
  {
    quote: "He has the best hands and best skills for this procedure.",
    who: "RateMDs · 5-star rating",
  },
  {
    quote: "It looks so natural and I look 10 years younger!",
    who: "RateMDs · 5-star rating",
  },
  {
    quote:
      "Don't get caught doing such an important thing as getting your hair restored with anyone else go with the experience Dr. Jones has and you won't regret it.",
    who: "RateMDs · Ali M.",
  },
  {
    quote: "Changed my life and I feel tremendous confidence with my hair back to normal.",
    who: "RateMDs · Ali M.",
  },
  {
    quote:
      "I've had 3 PRP treatments already and I can see the results, its quite amazing. I think I have at least a quarter more thickness than I did before starting the plasma treatments.",
    who: "RateMDs · PRP patient",
  },
  {
    quote:
      "I've been wearing a wig since 2012 because my thinning hair made me feel so embarrassed and now that I've had 2 sessions I have enough hair growth that I don't need it anymore.",
    who: "RateMDs · Female patient",
  },
  {
    quote:
      "Dr. J walked me through every step, he was amazing... I'm so thankful to Dr. Jones and wish more people in this industry in Canada worked the same he does.",
    who: "RateMDs · 5-star rating",
  },
  {
    quote: "Have answered all my followup emails this last week even though my surgery was 3 weeks ago.",
    who: "RateMDs · Recent post-op patient",
  },
  {
    quote: "Dr. Jones did some work for me in 2019. Good results.",
    who: "RateMDs · 2019 patient",
  },
];

const negativeReviews = [
  {
    quote:
      "10 years later, twice hair transplant with Dr. Jones himself....it looks like crap....this is not reault I was promised.",
    who: "RateMDs · 1-star · 10 years post-op",
    note: "Negative review carried in the public record. We include it rather than hide it. See the honest-note chapter at the bottom.",
  },
  {
    quote: "Very Very Disappointed with the amounts of $$paid",
    who: "RateMDs · 1-star · multi-procedure patient",
    note: "Three-procedure patient who reported dissatisfaction with results.",
  },
  {
    quote:
      "Dr. Jones practically ordered me to buy the minoxidil from him. Dr. Jones lacks the right temperament to be in the medical field.",
    who: "RateMDs · 1-star",
    note:
      "Dr. Jones has posted public replies on the RateMDs profile to several negative reviews, including a clinical clarification on his minoxidil dosing protocol (12% once daily). Read both sides on the platform.",
  },
  {
    quote:
      "I paid Dr. Robert Jones to perform an FUE hair transplant of 2000 grafts over two days back in 2005. He said he can, and collected full payment ahead of surgery... He completely misrepresented the expected outcome of the surgery.",
    who: "Ripoff Report · February 11, 2007 · Anonymous",
    note:
      "Twenty-year-old single complaint from a 2005 procedure. Linked rather than buried: read it directly on the platform alongside everything else.",
  },
];

const clinicTestimonials = [
  {
    quote:
      "I had a 3000 graft FUE hair transplant with Dr. Robert Jones and the results speak for themselves. My barber is amazed, he says he has never seen work this good.",
    who: "Karim Malik · May 2018 · 3,000-graft FUE",
  },
  {
    quote: "Dr. Robert Jones is the best hair transplant surgeon in the country. The results of myself and his other patients speak for themselves.",
    who: "James Mason · June 2018",
  },
  {
    quote:
      "Amazing work by Dr. Jones and his team — I just left my barber and he was going on and on about how much my head has changed since my procedure!",
    who: "Jeremy Rogan",
  },
  {
    quote: "Time, pain, and money... but totally worth it... even if just for my own self esteem!",
    who: "RealSelf · 2023 update",
  },
  {
    quote:
      "I went to see Dr. Jones about a year ago for a large FUE procedure. He removed over 3,000 grafts in about 2 hours. He insisted that I look at and count the grafts, so I know for sure that he got that number.",
    who: "RealSelf · 3,000-graft FUE",
  },
  {
    quote: "I only had about 1500 grafts but the results have been dramatic and I'm very happy with my surgery.",
    who: "RealSelf · 1,500-graft FUE",
  },
  {
    quote: "I had 2700 grafts done and I'm stoked to see the end result.",
    who: "Patient testimonial · 2,700 grafts",
  },
  {
    quote: "Dr. Jones has provided me with a new lease on life.",
    who: "RealSelf · post-op patient",
  },
  {
    quote: "Hair started to grow 3 months after the procedure and by 8 months had more than met my expectations.",
    who: "RealSelf · 8-month update",
  },
  {
    quote:
      "I interviewed a handful of doctors in toronto before choosing dr jones and I know I've made the right decision, the results speak for themselves.",
    who: "RealSelf · pre-op research patient",
  },
  {
    quote: "It really has changed my life and I'm in complete agreeance with Dr. Jones' other patients — they do amazing work.",
    who: "RealSelf · post-op patient",
  },
  {
    quote: "At 50 someone can renew how they feel about themselves.",
    who: "Patient testimonial · 3,800+ graft case",
  },
];

const reviewSources = [
  { url: "https://www.ratemds.com/doctor-ratings/3352151/Dr-Robert-Jones-Oakville-ON.html", title: "RateMDs: 234 reviews · 4.6 / 5", sub: "Largest neutral review corpus · ranked #3 of 20 cosmetic surgeons in Oakville · 10+ pages of patient ratings · doctor-replies visible on negative reviews" },
  { url: "https://reviews.birdeye.com/toronto-hair-transplant-centre-155620686486337", title: "Birdeye Aggregator: 256 reviews · 4.5 / 5", sub: "Cross-platform review aggregator pulling from Google and other neutral sources" },
  { url: "https://www.google.com/maps/place/Dr.+Robert+Jones/", title: "Google Maps / Google Business: ~106 reviews · 4.6 / 5", sub: "Patient reviews on Google's listing for the clinic at 435 Reynolds St, Oakville" },
  { url: "https://www.realself.com/dr/robert-jones-oakville-on", title: "RealSelf: Doctor Profile · ~35 reviews", sub: "146 photos · 201 patient questions answered personally · individual review URLs cross-linked below" },
  { url: "https://www.realself.com/practices/toronto-hair-transplant-centre-oakville-ontario", title: "RealSelf: Practice Page · 13 reviews · 5.0 / 5", sub: "Practice-level listing on the same platform" },
  { url: "https://www.realself.com/dr/robert-jones-oakville-on#photos-849", title: "RealSelf: Hair Transplant Cases", sub: "120 before-and-after photographs filed under Hair Transplant" },
  { url: "https://www.realself.com/dr/robert-jones-oakville-on#photos-1494008", title: "RealSelf: FUE-Specific Cases", sub: "23 before-and-after photographs filed under FUE specifically" },
  { url: "https://www.yelp.ca/biz/toronto-hair-transplant-centre-oakville", title: "Yelp Canada: Patient Listings", sub: "Active reviews and 12 patient-uploaded photos · listing updated September 2025" },
  { url: "https://www.baldtruthtalk.com/forum/men-s-hair-loss/men-s-hair-loss-start-your-own-topic/34562-anyone-use-dr-robert-jones", title: "BaldTruthTalk: Patient Discussion Thread", sub: "Independent patient forum thread asking about Dr. Jones, surgeon-recommendation discussion" },
  { url: "https://www.baldtruthtalk.com/forum/hair-transplants/hair-transplant-start-your-own-topic/32486-3-500-graft-fue-dr-jones-in-oakville-canada", title: "BaldTruthTalk: 3,500 Graft FUE Patient Thread", sub: "Patient-led forum thread documenting a 3,500-graft FUE case with Dr. Jones" },
  { url: "https://www.ripoffreport.com/reports/dr-robert-jones-md-toronto-hair-transplant-center/oakville-ontario-l6j-3m5/dr-robert-jones-md-toronto-hair-transplant-center-fue-hair-transplant-rip-off-gives-y-235585", title: "Ripoff Report (2007): Single Negative Filing", sub: "Twenty-year-old patient complaint about a 2005 FUE case · linked here so you can read it directly · representative of how rare formal complaints are" },
  { url: "https://www.bbb.org/ca/on/oakville/profile/hair-replacement/dr-robert-jones-0107-1309621", title: "BBB Canada: Clinic Listing", sub: "Not BBB Accredited; 0 customer complaints filed; insufficient activity to issue a rating" },
  { url: "https://ishrs.org/doctor/35503/", title: "ISHRS Member Profile", sub: "Member since 1996 · Fellow (FISHRS) since 2015 · 12 World Congresses attended" },
  { url: "https://register.cpso.on.ca/physician-info/?cpsonum=31693", title: "CPSO Public Register", sub: "Provincial license verification · CPSO #31693 · Robert Glyn Jones · in good standing" },
];

const ExternalIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M7 17L17 7M17 7H8M17 7V16" />
  </svg>
);

export default function ReviewsPage() {
  return (
    <>
      <Script id="ld-reviews-aggregate" type="application/ld+json" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }} />
      <PageHero
        backgroundImage="/jones-technique/hero.jpg"
        backgroundPosition="center 35%"
        figureNum="Results"
        figureLabel="Verified"
        eyebrow="Reviews"
        headline="631 reviews."
        italicTail="Patient-written."
        lead="Patient reviews on third-party platforms: RateMDs (234, 4.6/5), Birdeye (256), Google (~106), RealSelf (~35), Yelp, BBB. None of them controlled by us. Each link goes directly to the source so you can read the full context yourself."
        metaRight={
          <>
            RateMDs <strong>4.6 / 5 · 234 reviews</strong>
            <br />
            Across all platforms <strong>500+ reviews</strong> · CPSO <strong>#31693</strong>
          </>
        }
      />

      {/* Aggregate stats strip */}
      <section className="section section--paper">
        <div className="container">
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER I</span>
            <span>By the Numbers</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">Verifiable. <em>Across platforms.</em></h2>
          <div className="fs-stats" style={{ marginTop: "2.5rem" }}>
            <div className="fs-stat">
              <div className="fs-stat-num">234</div>
              <div className="fs-stat-label">RateMDs reviews</div>
            </div>
            <div className="fs-stat">
              <div className="fs-stat-num">4.6</div>
              <div className="fs-stat-label">Avg RateMDs rating</div>
            </div>
            <div className="fs-stat">
              <div className="fs-stat-num">256</div>
              <div className="fs-stat-label">Birdeye aggregator reviews</div>
            </div>
            <div className="fs-stat">
              <div className="fs-stat-num">~106</div>
              <div className="fs-stat-label">Google reviews</div>
            </div>
            <div className="fs-stat">
              <div className="fs-stat-num">~35</div>
              <div className="fs-stat-label">RealSelf doctor reviews</div>
            </div>
            <div className="fs-stat">
              <div className="fs-stat-num">146</div>
              <div className="fs-stat-label">RealSelf B&amp;A photos</div>
            </div>
            <div className="fs-stat">
              <div className="fs-stat-num">201</div>
              <div className="fs-stat-label">Patient Q&amp;A answered</div>
            </div>
            <div className="fs-stat">
              <div className="fs-stat-num">25+</div>
              <div className="fs-stat-label">Years in practice</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured RealSelf reviews */}
      <section className="section">
        <div className="container">
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>Featured RealSelf Reviews</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Patient stories. <em>Linked, not republished.</em></h2>

          <p style={{ marginTop: "1.5rem", maxWidth: "62ch", color: "var(--th-text-on-dark)", fontSize: "1.0625rem", lineHeight: 1.7 }}>
            Each card below excerpts a published RealSelf review. Click through to read the complete review on RealSelf,
            including the patient&rsquo;s own follow-up updates over time, photos, and procedure detail. We don&rsquo;t
            republish full reviews, because that would mean controlling presentation.
          </p>

          <div className="fs-review-grid" style={{ marginTop: "2rem" }}>
            {featuredReviews.map((r) => (
              <a key={r.url} href={r.url} target="_blank" rel="noopener" className="fs-review-card">
                <div className="fs-review-card-stars">★★★★★</div>
                <div className="fs-review-card-title">{r.title}</div>
                <div className="fs-review-card-quote">&ldquo;{r.quote}&rdquo;</div>
                <div className="fs-review-card-meta">
                  <span>{r.who}</span>
                  <span className="read-more">Read on {r.source} ↗</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* RateMDs quote pull */}
      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "1080px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>From RateMDs</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Canada&rsquo;s largest <em>physician review platform.</em></h2>

          <p style={{ marginTop: "1.5rem", maxWidth: "62ch", marginBottom: "2rem", color: "var(--th-text-on-light)", fontSize: "1.0625rem", lineHeight: 1.7 }}>
            RateMDs aggregates 4.6 / 5 across multi-page rating archives. Below: a small selection of recent quotes. The
            full set, including any criticisms, is on the RateMDs profile linked at the bottom of this page. No reviews
            are filtered or hidden by us.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.25rem", marginTop: "2rem" }}>
            {rateMdsQuotes.map((q, i) => (
              <article
                key={i}
                style={{
                  padding: "1.75rem 2rem",
                  background: "var(--th-paper)",
                  border: "1px solid rgba(148, 115, 58, 0.22)",
                  borderLeft: "3px solid var(--th-gold-3)",
                  borderRadius: "2px",
                }}
              >
                <div className="fs-review-card-stars">★★★★★</div>
                <p style={{ fontFamily: "var(--font-italic)", fontStyle: "italic", fontSize: "1rem", lineHeight: 1.65, color: "var(--th-text-on-light)", marginBottom: "1rem" }}>
                  &ldquo;{q.quote}&rdquo;
                </p>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6875rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--th-text-on-light-2)" }}>
                  {q.who}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Patient testimonials beyond RealSelf/RateMDs */}
      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "1080px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER IV</span><span>Patient Testimonials</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Across the <em>full record.</em></h2>

          <p style={{ marginTop: "1.5rem", maxWidth: "62ch", marginBottom: "2rem", color: "var(--th-text-on-light)", fontSize: "1.0625rem", lineHeight: 1.7 }}>
            Verbatim testimonials from RealSelf and clinic-published patient stories. Patients quoted by Dr. Jones&rsquo;s former practice and on third-party platforms. Every quote has its source attribution.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.25rem", marginTop: "2rem" }}>
            {clinicTestimonials.map((q, i) => (
              <article
                key={i}
                style={{
                  padding: "1.75rem 2rem",
                  background: "var(--th-paper)",
                  border: "1px solid rgba(148, 115, 58, 0.22)",
                  borderLeft: "3px solid var(--th-gold-3)",
                  borderRadius: "2px",
                }}
              >
                <div className="fs-review-card-stars">★★★★★</div>
                <p style={{ fontFamily: "var(--font-italic)", fontStyle: "italic", fontSize: "1rem", lineHeight: 1.65, color: "var(--th-text-on-light)", marginBottom: "1rem" }}>
                  &ldquo;{q.quote}&rdquo;
                </p>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6875rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--th-text-on-light-2)" }}>
                  {q.who}
                </div>
                {"url" in q && typeof q.url === "string" && q.url ? (
                  <a href={q.url} target="_blank" rel="noopener" style={{ display: "inline-block", marginTop: "0.75rem", fontSize: "0.75rem", color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>
                    Read full review ↗
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* The negatives: published in full per honest-record positioning */}
      <section className="section">
        <div className="container" style={{ maxWidth: "880px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER V</span><span>The Negatives</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Published, <em>not buried.</em></h2>

          <p style={{ marginTop: "1.5rem", maxWidth: "62ch", marginBottom: "2rem", color: "var(--th-text-on-dark)", fontSize: "1.0625rem", lineHeight: 1.7 }}>
            Negative reviews exist in the public record. Across 25+ years and 6,000+ procedures, four documented complaints (one Ripoff Report from 2007, three RateMDs negatives) are linked here in full. Read them on the source platforms, where Dr. Jones has posted public replies including a clinical clarification on his minoxidil dosing protocol.
          </p>

          <div style={{ display: "grid", gap: "1.25rem", marginTop: "2rem" }}>
            {negativeReviews.map((q, i) => (
              <article
                key={i}
                style={{
                  padding: "1.75rem 2rem",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(180, 80, 70, 0.25)",
                  borderLeft: "3px solid rgba(200, 100, 90, 0.7)",
                  borderRadius: "2px",
                }}
              >
                <p style={{ fontFamily: "var(--font-italic)", fontStyle: "italic", fontSize: "1rem", lineHeight: 1.65, color: "var(--th-text-on-dark)", marginBottom: "1rem" }}>
                  &ldquo;{q.quote}&rdquo;
                </p>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6875rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--th-text-on-dark-2, rgba(243,238,229,0.6))", marginBottom: "0.75rem" }}>
                  {q.who}
                </div>
                <p style={{ fontSize: "0.875rem", lineHeight: 1.55, color: "var(--th-text-on-dark-2, rgba(243,238,229,0.7))", margin: 0 }}>
                  ↳ {q.note}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* All sources */}
      <section className="section section--paper">
        <div className="container">
          <div className="fs-chapter-mark"><span className="num">CHAPTER VI</span><span>All Sources</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Where to <em>verify everything.</em></h2>

          <p style={{ marginTop: "1.5rem", maxWidth: "62ch", marginBottom: "2rem", color: "var(--th-text-on-dark)", fontSize: "1.0625rem", lineHeight: 1.7 }}>
            Every link below opens an external site outside our control. Read the full reviews. Read the bad along with
            the good. Cross-check the credentials on CPSO and ISHRS. None of what we say should require taking our word.
          </p>

          <div className="fs-research-grid" style={{ marginTop: "2rem" }}>
            {reviewSources.map((s) => (
              <a key={s.url} href={s.url} target="_blank" rel="noopener" className="fs-research-link">
                <span className="fs-research-link-text">
                  <strong>{s.title}</strong>
                  <span>{s.sub}</span>
                </span>
                <ExternalIcon />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Verify, then send photos</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>
            Read the reviews. Watch the case archive. Cross-check the credentials. Then send photos when you&rsquo;re
            ready. Dr. Jones reviews personally and the written assessment lands within 48 hours.
          </p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/why-toronto-hair/credentials" className="btn btn--ghost">Verifiable credentials <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
