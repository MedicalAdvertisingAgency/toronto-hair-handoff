"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

type MegaKey = "procedures" | "hairloss" | "results" | "why" | "patients" | "resources";

const ChevronIcon = () => (
  <svg className="chevron" viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M1 1.5L6 6.5L11 1.5" />
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
  </svg>
);

const PinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </svg>
);

export function SiteChrome() {
  const navRef = useRef<HTMLElement | null>(null);
  const [openMega, setOpenMega] = useState<MegaKey | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const updateMegaPosition = useCallback(() => {
    const nav = navRef.current;
    if (!nav) return;
    const rect = nav.getBoundingClientRect();
    document.documentElement.style.setProperty("--nav-bottom", `${rect.bottom}px`);
  }, []);

  useEffect(() => {
    updateMegaPosition();
    const onScroll = () => {
      const nav = navRef.current;
      if (!nav) return;
      if (window.scrollY > 60) nav.classList.add("scrolled");
      else nav.classList.remove("scrolled");
      updateMegaPosition();
    };
    const onResize = () => updateMegaPosition();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [updateMegaPosition]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target?.closest(".nav-item")) setOpenMega(null);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (drawerOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && drawerOpen) setDrawerOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  // Reveal-on-scroll: process any .reveal element ever attached to the DOM.
  //
  // SiteChrome lives in the app-router layout, so it mounts once and stays
  // mounted across route changes. The IntersectionObserver was previously set
  // up only at mount, which meant .reveal elements introduced by later
  // client-side navigation (e.g. clicking the logo to return home from an
  // inside page) were never observed and stayed permanently at opacity:0.
  // A pathname-dep effect alone wasn't reliable - the new route's DOM
  // wasn't always queryable at the moment the effect fired. A MutationObserver
  // on document.body catches every newly-attached .reveal regardless of timing.
  useEffect(() => {
    let safety: ReturnType<typeof setTimeout> | null = null;

    const intersection = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const parent = entry.target.parentElement;
          const siblings = parent
            ? Array.from(parent.children).filter((c) => c.classList.contains("reveal"))
            : [];
          const idx = Math.max(0, siblings.indexOf(entry.target as Element));
          setTimeout(() => entry.target.classList.add("in"), Math.min(idx, 5) * 80);
          intersection.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -10% 0px" },
    );

    const process = () => {
      const els = document.querySelectorAll<HTMLElement>(".reveal:not(.in)");
      if (els.length === 0) return;
      const vh = window.innerHeight;
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < vh) el.classList.add("in");
        else intersection.observe(el);
      });
      // Re-arm the safety net for this batch of unrevealed elements.
      if (safety) clearTimeout(safety);
      safety = setTimeout(() => {
        document
          .querySelectorAll<HTMLElement>(".reveal:not(.in)")
          .forEach((el) => el.classList.add("in"));
      }, 3000);
    };

    process();

    const mutation = new MutationObserver((mutations) => {
      let hasNewReveal = false;
      for (const m of mutations) {
        for (const node of m.addedNodes) {
          if (node.nodeType !== 1) continue;
          const el = node as HTMLElement;
          if (el.classList?.contains("reveal") || el.querySelector?.(".reveal:not(.in)")) {
            hasNewReveal = true;
            break;
          }
        }
        if (hasNewReveal) break;
      }
      if (hasNewReveal) process();
    });
    mutation.observe(document.body, { childList: true, subtree: true });

    return () => {
      intersection.disconnect();
      mutation.disconnect();
      if (safety) clearTimeout(safety);
    };
  }, []);

  const handleMegaEnter = (key: MegaKey) => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    setOpenMega(key);
  };
  const handleMegaLeave = () => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    closeTimeout.current = setTimeout(() => setOpenMega(null), 200);
  };
  const handleMegaClick = (key: MegaKey) => {
    setOpenMega((prev) => (prev === key ? null : key));
  };

  const navItemClass = (key: MegaKey) => `nav-item${openMega === key ? " open" : ""}`;
  const accordionClass = (key: string) => `m-accordion${openAccordion === key ? " open" : ""}`;
  const toggleAccordion = (key: string) =>
    setOpenAccordion((prev) => (prev === key ? null : key));
  const closeDrawerAndNav = () => setDrawerOpen(false);

  return (
    <>
      {/* ============== PROMO BANNER ============== */}
      <Link
        href="/patients/considering-turkey"
        className="promo-banner"
        aria-label="Canadian Care, Turkey Prices — read the comparison"
      >
        <div className="promo-banner-inner">
          <span className="promo-banner-text">
            <span className="promo-banner-display">Canadian Care.</span>
            <span className="promo-banner-italic">Turkey Prices.</span>
          </span>
          <span className="promo-banner-sep" aria-hidden="true" />
          <span className="promo-banner-cta">
            Read the comparison <span className="arrow">→</span>
          </span>
        </div>
      </Link>

      {/* ============== UTILITY BAR ============== */}
      <div className="utility-bar">
        <div className="utility-inner">
          <div className="util-left">
            <a href="tel:9052361048" className="util-item">
              <PhoneIcon />
              <span>(905) 236-1048</span>
            </a>
            <a href="https://maps.google.com" className="util-item" target="_blank" rel="noopener">
              <PinIcon />
              <span>1495 Cornwall Rd, Suite 31, Oakville</span>
            </a>
            <span className="util-item">
              <ClockIcon />
              <span>Mon–Fri 9–5 EST</span>
            </span>
          </div>
          <div className="util-right">
            <span className="util-status">
              <span className="dot" />
              <span>Currently accepting new patients</span>
            </span>
            <div className="util-creds">
              <span>ISHRS</span>
              <span>ABHRS</span>
              <span>FISHRS</span>
            </div>
          </div>
        </div>
      </div>

      {/* ============== NAV ============== */}
      <nav className="nav" id="nav" ref={navRef}>
        <div className="nav-inner">
          <Link href="/" className="logo">
            <div className="logo-mark">T</div>
            <div className="logo-wordmark">
              TORONTO<span className="dot">.</span>HAIR
            </div>
          </Link>

          <div className="nav-items">
            {/* PROCEDURES MEGA */}
            <div
              className={navItemClass("procedures")}
              data-mega="procedures"
              onMouseEnter={() => handleMegaEnter("procedures")}
              onMouseLeave={handleMegaLeave}
            >
              <button className="nav-trigger" type="button" onClick={() => handleMegaClick("procedures")}>
                Procedures <ChevronIcon />
              </button>
              <div className="mega-menu">
                <div className="mega-inner">
                  <div className="mega-grid">
                    <div className="mega-col">
                      <div className="mega-col-header"><span className="num">01 /</span> Surgical</div>
                      <ul className="mega-link-list">
                        <li><Link href="/procedures/fue-hair-transplant" className="mega-link"><div><div className="mega-link-text">FUE</div><div className="mega-link-desc">Follicular unit extraction</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/procedures/fut-hair-transplant" className="mega-link"><div><div className="mega-link-text">FUT</div><div className="mega-link-desc">Strip surgery, max density</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/procedures/fue-hair-transplant/no-shave-fue" className="mega-link"><div><div className="mega-link-text">No-Shave FUE</div><div className="mega-link-desc">Discreet recovery</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/procedures/fue-hair-transplant/large-session-fue" className="mega-link"><div><div className="mega-link-text">Large-Session FUE</div><div className="mega-link-desc">4,500+ grafts in one day</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/procedures/fue-hair-transplant/body-hair-transplant" className="mega-link"><div><div className="mega-link-text">Body Hair</div><div className="mega-link-desc">Beard or chest as donor</div></div><span className="mega-link-arrow">→</span></Link></li>
                      </ul>
                    </div>
                    <div className="mega-col">
                      <div className="mega-col-header"><span className="num">02 /</span> Specialty</div>
                      <ul className="mega-link-list">
                        <li><Link href="/procedures/eyebrow-transplant" className="mega-link"><div><div className="mega-link-text">Eyebrow</div><div className="mega-link-desc">Hair-by-hair sculpting</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/procedures/beard-transplant" className="mega-link"><div><div className="mega-link-text">Beard</div><div className="mega-link-desc">For patchy or absent beards</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/procedures/female-hair-transplant" className="mega-link"><div><div className="mega-link-text">Female</div><div className="mega-link-desc">Designed for female patterns</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/procedures/repair-and-revision" className="mega-link"><div><div className="mega-link-text">Repair &amp; Revision</div><div className="mega-link-desc">Fix bad work from elsewhere</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/procedures/fue-vs-fut" className="mega-link"><div><div className="mega-link-text">FUE vs FUT</div><div className="mega-link-desc">The honest comparison</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/procedures/hairline-design" className="mega-link"><div><div className="mega-link-text">Hairline Design</div><div className="mega-link-desc">The most artistic step</div></div><span className="mega-link-arrow">→</span></Link></li>
                      </ul>
                    </div>
                    <div className="mega-col mega-feature">
                      <div className="mega-feature-photo" style={{ backgroundImage: "image-set(url('/mega/procedures.webp') type('image/webp'), url('/mega/procedures.jpg') type('image/jpeg'))" }} />
                      <div className="mega-feature-content">
                        <span className="mega-feature-tag">Featured</span>
                        <h4 className="mega-feature-title">The Jones Technique</h4>
                        <p className="mega-feature-desc">Twenty-five years of refinement. The methodology that defines our practice.</p>
                        <Link href="/why-toronto-hair/the-jones-technique" className="btn--link" style={{ color: "var(--th-gold-light)", borderColor: "var(--th-gold-light)" }}>Read more <span className="arrow">→</span></Link>
                      </div>
                    </div>
                    <div className="mega-col">
                      <div className="mega-col-header"><span className="num">03 /</span> Non-Surgical</div>
                      <ul className="mega-link-list">
                        <li><Link href="/non-surgical/combined-regenerative-treatment" className="mega-link"><div><div className="mega-link-text">Combined Regenerative <span className="mega-link-badge">NEW</span></div><div className="mega-link-desc">PRP + Exosomes + Dutasteride + Minoxidil</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/non-surgical/finasteride" className="mega-link"><div><div className="mega-link-text">Finasteride</div><div className="mega-link-desc">Honestly explained</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/non-surgical/minoxidil" className="mega-link"><div><div className="mega-link-text">Minoxidil</div><div className="mega-link-desc">Topical or oral</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/non-surgical/prp" className="mega-link"><div><div className="mega-link-text">PRP</div><div className="mega-link-desc">Platelet-rich plasma</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/non-surgical/exosomes" className="mega-link"><div><div className="mega-link-text">Exosomes</div><div className="mega-link-desc">Where the science is</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/non-surgical/scalp-micropigmentation" className="mega-link"><div><div className="mega-link-text">SMP</div><div className="mega-link-desc">Scalp micropigmentation</div></div><span className="mega-link-arrow">→</span></Link></li>
                      </ul>
                    </div>
                  </div>
                  <div className="mega-footer">
                    <span>Not sure which is right for you?</span>
                    <Link href="/resources/candidacy-quiz" className="mega-footer-cta">Take the candidacy quiz <span>→</span></Link>
                  </div>
                </div>
              </div>
            </div>

            {/* HAIR LOSS MEGA */}
            <div
              className={navItemClass("hairloss")}
              data-mega="hairloss"
              onMouseEnter={() => handleMegaEnter("hairloss")}
              onMouseLeave={handleMegaLeave}
            >
              <button className="nav-trigger" type="button" onClick={() => handleMegaClick("hairloss")}>
                Hair Loss <ChevronIcon />
              </button>
              <div className="mega-menu">
                <div className="mega-inner">
                  <div className="mega-grid">
                    <div className="mega-col">
                      <div className="mega-col-header"><span className="num">01 /</span> By Pattern</div>
                      <ul className="mega-link-list">
                        <li><Link href="/hair-loss/male-pattern-baldness" className="mega-link"><div><div className="mega-link-text">Male Pattern</div><div className="mega-link-desc">DHT-driven, predictable</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/hair-loss/male-pattern-baldness/norwood-scale-explained" className="mega-link"><div><div className="mega-link-text">Norwood Scale</div><div className="mega-link-desc">Stages I–VII explained</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/hair-loss/female-pattern-hair-loss" className="mega-link"><div><div className="mega-link-text">Female Pattern</div><div className="mega-link-desc">More complex than male</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/hair-loss/female-pattern-hair-loss/ludwig-scale-explained" className="mega-link"><div><div className="mega-link-text">Ludwig Scale</div><div className="mega-link-desc">Female loss stages</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/hair-loss/dht-and-hair-loss" className="mega-link"><div><div className="mega-link-text">DHT Explained</div><div className="mega-link-desc">The hormone behind it</div></div><span className="mega-link-arrow">→</span></Link></li>
                      </ul>
                    </div>
                    <div className="mega-col">
                      <div className="mega-col-header"><span className="num">02 /</span> By Cause</div>
                      <ul className="mega-link-list">
                        <li><Link href="/hair-loss/causes/androgenetic-alopecia" className="mega-link"><div><div className="mega-link-text">Androgenetic</div><div className="mega-link-desc">Most common cause</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/hair-loss/causes/alopecia-areata" className="mega-link"><div><div className="mega-link-text">Alopecia Areata</div><div className="mega-link-desc">Autoimmune patches</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/hair-loss/causes/telogen-effluvium" className="mega-link"><div><div className="mega-link-text">Telogen Effluvium</div><div className="mega-link-desc">Stress-driven shedding</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/hair-loss/causes/postpartum-hair-loss" className="mega-link"><div><div className="mega-link-text">Postpartum</div><div className="mega-link-desc">After the baby</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/hair-loss/causes/menopause-hair-loss" className="mega-link"><div><div className="mega-link-text">Menopause</div><div className="mega-link-desc">Hormonal changes</div></div><span className="mega-link-arrow">→</span></Link></li>
                      </ul>
                    </div>
                    <div className="mega-col mega-feature">
                      <div className="mega-feature-photo" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80&auto=format&fit=crop')" }} />
                      <div className="mega-feature-content">
                        <span className="mega-feature-tag">Quick Tool</span>
                        <h4 className="mega-feature-title">Norwood Self-Assessment</h4>
                        <p className="mega-feature-desc">Click the diagram closest to you. Get an honest read on your stage and options.</p>
                        <Link href="/resources/norwood-tool" className="btn--link" style={{ color: "var(--th-gold-light)", borderColor: "var(--th-gold-light)" }}>Start the tool <span className="arrow">→</span></Link>
                      </div>
                    </div>
                    <div className="mega-col">
                      <div className="mega-col-header"><span className="num">03 /</span> By Life Stage</div>
                      <ul className="mega-link-list">
                        <li><Link href="/hair-loss/hair-loss-in-your-20s" className="mega-link"><div><div className="mega-link-text">In Your 20s</div><div className="mega-link-desc">Early-onset patterns</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/hair-loss/hair-loss-in-your-30s" className="mega-link"><div><div className="mega-link-text">In Your 30s</div><div className="mega-link-desc">Most common decade</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/hair-loss/hair-loss-in-your-40s" className="mega-link"><div><div className="mega-link-text">In Your 40s</div><div className="mega-link-desc">Stabilizing or progressing</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/hair-loss/3-cycles-of-hair-growth" className="mega-link"><div><div className="mega-link-text">Growth Cycles</div><div className="mega-link-desc">How hair actually grows</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/hair-loss/am-i-a-candidate" className="mega-link"><div><div className="mega-link-text">Am I a Candidate?</div><div className="mega-link-desc">The honest answer</div></div><span className="mega-link-arrow">→</span></Link></li>
                      </ul>
                    </div>
                  </div>
                  <div className="mega-footer">
                    <span>Surgery isn&apos;t always the right answer.</span>
                    <Link href="/non-surgical" className="mega-footer-cta">Non-surgical options <span>→</span></Link>
                  </div>
                </div>
              </div>
            </div>

            {/* RESULTS MEGA */}
            <div
              className={navItemClass("results")}
              data-mega="results"
              onMouseEnter={() => handleMegaEnter("results")}
              onMouseLeave={handleMegaLeave}
            >
              <button className="nav-trigger" type="button" onClick={() => handleMegaClick("results")}>
                Results <ChevronIcon />
              </button>
              <div className="mega-menu">
                <div className="mega-inner">
                  <div className="mega-grid">
                    <div className="mega-col">
                      <div className="mega-col-header"><span className="num">01 /</span> Where the Cases Live</div>
                      <ul className="mega-link-list">
                        <li><a href="https://www.realself.com/dr/robert-jones-oakville-on" target="_blank" rel="noopener" className="mega-link"><div><div className="mega-link-text">RealSelf Profile</div><div className="mega-link-desc">146 photos · 36 reviews · 201 Q&amp;A</div></div><span className="mega-link-arrow">↗</span></a></li>
                        <li><a href="https://www.realself.com/dr/robert-jones-oakville-on#photos-849" target="_blank" rel="noopener" className="mega-link"><div><div className="mega-link-text">Hair Transplant Cases</div><div className="mega-link-desc">120 photos on RealSelf</div></div><span className="mega-link-arrow">↗</span></a></li>
                        <li><a href="https://www.realself.com/dr/robert-jones-oakville-on#photos-1494008" target="_blank" rel="noopener" className="mega-link"><div><div className="mega-link-text">FUE-Specific Cases</div><div className="mega-link-desc">23 photos on RealSelf</div></div><span className="mega-link-arrow">↗</span></a></li>
                      </ul>
                    </div>
                    <div className="mega-col">
                      <div className="mega-col-header"><span className="num">02 /</span> Reviews &amp; Stories</div>
                      <ul className="mega-link-list">
                        <li><a href="https://www.realself.com/dr/robert-jones-oakville-on#reviews" target="_blank" rel="noopener" className="mega-link"><div><div className="mega-link-text">RealSelf Reviews</div><div className="mega-link-desc">4.8 / 5 · 100% five-star</div></div><span className="mega-link-arrow">↗</span></a></li>
                        <li><Link href="/results/reviews" className="mega-link"><div><div className="mega-link-text">All Reviews</div><div className="mega-link-desc">631+ across RateMDs, Google, RealSelf</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/results/stories" className="mega-link"><div><div className="mega-link-text">Patient Stories</div><div className="mega-link-desc">In their own words, with cited sources</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/why-toronto-hair/founding-story" className="mega-link"><div><div className="mega-link-text">The Founding Story</div><div className="mega-link-desc">Twenty-five years on record</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/why-toronto-hair/credentials" className="mega-link"><div><div className="mega-link-text">Published Research</div><div className="mega-link-desc">PubMed papers · ISHRS · ABHRS</div></div><span className="mega-link-arrow">→</span></Link></li>
                      </ul>
                    </div>
                    <div className="mega-col mega-feature">
                      <div className="mega-feature-photo" style={{ backgroundImage: "image-set(url('/mega/results.webp') type('image/webp'), url('/mega/results.jpg') type('image/jpeg'))", backgroundPosition: "center 25%" }} />
                      <div className="mega-feature-content">
                        <span className="mega-feature-tag">Verified Independently</span>
                        <h4 className="mega-feature-title">146 cases on RealSelf</h4>
                        <p className="mega-feature-desc">Dr. Jones&apos;s case work is publicly archived on RealSelf: third-party hosted, patient-uploaded, independently verified.</p>
                        <a href="https://www.realself.com/dr/robert-jones-oakville-on" target="_blank" rel="noopener" className="btn--link" style={{ color: "var(--th-gold-light)", borderColor: "var(--th-gold-light)" }}>Open RealSelf <span className="arrow">↗</span></a>
                      </div>
                    </div>
                    <div className="mega-col">
                      <div className="mega-col-header"><span className="num">03 /</span> By Topic</div>
                      <ul className="mega-link-list">
                        <li><Link href="/procedures/fue-hair-transplant" className="mega-link"><div><div className="mega-link-text">FUE Hair Transplant</div><div className="mega-link-desc">Scar-free, single-day</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/results/stories/long-term-10-year-followup" className="mega-link"><div><div className="mega-link-text">Long-Term Results</div><div className="mega-link-desc">10-year follow-up case</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/procedures/eyebrow-transplant" className="mega-link"><div><div className="mega-link-text">Specialty Work</div><div className="mega-link-desc">Eyebrow · burn-scar · repair</div></div><span className="mega-link-arrow">→</span></Link></li>
                      </ul>
                    </div>
                  </div>
                  <div className="mega-footer">
                    <span>Toronto.Hair&apos;s onsite gallery is being built case-by-case with patient consent. In the meantime, the verified body of work lives on RealSelf and other third-party review platforms.</span>
                    <a href="https://www.realself.com/dr/robert-jones-oakville-on" target="_blank" rel="noopener" className="mega-footer-cta">Browse RealSelf <span>↗</span></a>
                  </div>
                </div>
              </div>
            </div>

            {/* WHY MEGA */}
            <div
              className={navItemClass("why")}
              data-mega="why"
              onMouseEnter={() => handleMegaEnter("why")}
              onMouseLeave={handleMegaLeave}
            >
              <button className="nav-trigger" type="button" onClick={() => handleMegaClick("why")}>
                Why <ChevronIcon />
              </button>
              <div className="mega-menu">
                <div className="mega-inner">
                  <div className="mega-grid">
                    <div className="mega-col">
                      <div className="mega-col-header"><span className="num">01 /</span> The Brand</div>
                      <ul className="mega-link-list">
                        <li><Link href="/why-toronto-hair/founding-story" className="mega-link"><div><div className="mega-link-text">Founding Story</div><div className="mega-link-desc">How Toronto.Hair began</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/why-toronto-hair/the-jones-technique" className="mega-link"><div><div className="mega-link-text">The Jones Technique</div><div className="mega-link-desc">Our methodology</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/why-toronto-hair/credentials" className="mega-link"><div><div className="mega-link-text">Credentials</div><div className="mega-link-desc">Boards, fellowships, papers</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/why-toronto-hair/press" className="mega-link"><div><div className="mega-link-text">Press</div><div className="mega-link-desc">Media coverage &amp; features</div></div><span className="mega-link-arrow">→</span></Link></li>
                      </ul>
                    </div>
                    <div className="mega-col">
                      <div className="mega-col-header"><span className="num">02 /</span> The People</div>
                      <ul className="mega-link-list">
                        <li><Link href="/why-toronto-hair/medical-director" className="mega-link"><div><div className="mega-link-text">Dr. Robert Jones</div><div className="mega-link-desc">Founding Medical Director</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/why-toronto-hair/our-team" className="mega-link"><div><div className="mega-link-text">Our Team</div><div className="mega-link-desc">Surgeons &amp; technicians</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/why-toronto-hair/training" className="mega-link"><div><div className="mega-link-text">Surgeons We&apos;ve Trained</div><div className="mega-link-desc">100+ globally</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/why-toronto-hair/oakville-clinic" className="mega-link"><div><div className="mega-link-text">The Clinic</div><div className="mega-link-desc">Oakville flagship</div></div><span className="mega-link-arrow">→</span></Link></li>
                      </ul>
                    </div>
                    <div className="mega-col mega-feature">
                      <div className="mega-feature-photo" style={{ backgroundImage: "image-set(url('/team/dr-jones.webp') type('image/webp'), url('/team/dr-jones.png') type('image/png'))", backgroundPosition: "center top" }} />
                      <div className="mega-feature-content">
                        <span className="mega-feature-tag">Read</span>
                        <h4 className="mega-feature-title">&ldquo;I started doing this in 2002.&rdquo;</h4>
                        <p className="mega-feature-desc">The honest history of how Toronto.Hair came to be, including the parts most clinics wouldn&apos;t tell you.</p>
                        <Link href="/why-toronto-hair/founding-story" className="btn--link" style={{ color: "var(--th-gold-light)", borderColor: "var(--th-gold-light)" }}>The founding story <span className="arrow">→</span></Link>
                      </div>
                    </div>
                    <div className="mega-col">
                      <div className="mega-col-header"><span className="num">03 /</span> Standards</div>
                      <ul className="mega-link-list">
                        <li><Link href="/why-toronto-hair/surgeon-led" className="mega-link"><div><div className="mega-link-text">Surgeon-Supervised</div><div className="mega-link-desc">Direct oversight, every case</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/why-toronto-hair/canadian-standards" className="mega-link"><div><div className="mega-link-text">Canadian Standards</div><div className="mega-link-desc">CPSO + Health Canada</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/why-toronto-hair/built-to-last" className="mega-link"><div><div className="mega-link-text">Built to Last</div><div className="mega-link-desc">Brand beyond founder</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/why-toronto-hair/transparency" className="mega-link"><div><div className="mega-link-text">Transparency</div><div className="mega-link-desc">Pricing, outcomes, history</div></div><span className="mega-link-arrow">→</span></Link></li>
                      </ul>
                    </div>
                  </div>
                  <div className="mega-footer">
                    <span>25 years. 6,000+ procedures. One technique.</span>
                    <Link href="/why-toronto-hair" className="mega-footer-cta">Learn more <span>→</span></Link>
                  </div>
                </div>
              </div>
            </div>

            {/* PATIENTS MEGA */}
            <div
              className={navItemClass("patients")}
              data-mega="patients"
              onMouseEnter={() => handleMegaEnter("patients")}
              onMouseLeave={handleMegaLeave}
            >
              <button className="nav-trigger" type="button" onClick={() => handleMegaClick("patients")}>
                Patients <ChevronIcon />
              </button>
              <div className="mega-menu">
                <div className="mega-inner">
                  <div className="mega-grid">
                    <div className="mega-col">
                      <div className="mega-col-header"><span className="num">01 /</span> Your Journey</div>
                      <ul className="mega-link-list">
                        <li><Link href="/patients/your-journey/stage-1-understanding-hair-loss" className="mega-link"><div><div className="mega-link-text">01 / Understanding</div><div className="mega-link-desc">Learn what&apos;s happening</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/patients/your-journey/stage-2-finding-your-solution" className="mega-link"><div><div className="mega-link-text">02 / Solutions</div><div className="mega-link-desc">Surgical or otherwise</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/patients/your-journey/stage-3-choosing-a-doctor" className="mega-link"><div><div className="mega-link-text">03 / Choosing</div><div className="mega-link-desc">How to compare clinics</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/patients/your-journey/stage-4-the-consultation" className="mega-link"><div><div className="mega-link-text">04 / Consultation</div><div className="mega-link-desc">What we&apos;ll talk about</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/patients/your-journey/stage-5-the-procedure" className="mega-link"><div><div className="mega-link-text">05 / Procedure</div><div className="mega-link-desc">Your day at the clinic</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/patients/your-journey/stage-6-recovery-and-results" className="mega-link"><div><div className="mega-link-text">06 / Recovery</div><div className="mega-link-desc">12 months ahead</div></div><span className="mega-link-arrow">→</span></Link></li>
                      </ul>
                    </div>
                    <div className="mega-col">
                      <div className="mega-col-header"><span className="num">02 /</span> Logistics</div>
                      <ul className="mega-link-list">
                        <li><Link href="/patients/travel-to-toronto" className="mega-link"><div><div className="mega-link-text">Travel to Toronto</div><div className="mega-link-desc">Out-of-towner guide</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/patients/considering-turkey" className="mega-link"><div><div className="mega-link-text">Considering Turkey?</div><div className="mega-link-desc">The honest comparison</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/patients/insurance" className="mega-link"><div><div className="mega-link-text">Insurance</div><div className="mega-link-desc">When it applies</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/patients/later-in-life" className="mega-link"><div><div className="mega-link-text">Later in Life</div><div className="mega-link-desc">Discreet path after sixty</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/patients/faq" className="mega-link"><div><div className="mega-link-text">FAQ</div><div className="mega-link-desc">Common questions</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/patients/insurance" className="mega-link"><div><div className="mega-link-text">Insurance</div><div className="mega-link-desc">When it applies</div></div><span className="mega-link-arrow">→</span></Link></li>
                      </ul>
                    </div>
                    <div className="mega-col mega-feature">
                      <div className="mega-feature-photo" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517090504586-fde19ea6066f?w=800&q=80&auto=format&fit=crop')" }} />
                      <div className="mega-feature-content">
                        <span className="mega-feature-tag">For Travelers</span>
                        <h4 className="mega-feature-title">Coming from out of town?</h4>
                        <p className="mega-feature-desc">USD/CAD currency advantage. Direct flights from every major hub. We&apos;ve thought it through.</p>
                        <Link href="/patients/travel-to-toronto" className="btn--link" style={{ color: "var(--th-gold-light)", borderColor: "var(--th-gold-light)" }}>Read the guide <span className="arrow">→</span></Link>
                      </div>
                    </div>
                    <div className="mega-col">
                      <div className="mega-col-header"><span className="num">03 /</span> Care Standards</div>
                      <ul className="mega-link-list">
                        <li><Link href="/patients/pre-procedure" className="mega-link"><div><div className="mega-link-text">Pre-Procedure</div><div className="mega-link-desc">What to do, what to stop</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/patients/day-of-procedure" className="mega-link"><div><div className="mega-link-text">Day of Procedure</div><div className="mega-link-desc">From arrival to release</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/patients/post-procedure-care" className="mega-link"><div><div className="mega-link-text">Post-Procedure</div><div className="mega-link-desc">Recovery week one</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/patients/follow-up-schedule" className="mega-link"><div><div className="mega-link-text">Follow-Up</div><div className="mega-link-desc">Months 1, 3, 6, 12</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/patients/long-term-care" className="mega-link"><div><div className="mega-link-text">Long-Term Care</div><div className="mega-link-desc">Year two and beyond</div></div><span className="mega-link-arrow">→</span></Link></li>
                      </ul>
                    </div>
                  </div>
                  <div className="mega-footer">
                    <span>Free Zoom consultation. Worldwide.</span>
                    <Link href="/contact/book-consultation" className="mega-footer-cta">Book now <span>→</span></Link>
                  </div>
                </div>
              </div>
            </div>

            {/* RESOURCES MEGA */}
            <div
              className={navItemClass("resources")}
              data-mega="resources"
              onMouseEnter={() => handleMegaEnter("resources")}
              onMouseLeave={handleMegaLeave}
            >
              <button className="nav-trigger" type="button" onClick={() => handleMegaClick("resources")}>
                Resources <ChevronIcon />
              </button>
              <div className="mega-menu">
                <div className="mega-inner">
                  <div className="mega-grid">
                    <div className="mega-col">
                      <div className="mega-col-header"><span className="num">01 /</span> Tools</div>
                      <ul className="mega-link-list">
                        <li><Link href="/resources/norwood-tool" className="mega-link"><div><div className="mega-link-text">Norwood Tool</div><div className="mega-link-desc">Click your stage, get a plan</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/resources/graft-calculator" className="mega-link"><div><div className="mega-link-text">Graft Calculator</div><div className="mega-link-desc">How many do you need?</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/resources/candidacy-quiz" className="mega-link"><div><div className="mega-link-text">Candidacy Quiz</div><div className="mega-link-desc">8 honest questions</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/resources/glossary" className="mega-link"><div><div className="mega-link-text">Glossary</div><div className="mega-link-desc">Every term, defined</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/contact/photo-consultation" className="mega-link"><div><div className="mega-link-text">Photo Consultation</div><div className="mega-link-desc">Async submission</div></div><span className="mega-link-arrow">→</span></Link></li>
                      </ul>
                    </div>
                    <div className="mega-col">
                      <div className="mega-col-header"><span className="num">02 /</span> Library</div>
                      <ul className="mega-link-list">
                        <li><Link href="/resources/blog" className="mega-link"><div><div className="mega-link-text">Blog</div><div className="mega-link-desc">Plain-English articles</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/resources/glossary" className="mega-link"><div><div className="mega-link-text">Glossary</div><div className="mega-link-desc">Every term, defined</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/resources/celebrity-hair-transplants" className="mega-link"><div><div className="mega-link-text">Celebrity Analysis</div><div className="mega-link-desc">Expert commentary</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/resources/research-and-publications" className="mega-link"><div><div className="mega-link-text">Research &amp; Papers</div><div className="mega-link-desc">Dr. Jones&apos;s publications</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/resources/expert-references" className="mega-link"><div><div className="mega-link-text">Expert References</div><div className="mega-link-desc">55+ outbound authoritative sources</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/resources/downloadable-guides" className="mega-link"><div><div className="mega-link-text">Downloadable Guides</div><div className="mega-link-desc">PDFs for your records</div></div><span className="mega-link-arrow">→</span></Link></li>
                      </ul>
                    </div>
                    <div className="mega-col mega-feature">
                      <div className="mega-feature-photo" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1495592822108-9e6261896da8?w=800&q=80&auto=format&fit=crop')" }} />
                      <div className="mega-feature-content">
                        <span className="mega-feature-tag">Library</span>
                        <h4 className="mega-feature-title">The encyclopedia we wish existed</h4>
                        <p className="mega-feature-desc">Hundreds of articles on hair loss, treatment, and recovery. No advertorials.</p>
                        <Link href="/resources/blog" className="btn--link" style={{ color: "var(--th-gold-light)", borderColor: "var(--th-gold-light)" }}>Browse the library <span className="arrow">→</span></Link>
                      </div>
                    </div>
                    <div className="mega-col">
                      <div className="mega-col-header"><span className="num">03 /</span> Patient Education</div>
                      <ul className="mega-link-list">
                        <li><Link href="/resources/glossary" className="mega-link"><div><div className="mega-link-text">Glossary</div><div className="mega-link-desc">Hair-restoration terms, defined</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/resources/candidacy-quiz" className="mega-link"><div><div className="mega-link-text">Candidacy Quiz</div><div className="mega-link-desc">Three-minute self-assessment</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/resources/graft-calculator" className="mega-link"><div><div className="mega-link-text">Graft Calculator</div><div className="mega-link-desc">Estimate your session size</div></div><span className="mega-link-arrow">→</span></Link></li>
                        <li><Link href="/resources/norwood-tool" className="mega-link"><div><div className="mega-link-text">Norwood Scale Tool</div><div className="mega-link-desc">Where you sit on the scale</div></div><span className="mega-link-arrow">→</span></Link></li>
                      </ul>
                    </div>
                  </div>
                  <div className="mega-footer">
                    <span>200+ articles. Written by surgeons. Reviewed by Dr. Jones.</span>
                    <Link href="/resources/blog" className="mega-footer-cta">All articles <span>→</span></Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="nav-cta-wrap">
            <Link
              href="/contact/book-consultation"
              className="btn btn--primary"
              style={{ padding: "0.875rem 1.5rem", fontSize: "0.75rem" }}
            >
              Book Consultation <span className="arrow">→</span>
            </Link>
            <button
              className={`mobile-toggle${drawerOpen ? " open" : ""}`}
              id="mobileToggle"
              aria-label="Open menu"
              onClick={() => setDrawerOpen((o) => !o)}
              type="button"
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>

      {/* ============== MOBILE DRAWER ============== */}
      <div
        className={`mobile-drawer-overlay${drawerOpen ? " open" : ""}`}
        id="drawerOverlay"
        onClick={() => setDrawerOpen(false)}
      />
      <aside
        className={`mobile-drawer${drawerOpen ? " open" : ""}`}
        id="mobileDrawer"
        aria-label="Mobile navigation"
      >
        <div className="mobile-drawer-header">
          <Link href="/" className="logo" onClick={closeDrawerAndNav}>
            <div className="logo-mark">T</div>
            <div className="logo-wordmark">
              TORONTO<span className="dot">.</span>HAIR
            </div>
          </Link>
          <button
            className="mobile-drawer-close"
            id="drawerClose"
            aria-label="Close menu"
            onClick={() => setDrawerOpen(false)}
            type="button"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="mobile-drawer-util">
          <a href="tel:9052361048">
            <PhoneIcon />
            <span>(905) 236-1048</span>
          </a>
          <a href="https://maps.google.com" target="_blank" rel="noopener">
            <PinIcon />
            <span>1495 Cornwall Rd, Suite 31, Oakville</span>
          </a>
          <span>
            <ClockIcon />
            <span>Mon–Fri 9–5 EST</span>
          </span>
        </div>

        <nav className="mobile-drawer-body">
          <DrawerAccordion
            id="proc"
            num="01"
            label="Procedures"
            isOpen={openAccordion === "proc"}
            onToggle={() => toggleAccordion("proc")}
            onLinkClick={closeDrawerAndNav}
            links={[
              { href: "/procedures/fue-hair-transplant", text: "FUE", desc: "Follicular unit extraction" },
              { href: "/procedures/fut-hair-transplant", text: "FUT", desc: "Strip surgery, max density" },
              { href: "/procedures/fue-hair-transplant/no-shave-fue", text: "No-Shave FUE" },
              { href: "/procedures/fue-hair-transplant/large-session-fue", text: "Large-Session FUE" },
              { href: "/procedures/eyebrow-transplant", text: "Eyebrow" },
              { href: "/procedures/beard-transplant", text: "Beard" },
              { href: "/procedures/female-hair-transplant", text: "Female" },
              { href: "/procedures/repair-and-revision", text: "Repair & Revision" },
              { href: "/procedures/fue-vs-fut", text: "FUE vs FUT: Comparison" },
              { href: "/procedures/hairline-design", text: "Hairline Design" },
              { href: "/non-surgical/combined-regenerative-treatment", text: "Combined Regenerative (NEW)", desc: "PRP + Exosomes + Dutasteride + Minoxidil" },
              { href: "/non-surgical", text: "Non-Surgical Options" },
            ]}
          />
          <DrawerAccordion
            id="hl"
            num="02"
            label="Hair Loss"
            isOpen={openAccordion === "hl"}
            onToggle={() => toggleAccordion("hl")}
            onLinkClick={closeDrawerAndNav}
            links={[
              { href: "/hair-loss/male-pattern-baldness", text: "Male Pattern" },
              { href: "/hair-loss/male-pattern-baldness/norwood-scale-explained", text: "Norwood Scale" },
              { href: "/hair-loss/female-pattern-hair-loss", text: "Female Pattern" },
              { href: "/hair-loss/female-pattern-hair-loss/ludwig-scale-explained", text: "Ludwig Scale" },
              { href: "/hair-loss/dht-and-hair-loss", text: "DHT Explained" },
              { href: "/hair-loss/causes/androgenetic-alopecia", text: "Androgenetic Alopecia" },
              { href: "/hair-loss/causes/alopecia-areata", text: "Alopecia Areata" },
              { href: "/hair-loss/causes/postpartum-hair-loss", text: "Postpartum" },
              { href: "/hair-loss/causes/menopause-hair-loss", text: "Menopause" },
              { href: "/resources/norwood-tool", text: "Self-Assessment Tool" },
            ]}
          />
          <DrawerAccordion
            id="results"
            num="03"
            label="Results"
            isOpen={openAccordion === "results"}
            onToggle={() => toggleAccordion("results")}
            onLinkClick={closeDrawerAndNav}
            links={[
              { href: "https://www.realself.com/dr/robert-jones-oakville-on", text: "RealSelf Profile ↗", external: true },
              { href: "https://www.realself.com/dr/robert-jones-oakville-on#photos-849", text: "Hair Transplant Cases (RealSelf) ↗", external: true },
              { href: "https://www.realself.com/dr/robert-jones-oakville-on#photos-1494008", text: "FUE Cases (RealSelf) ↗", external: true },
              { href: "https://www.realself.com/dr/robert-jones-oakville-on#reviews", text: "RealSelf Reviews ↗", external: true },
              { href: "/results/reviews", text: "All Reviews (RateMDs · Google · RealSelf)" },
              { href: "/results/stories", text: "Patient Stories" },
              { href: "/why-toronto-hair/founding-story", text: "The Founding Story" },
              { href: "/why-toronto-hair/credentials", text: "Published Research" },
            ]}
          />
          <DrawerAccordion
            id="why"
            num="04"
            label="Why"
            isOpen={openAccordion === "why"}
            onToggle={() => toggleAccordion("why")}
            onLinkClick={closeDrawerAndNav}
            links={[
              { href: "/why-toronto-hair/founding-story", text: "Founding Story" },
              { href: "/why-toronto-hair/medical-director", text: "Dr. Robert Jones" },
              { href: "/why-toronto-hair/the-jones-technique", text: "The Jones Technique" },
              { href: "/why-toronto-hair/credentials", text: "Credentials" },
              { href: "/why-toronto-hair/our-team", text: "Our Team" },
              { href: "/why-toronto-hair/training", text: "Surgeons We've Trained" },
              { href: "/why-toronto-hair/press", text: "Press" },
            ]}
          />
          <DrawerAccordion
            id="patients"
            num="05"
            label="Patients"
            isOpen={openAccordion === "patients"}
            onToggle={() => toggleAccordion("patients")}
            onLinkClick={closeDrawerAndNav}
            links={[
              { href: "/patients/your-journey/stage-1-understanding-hair-loss", text: "01 / Understanding" },
              { href: "/patients/your-journey/stage-2-finding-your-solution", text: "02 / Solutions" },
              { href: "/patients/your-journey/stage-3-choosing-a-doctor", text: "03 / Choosing" },
              { href: "/patients/your-journey/stage-4-the-consultation", text: "04 / Consultation" },
              { href: "/patients/your-journey/stage-5-the-procedure", text: "05 / Procedure" },
              { href: "/patients/your-journey/stage-6-recovery-and-results", text: "06 / Recovery" },
              { href: "/patients/travel-to-toronto", text: "Travel to Toronto" },
              { href: "/patients/considering-turkey", text: "Considering Turkey?" },
              { href: "/patients/insurance", text: "Insurance" },
              { href: "/patients/later-in-life", text: "Later in Life" },
              { href: "/patients/faq", text: "FAQ" },
            ]}
          />
          <DrawerAccordion
            id="res"
            num="06"
            label="Resources"
            isOpen={openAccordion === "res"}
            onToggle={() => toggleAccordion("res")}
            onLinkClick={closeDrawerAndNav}
            links={[
              { href: "/resources/norwood-tool", text: "Norwood Tool" },
              { href: "/resources/graft-calculator", text: "Graft Calculator" },
              { href: "/resources/candidacy-quiz", text: "Candidacy Quiz" },
              { href: "/resources/glossary", text: "Glossary" },
              { href: "/resources/blog", text: "Blog" },
              { href: "/resources/celebrity-hair-transplants", text: "Celebrity Analysis" },
              { href: "/resources/research-and-publications", text: "Research & Papers" },
              { href: "/resources/expert-references", text: "Expert References" },
              { href: "/contact/photo-consultation", text: "Photo Consultation" },
            ]}
          />
        </nav>

        <div className="mobile-drawer-footer">
          <Link href="/contact/book-consultation" className="btn btn--primary" onClick={closeDrawerAndNav}>
            Book Free Consultation <span className="arrow">→</span>
          </Link>
          <div className="mobile-drawer-creds">
            <span>ISHRS</span>
            <span>·</span>
            <span>ABHRS</span>
            <span>·</span>
            <span>FISHRS</span>
          </div>
        </div>
      </aside>
    </>
  );
}

