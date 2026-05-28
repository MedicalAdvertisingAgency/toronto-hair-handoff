import Link from "next/link";
import { ConsultationSection } from "@/components/homepage/ConsultationSection";

function bgImageSet(src: string): string {
  if (src.startsWith("/") && /\.(jpe?g|png)$/i.test(src)) {
    const webp = src.replace(/\.(jpe?g|png)$/i, ".webp");
    const mime = /\.png$/i.test(src) ? "image/png" : "image/jpeg";
    return `image-set(url('${webp}') type("image/webp"), url('${src}') type("${mime}"))`;
  }
  return `url('${src}')`;
}

const personaSpreads = [
  {
    badge: "P · 01",
    photoUrl: "/personas/p1.jpg",
    question: "“I'm just realizing this is happening to me.”",
    title: "Just Starting to Notice",
    empathy:
      "You've spotted thinning at the temples, more hair in the drain, a hairline that doesn't look the way you remember. You don't know what's normal yet, what's permanent, or what to do about any of it. Start here.",
    steps: [
      { href: "/hair-loss/male-pattern-baldness", text: "First, understand what's happening to your hair" },
      { href: "/resources/norwood-tool", text: "Use the Norwood tool to find your stage" },
      { href: "/non-surgical", text: "Read about non-surgical options first" },
      { href: "/contact/photo-consultation", text: "When you're ready, send photos for a free read" },
    ],
    cta: { href: "/hair-loss", label: "Start with the basics", style: "ghost" as const },
  },
  {
    badge: "P · 02",
    photoUrl: "/personas/p2.jpg",
    question: "“I've decided. Now I'm comparing clinics.”",
    title: "Ready to Choose",
    empathy:
      "You know what FUE means. You've watched the videos. Now you're vetting where to have it done. Here's how to evaluate Dr. Jones's body of work (twenty-five years of cases, papers, and the surgeons he's trained) before you book a consult.",
    steps: [
      { href: "/why-toronto-hair/medical-director", text: "Read about Dr. Jones, his career, and his work" },
      { href: "/why-toronto-hair/credentials", text: "Review credentials, publications, and the public registers" },
      { href: "/why-toronto-hair/the-jones-technique", text: "Understand the technique behind every procedure" },
      { href: "/contact/book-consultation", text: "Book a free Zoom with Dr. Jones" },
    ],
    cta: { href: "/contact/book-consultation", label: "Book a Free Consultation", style: "primary" as const },
  },
  {
    badge: "P · 03",
    photoUrl: "/personas/p3.jpg",
    question: "“I'm not trying to look thirty. I'm trying to look like myself.”",
    title: "Later in Life",
    empathy:
      "You waited until the timing was right, and biologically, it often is. Mature donor hair has stabilized, your loss pattern is fully expressed, and a hairline can be designed to suit the face you have now. Most patients in this group are excellent candidates and recover quickly. The procedure is the same; the conversation is different.",
    steps: [
      { href: "/patients/later-in-life", text: "Read about candidacy after sixty" },
      { href: "/results#mature-cases", text: "See cases of patients in your age range" },
      { href: "/contact/photo-consultation", text: "Send photos for a private review" },
      { href: "/contact/book-consultation", text: "Book a discreet Zoom consultation" },
    ],
    cta: { href: "/patients/later-in-life", label: "After sixty & ready", style: "ghost" as const },
  },
  {
    badge: "P · 04",
    photoUrl: "https://images.unsplash.com/photo-1517090504586-fde19ea6066f?w=900&q=80&auto=format&fit=crop",
    question: "“I'd fly in. How does that even work?”",
    title: "Coming From Out of Town",
    empathy:
      "For US patients, the currency advantage covers most of your travel. For international patients, Toronto Pearson is direct from every major hub. Here's the realistic logistics: fly in the day before, recover for two nights, fly home day three.",
    steps: [
      { href: "/patients/travel-to-toronto", text: "Read the full travel guide" },
      { href: "/contact/photo-consultation", text: "Submit photos for an async review" },
      { href: "/contact/book-consultation", text: "Book a Zoom consult (time-zone flexible)" },
      { href: "/patients/travel-to-toronto#hotels", text: "See partner hotels and trip planning" },
    ],
    cta: { href: "/patients/travel-to-toronto", label: "Read the Travel Guide", style: "ghost" as const },
  },
  {
    badge: "P · 05",
    photoUrl: "/personas/p5.jpg",
    question: "“I was told women aren't candidates for this.”",
    title: "Female Hair Loss",
    empathy:
      "Female hair loss is more complicated than male, and most clinics treat it like an afterthought. The first job here isn't to plan a transplant: it's to figure out what's actually happening, which often involves bloodwork, hormones, or a referral to a trichologist.",
    steps: [
      { href: "/hair-loss/female-pattern-hair-loss", text: "Read about female pattern hair loss" },
      { href: "/hair-loss/female-pattern-hair-loss/ludwig-scale-explained", text: "Find your stage on the Ludwig scale" },
      { href: "/procedures/female-hair-transplant", text: "Learn how female restoration is different" },
      { href: "/contact/photo-consultation", text: "Send photos for a private review" },
    ],
    cta: { href: "/procedures/female-hair-transplant", label: "Female Restoration", style: "ghost" as const },
  },
  {
    badge: "P · 06",
    photoUrl: "/personas/p6.jpg",
    question: "“My last procedure didn't work. Can this be fixed?”",
    title: "Repair From Elsewhere",
    empathy:
      "A previous transplant that didn't take. A pluggy hairline. Visible scarring. Density that never came in. Dr. Jones has spent decades correcting work from other clinics, including some of the most complex repair cases in the field. Honest assessment first, plan second.",
    steps: [
      { href: "/procedures/repair-and-revision", text: "Read about repair & revision work" },
      { href: "/results/reviews", text: "Read repair-case patient reviews on RealSelf and RateMDs" },
      { href: "/contact/photo-consultation", text: "Send photos for an honest assessment" },
      { href: "/contact/book-consultation", text: "Book a private Zoom to discuss next steps" },
    ],
    cta: { href: "/procedures/repair-and-revision", label: "Repair Specialty", style: "ghost" as const },
  },
];

