import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Travel to Toronto for Hair Transplant | Out-of-Town Patient Guide | Dr. Robert Jones" },
  description:
    "Out-of-town hair transplant patient guide: direct Pearson flights, USD/CAD currency advantage, partner hotels, two-night logistics. (905) 236-1048.",
  alternates: { canonical: "/patients/travel-to-toronto" },
};

const whyToronto = [
  {
    num: "01",
    title: "The currency advantage.",
    body:
      "For US patients, the CAD–USD exchange typically delivers a 25–35% effective discount on the procedure cost, enough to cover the flight, hotel, and meals on most cases, with margin to spare. The same surgeon, the same standards, at a meaningful discount.",
  },
  {
    num: "02",
    title: "Direct from every major hub.",
    body:
      "Toronto Pearson is one of North America's busiest airports, with direct daily flights from every major US city, every European capital, and most of Asia and the Middle East. The clinic is a 30-minute drive from Pearson; private car can be arranged from the terminal.",
  },
  {
    num: "03",
    title: "Canadian medical standards.",
    body:
      "Every physician practising in Ontario is licensed by the College of Physicians and Surgeons of Ontario. Dr. Jones is CPSO #31693, in good standing. Canadian regulatory standards are among the strictest in the world. None of it requires taking our word; the register is public.",
  },
];

const tripFlow = [
  {
    step: "01",
    title: "Send photos (free).",
    body:
      "Submit five photos and a few details through the photo consultation form. Dr. Jones reviews personally within 48 hours and sends back a written assessment: candidate or not, recommended technique, estimated graft count, cost range. No pressure, no countdowns.",
  },
  {
    step: "02",
    title: "Book a Zoom (free).",
    body:
      "Once you're decided, book a thirty-minute Zoom, directly with Dr. Jones, not a coordinator. We talk through expectations, answer questions, and confirm the surgical plan. By the end of the call, you have a confirmed surgery date.",
  },
  {
    step: "03",
    title: "Fly in the day before.",
    body:
      "Arrive at Toronto Pearson the day before surgery. Hotel check-in, a light dinner, an early night. We can arrange airport pickup if you'd prefer not to drive yourself. Most patients land between 1pm and 8pm the day prior.",
  },
  {
    step: "04",
    title: "Surgery day, then home.",
    body:
      "Surgery starts at 9am, finishes by 5–6pm depending on graft count. You return to the hotel that night, take it easy for one more day, and can fly home on day three. Most patients are back to desk work the day they land.",
  },
];

const stayDetails = [
  {
    title: "Where to stay.",
    body:
      "Three partner hotels within a ten-minute drive of the clinic offer Toronto.Hair patient rates: a quiet boutique option, a full-service business hotel with executive lounges, and a long-stay suite property for travellers bringing family. Booking links sent with your surgery confirmation.",
  },
  {
    title: "Getting around.",
    body:
      "Uber and Lyft are reliable from Pearson and downtown. Pre-arranged airport pickup is available on request: black-car service, direct to your hotel. The clinic itself is a short ride from the partner hotels; we book your morning car the day before.",
  },
  {
    title: "How long to stay.",
    body:
      "Three nights is standard: arrive day before, surgery day, recovery day, fly home morning of day three. Five nights is recommended for international patients flying eight-plus hours, to allow a buffer day and a check-in visit before departure.",
  },
];

const audienceNotes = [
  {
    flag: "For US patients",
    title: "Toronto vs the US, plainly.",
    body:
      "Procedures are quoted in Canadian dollars, with HST already included in the quoted figure. No surprise tax line on surgery day. The Canadian–US exchange rate typically gives US patients a meaningful effective discount versus comparable senior-surgeon work in the US, and Pearson is a 1-hour direct flight from most northeast US hubs. Most US patients find the all-in cost (procedure + flight + hotel) lands materially below comparable US senior-surgeon clinics. We&rsquo;ll quote your specific case in writing after you send photos.",
  },
  {
    flag: "For international patients",
    title: "Visas, customs, language.",
    body:
      "Citizens of most Western countries can enter Canada visa-free with an eTA (Electronic Travel Authorization). Apply online before you travel; approval is usually instant. Bring your passport and the surgery confirmation letter we'll send you. Toronto is English-first; consultations can be conducted in English, French, Punjabi, Hindi, or Farsi where useful.",
  },
];

const testimonialReviews: { url: string; title: string; quote: string; who: string }[] = [];