type DrawerLink = { href: string; text: string; desc?: string; external?: boolean };

function DrawerAccordion({
  num,
  label,
  isOpen,
  onToggle,
  onLinkClick,
  links,
}: {
  id: string;
  num: string;
  label: string;
  isOpen: boolean;
  onToggle: () => void;
  onLinkClick: () => void;
  links: DrawerLink[];
}) {
  return (
    <div className={`m-accordion${isOpen ? " open" : ""}`}>
      <button className="m-accordion-trigger" type="button" onClick={onToggle}>
        <span><span className="num">{num}</span>{label}</span>
        <svg className="chevron" viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M1 1.5L6 6.5L11 1.5" />
        </svg>
      </button>
      <div className="m-accordion-body">
        <ul className="m-accordion-list">
          {links.map((link) =>
            link.external ? (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener"
                  onClick={onLinkClick}
                >
                  {link.text}
                  {link.desc ? <span className="desc">{link.desc}</span> : null}
                </a>
              </li>
            ) : (
              <li key={link.href}>
                <Link href={link.href} onClick={onLinkClick}>
                  {link.text}
                  {link.desc ? <span className="desc">{link.desc}</span> : null}
                </Link>
              </li>
            ),
          )}
        </ul>
      </div>
    </div>
  );
}