const procedureTiles = [
  { href: "/procedures/fue-hair-transplant", num: "01 / If You're Losing Your Hairline", title: "FUE", body: "A natural hairline restored without a linear scar. Recovery in days, results over months.", className: "pt-1" },
  { href: "/procedures/fut-hair-transplant", num: "02 / If You Need Maximum Density", title: "FUT", body: "The most grafts in a single session, when coverage is the priority. Hair styled longer hides any scar.", className: "pt-2" },
  { href: "/procedures/female-hair-transplant", num: "03 / If You're a Woman With Thinning", title: "Female", body: "Restoration designed for female patterns. First the diagnosis, then the right plan: surgical or otherwise.", className: "pt-3" },
  { href: "/procedures/eyebrow-transplant", num: "04 / If Your Brows Are Sparse", title: "Eyebrow", body: "Hair-by-hair detail work that looks like it grew there. No more daily pencil. No microblading touch-ups.", className: "pt-4" },
  { href: "/procedures/beard-transplant", num: "05 / If Your Beard Is Patchy", title: "Beard", body: "Filled in where genetics let you down. The beard you'd grow if you could.", className: "pt-5" },
  { href: "/procedures/repair-and-revision", num: "06 / If a Previous Procedure Failed", title: "Repair", body: "Fixing what another clinic got wrong, when it can be fixed. Honest answers when it can't.", className: "pt-6" },
];