export default function TravelToTorontoPage() {
  return (
    <>
      <PageHero
        backgroundImage="/travel-to-toronto/hero.jpg"
        backgroundPosition="center 35%"
        figureNum="For Travelers"
        figureLabel="✦"
        eyebrow="Travel to Toronto"
        headline="The realistic"
        italicTail="logistics."
        lead="For US patients, the currency advantage covers most of your travel. For international patients, Toronto Pearson is direct from every major hub. Three nights, one surgery day, then home. Here's how it actually goes."
        metaRight={
          <>
            Clinic in <strong>Oakville, Ontario</strong>
            <br />
            30 minutes from <strong>Pearson Intl. (YYZ)</strong>
          </>
        }
      />

      {/* Why Toronto */}
      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "1080px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER I</span>
            <span>Why Toronto</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">Three reasons <em>patients fly here.</em></h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1.5rem",
              marginTop: "2.5rem",
            }}
          >
            {whyToronto.map((w) => (
              <article
                key={w.num}
                style={{
                  padding: "2rem 1.75rem",
                  background: "var(--th-paper)",
                  border: "1px solid rgba(148, 115, 58, 0.22)",
                  borderRadius: "2px",
                  position: "relative",
                }}
              >
                <div className="overline" style={{ marginBottom: "1rem", color: "var(--th-gold-3)" }}>
                  Reason {w.num}
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.5rem",
                    fontWeight: 500,
                    lineHeight: 1.2,
                    marginBottom: "1rem",
                    color: "var(--th-text-on-light)",
                  }}
                >
                  {w.title}
                </h3>
                <p style={{ fontSize: "1rem", lineHeight: 1.65, color: "var(--th-text-on-light)" }}>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Trip flow: 4 step */}
      <section className="section">
        <div className="container" style={{ maxWidth: "780px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER II</span>
            <span>Your Trip, Simplified</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">Four steps, <em>start to finish.</em></h2>

          <ol className="fs-timeline" style={{ marginTop: "2.5rem" }}>
            {tripFlow.map((t) => (
              <li key={t.step} className="fs-timeline-item">
                <div className="fs-timeline-year">Step {t.step}</div>
                <h3>{t.title}</h3>
                <p>{t.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Stay details */}
      <section id="hotels" className="section section--paper">
        <div className="container" style={{ maxWidth: "1080px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER III</span>
            <span>Logistics</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">Hotels, transport, <em>stay length.</em></h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1.5rem",
              marginTop: "2.5rem",
            }}
          >
            {stayDetails.map((s, i) => (
              <article
                key={s.title}
                style={{
                  padding: "2rem 1.75rem",
                  background: "var(--th-paper)",
                  border: "1px solid rgba(148, 115, 58, 0.22)",
                  borderRadius: "2px",
                }}
              >
                <div className="overline" style={{ marginBottom: "1rem", color: "var(--th-gold-3)" }}>
                  {String(i + 1).padStart(2, "0")} / Logistics
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.5rem",
                    fontWeight: 500,
                    lineHeight: 1.2,
                    marginBottom: "1rem",
                    color: "var(--th-text-on-light)",
                  }}
                >
                  {s.title}
                </h3>
                <p style={{ fontSize: "1rem", lineHeight: 1.65, color: "var(--th-text-on-light)" }}>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Day of surgery */}
      <section className="section section--ink-deep">
        <div className="container" style={{ maxWidth: "780px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER IV</span>
            <span>Surgery Day</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">A long day. <em>Worth it.</em></h2>
          <div className="fs-editorial">
            <p>
              You arrive at the clinic at 8:30am. You meet Dr. Jones (or, if you&rsquo;ve already met him on Zoom,
              you reconnect) and we sit you up at the mirror to draw the hairline by hand. You see it before any
              graft is placed. We adjust until it&rsquo;s right.
            </p>
            <p>
              Local anesthesia is administered. You&rsquo;re comfortable, awake, and watch a film or read or doze
              while we work. Lunch is brought in around 1pm. Most patients describe surgery day as a long quiet
              day rather than a stressful one.
            </p>
            <p>
              By 5–6pm you&rsquo;re finished. We bandage the donor area only; the recipient area is left open to
              breathe. You head back to the hotel, eat a quiet dinner, sleep on a special pillow we provide, and
              the next day you can fly home if your itinerary permits.
            </p>
          </div>
        </div>
      </section>

      {/* For US / International */}
      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "1080px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER V</span>
            <span>For US &amp; International Patients</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">The two questions <em>we get most.</em></h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "1.5rem",
              marginTop: "2.5rem",
            }}
          >
            {audienceNotes.map((a) => (
              <article
                key={a.flag}
                style={{
                  padding: "2.25rem",
                  background: "var(--th-paper)",
                  border: "1px solid rgba(148, 115, 58, 0.25)",
                  borderLeft: "3px solid var(--th-gold-3)",
                  borderRadius: "2px",
                }}
              >
                <div className="overline" style={{ marginBottom: "1rem", color: "var(--th-gold-3)" }}>
                  {a.flag}
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.625rem",
                    fontWeight: 500,
                    lineHeight: 1.15,
                    marginBottom: "1rem",
                    color: "var(--th-text-on-light)",
                  }}
                >
                  {a.title}
                </h3>
                <p style={{ fontSize: "1rem", lineHeight: 1.7, color: "var(--th-text-on-light)" }}>{a.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Real testimonial */}
      <section className="section section--light">
        <div className="container" style={{ maxWidth: "880px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER VI</span>
            <span>Out-of-Towner Reviews</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">Verified, <em>third-party hosted.</em></h2>
          <div className="fs-editorial" style={{ maxWidth: "60ch" }}>
            <p>
              Dr. Jones&rsquo;s patient reviews, including out-of-town and international cases, live on RealSelf.
              Below: one example. The full collection of 36 reviews averaging 4.8 / 5 with 100% five-star ratings
              is on the RealSelf profile.
            </p>
          </div>

          <div className="fs-review-grid" style={{ marginTop: "2rem" }}>
            {testimonialReviews.map((r) => (
              <a key={r.url} href={r.url} target="_blank" rel="noopener" className="fs-review-card">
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
        </div>
      </section>

      {/* CTA shelf */}
      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Plan your visit</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>
            The simplest start is a photo consultation. Dr. Jones reviews and sends back an assessment within 48
            hours. From there, a free Zoom locks in your candidacy and surgery date. Travel arrangements come
            after.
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