export default function HomePage() {
  return (
    <>
      {/* ============== HERO ============== */}
      <section className="hero">
        {/* Hero background image: golf-club-preparation source (ASSETS/), wired via globals.css .hero-bg-photo. */}
        <div className="hero-bg-photo" />
        <div className="hero-grid" />
        <div className="hero-rail hero-rail-left" />
        <div className="hero-rail hero-rail-right" />
        <div className="hero-corner hero-corner-tl" />
        <div className="hero-corner hero-corner-tr" />
        <div className="hero-corner hero-corner-bl" />
        <div className="hero-corner hero-corner-br" />

        <div className="hero-content">
          <div className="hero-typeplate">
            <div className="hero-meta">
              <span className="hero-meta-line" />
              <span className="overline">Toronto.Hair · Oakville, Ontario · Est. 2026</span>
            </div>

            <h1 className="display-l h-caps hero-headline">
              The hair<br />
              <span className="italic-line">you should have had.</span>
            </h1>

            <p className="hero-sub">
              A natural hairline. Real density. Hair that looks like it always grew there. Performed in Oakville
              under the supervision of a surgeon with twenty-five years of FUE experience.
            </p>

            <div className="hero-cta">
              <a href="#consult" className="btn btn--primary">
                Start Your Consultation <span className="arrow">→</span>
              </a>
              <Link href="/why-toronto-hair/founding-story" className="btn--link">
                Read the founding story
              </Link>
            </div>
          </div>
        </div>

        <div className="hero-stats-bar">
          <div className="hero-stats-inner">
            <div className="hero-stat">
              <div className="hero-stat-num">6,000+</div>
              <div className="hero-stat-label">Procedures</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-num">25</div>
              <div className="hero-stat-label">Years</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-num">50+</div>
              <div className="hero-stat-label">Surgeons Trained</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-num">2003</div>
              <div className="hero-stat-label">First Large FUE</div>
            </div>
            <div className="hero-stat hero-stat-credentials">
              <div className="caption" style={{ marginBottom: "0.375rem" }}>CREDENTIALED BY</div>
              <div className="caption" style={{ color: "var(--th-gold)" }}>ISHRS · ABHRS · FISHRS</div>
            </div>
          </div>
        </div>
      </section>

      {/* ============== DISPATCH — NEW TREATMENT ANNOUNCEMENT ============== */}
      <section className="dispatch-section">
        <div className="dispatch-rule" aria-hidden="true" />
        <div className="container" style={{ maxWidth: "1100px", position: "relative" }}>
          <div className="dispatch-header">
            <span className="dispatch-tag">
              <span className="dispatch-dot" aria-hidden="true" />
              New · May 2026
            </span>
            <span className="dispatch-fig">Dispatch · 01 / New Therapies</span>
          </div>

          <div className="dispatch-body">
            <div className="dispatch-main">
              <p className="dispatch-eyebrow">Combined Regenerative Treatment</p>
              <h2 className="dispatch-headline">
                Measurable regrowth without surgery.{" "}
                <span className="italic-line">Four hair-loss therapies delivered as one protocol.</span>
              </h2>
              <p className="dispatch-lead">
                PRP, exosomes, dutasteride, and minoxidil are now administered together at the
                clinic, delivered into the dermal layer by intradermal infusion rather than taken
                in isolation. Recent published studies on this four-agent approach report density
                gains above 46% and shaft-thickness gains above 62% in early cohorts. Dr. Jones
                underwent the treatment himself before adding it to the offering.
              </p>
              <div className="dispatch-ctas">
                <Link
                  href="/non-surgical/combined-regenerative-treatment"
                  className="btn btn--primary"
                >
                  Read the Full Protocol <span className="arrow">→</span>
                </Link>
                <Link href="/non-surgical" className="btn--link">
                  All non-surgical options
                </Link>
              </div>
            </div>

            <aside className="dispatch-side">
              <div className="dispatch-side-label">In the protocol</div>
              <ul className="dispatch-list">
                <li>
                  <span className="dispatch-list-num">01</span>
                  <span className="dispatch-list-text">PRP</span>
                </li>
                <li>
                  <span className="dispatch-list-num">02</span>
                  <span className="dispatch-list-text">Exosomes</span>
                </li>
                <li>
                  <span className="dispatch-list-num">03</span>
                  <span className="dispatch-list-text">Dutasteride</span>
                </li>
                <li>
                  <span className="dispatch-list-num">04</span>
                  <span className="dispatch-list-text">Minoxidil</span>
                </li>
              </ul>
              <p className="dispatch-side-note">
                Most clinics offer one. We now offer all four, delivered together by intradermal
                infusion.
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* ============== PERSONA SPREADS ============== */}
      <section className="lanes-section">
        <div className="container">
          <div className="lanes-intro">
            <div className="fig-mark">
              <span className="line" />
              <span className="num">FIG. 02</span>
              <span>Where to Start</span>
              <span className="line" />
            </div>
            <h2 className="display-m h-caps reveal" style={{ marginBottom: "1rem" }}>
              Six paths in. <span className="italic-line">Find yours.</span>
            </h2>
            <p className="lead reveal" style={{ margin: "0 auto" }}>
              Different patients arrive with different questions. Find the one closest to where you are right now, and
              follow the path we&apos;ve laid out for you.
            </p>
          </div>

          <div className="spreads-stack">
            {personaSpreads.map((spread) => (
              <article key={spread.badge} className="spread reveal">
                <div className="spread-photo">
                  <div
                    className="spread-photo-zoom"
                    style={{ backgroundImage: bgImageSet(spread.photoUrl) }}
                  />
                  <span className="spread-badge">{spread.badge}</span>
                </div>
                <div className="spread-content">
                  <p className="spread-question">{spread.question}</p>
                  <h3 className="spread-title">{spread.title}</h3>
                  <p className="spread-empathy">{spread.empathy}</p>

                  <div className="spread-journey">
                    <div className="spread-journey-label">Where to start</div>
                    <ul className="spread-steps">
                      {spread.steps.map((step, i) => (
                        <li key={step.href + i} className="spread-step">
                          <span className="spread-step-num">{String(i + 1).padStart(2, "0")} →</span>
                          {step.href.startsWith("http") ? (
                            <a href={step.href} className="spread-step-link" target="_blank" rel="noopener">
                              {step.text}
                            </a>
                          ) : (
                            <Link href={step.href} className="spread-step-link">
                              {step.text}
                            </Link>
                          )}
                          <span className="spread-step-arrow">↗</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link href={spread.cta.href} className={`btn btn--${spread.cta.style} spread-cta`}>
                    {spread.cta.label} <span className="arrow">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <p className="lanes-note">
            <strong>Not sure which one you are?</strong> Most patients aren&apos;t, and that&apos;s fine.{" "}
            <a href="#consult">Start with the form below</a>
          </p>
        </div>
      </section>

      {/* ============== CONSULTATION FORM ============== */}
      <ConsultationSection />

      {/* ============== PROCEDURES ============== */}
      <section className="section section--light">
        <div className="container">
          <div className="fig-mark">
            <span className="num">FIG. 04</span>
            <span>Procedures</span>
            <span className="line" />
            <span>Six categories of restoration</span>
          </div>

          <div className="intro-2col">
            <h2 className="display-m h-caps reveal" style={{ maxWidth: "18ch" }}>
              Whatever you&apos;re losing, <span className="italic-line">we restore.</span>
            </h2>
            <p className="lead reveal" style={{ margin: 0 }}>
              Receding hairline. Thinning crown. Patchy beard. Sparse eyebrows. A previous transplant that didn&apos;t
              take. There&apos;s a procedure for each, and you&apos;ll know exactly which one fits before you book a
              thing.
            </p>
          </div>

          <div className="procedures-grid">
            {procedureTiles.map((tile) => (
              <Link key={tile.href} href={tile.href} className={`procedure-tile ${tile.className} reveal`}>
                <div className="procedure-tile-photo" />
                <div className="procedure-tile-content">
                  <div className="procedure-tile-num">{tile.num}</div>
                  <h4>{tile.title}</h4>
                  <p>{tile.body}</p>
                  <span className="btn--link">
                    Learn more <span className="arrow">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============== FOUNDER BAND ============== */}
      <section className="section" style={{ padding: 0 }}>
        <div className="founder-band">
          <div className="founder-photo" />
          <div className="founder-content">
            <div className="overline" style={{ marginBottom: "1.5rem" }}>The Surgeon · FIG. 05</div>
            <h2 className="display-m h-caps">Dr. Robert Jones</h2>
            <p className="founder-quote">
              &ldquo;Some of you will leave a consultation with me with a procedure date. Others will leave with a
              prescription, or a &lsquo;wait a year and let&apos;s revisit.&rsquo; My job is to give you the right
              answer for your situation, not the answer that fills my surgery slot.&rdquo;
            </p>

            <div className="founder-bow">
              <div className="founder-bow-label">Twenty-five years on record</div>
              <div className="founder-bow-grid">
                <Link href="/why-toronto-hair/credentials" className="founder-bow-item">
                  <span className="founder-bow-num">01 /</span>
                  <span className="founder-bow-text">
                    <strong>Credentials &amp; record</strong>
                    <span>Boards, fellowships, publications, public registers</span>
                  </span>
                  <span className="founder-bow-arrow">→</span>
                </Link>
                <Link href="/resources/research-and-publications" className="founder-bow-item">
                  <span className="founder-bow-num">02 /</span>
                  <span className="founder-bow-text">
                    <strong>Published research</strong>
                    <span>Peer-reviewed papers in ISHRS journals</span>
                  </span>
                  <span className="founder-bow-arrow">↗</span>
                </Link>
                <Link href="/why-toronto-hair/founding-story" className="founder-bow-item">
                  <span className="founder-bow-num">03 /</span>
                  <span className="founder-bow-text">
                    <strong>The founding story</strong>
                    <span>Why our gallery here is being rebuilt</span>
                  </span>
                  <span className="founder-bow-arrow">↗</span>
                </Link>
              </div>
            </div>

            <div style={{ display: "flex", gap: "1.5rem", alignItems: "center", flexWrap: "wrap" }}>
              <Link href="/why-toronto-hair/founding-story" className="btn btn--ghost">
                Read more <span className="arrow">→</span>
              </Link>
              <Link href="/why-toronto-hair/credentials" className="btn--link">
                Credentials
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============== PILLARS ============== */}
      <section className="section section--light">
        <div className="container">
          <div className="fig-mark">
            <span className="num">FIG. 06</span>
            <span>What You Get</span>
            <span className="line" />
            <span>The patient outcome</span>
          </div>

          <div className="intro-2col">
            <h2 className="display-m h-caps reveal" style={{ maxWidth: "20ch" }}>
              Three things <span className="italic-line">you&apos;ll actually receive.</span>
            </h2>
            <p className="lead reveal" style={{ margin: 0 }}>
              Forget our credentials for a minute. Here&apos;s what you walk away with, in order: a hairline that looks
              like it always grew there, a recovery you can plan around your life, and an honest answer if surgery
              isn&apos;t right for you.
            </p>
          </div>

          <div className="pillars-grid">
            <div className="pillar-card pillar-card--light reveal">
              <div className="pillar-num">01</div>
              <div className="overline" style={{ marginBottom: "1rem" }}>What You Get</div>
              <h3>Hair that looks like it always grew there</h3>
              <p>
                Not a stamped-on hairline. Not pluggy. Hair that ages with you, falls naturally, and styles however you
                want. Twelve months in, no one will know unless you tell them.
              </p>
            </div>
            <div className="pillar-card pillar-card--light reveal">
              <div className="pillar-num">02</div>
              <div className="overline" style={{ marginBottom: "1rem" }}>What You Get</div>
              <h3>One day. Then back to your life.</h3>
              <p>
                You arrive in the morning, you leave in the evening, you take a long weekend off work. Most patients
                are presentable in seven to ten days. By month four, you&apos;ll see new growth. By month twelve,
                you&apos;re done.
              </p>
            </div>
            <div className="pillar-card pillar-card--light reveal">
              <div className="pillar-num">03</div>
              <div className="overline" style={{ marginBottom: "1rem" }}>What You Get</div>
              <h3>Honest answers, including no.</h3>
              <p>
                Some patients leave a consultation with a procedure date. Others leave with a prescription, a referral,
                or a &ldquo;wait a year.&rdquo; You&apos;ll get the right answer for you, not the answer that books the
                surgery slot.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
