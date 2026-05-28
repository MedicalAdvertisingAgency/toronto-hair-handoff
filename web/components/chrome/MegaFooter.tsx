import Link from "next/link";
import { NewsletterForm } from "./NewsletterForm";
import { FooterContactForm } from "./FooterContactForm";

const procedureLinks = [
  { href: "/procedures/fue-hair-transplant", text: "FUE" },
  { href: "/procedures/fut-hair-transplant", text: "FUT" },
  { href: "/procedures/fue-hair-transplant/no-shave-fue", text: "No-Shave FUE" },
  { href: "/procedures/fue-hair-transplant/large-session-fue", text: "Large-Session FUE" },
  { href: "/procedures/fue-hair-transplant/body-hair-transplant", text: "Body Hair" },
  { href: "/procedures/eyebrow-transplant", text: "Eyebrow" },
  { href: "/procedures/beard-transplant", text: "Beard" },
  { href: "/procedures/female-hair-transplant", text: "Female" },
  { href: "/procedures/repair-and-revision", text: "Repair & Revision" },
  { href: "/procedures/hairline-design", text: "Hairline Design" },
  { href: "/procedures/fue-vs-fut", text: "FUE vs FUT: Comparison" },
];

const hairLossLinks = [
  { href: "/hair-loss/male-pattern-baldness", text: "Male Pattern" },
  { href: "/hair-loss/male-pattern-baldness/norwood-scale-explained", text: "Norwood Scale" },
  { href: "/hair-loss/female-pattern-hair-loss", text: "Female Pattern" },
  { href: "/hair-loss/female-pattern-hair-loss/ludwig-scale-explained", text: "Ludwig Scale" },
  { href: "/hair-loss/dht-and-hair-loss", text: "DHT Explained" },
  { href: "/hair-loss/causes/androgenetic-alopecia", text: "Androgenetic Alopecia" },
  { href: "/hair-loss/causes/alopecia-areata", text: "Alopecia Areata" },
  { href: "/hair-loss/causes/telogen-effluvium", text: "Telogen Effluvium" },
  { href: "/hair-loss/causes/postpartum-hair-loss", text: "Postpartum" },
  { href: "/hair-loss/causes/menopause-hair-loss", text: "Menopause" },
];

const nonSurgicalLinks = [
  { href: "/non-surgical/finasteride", text: "Finasteride" },
  { href: "/non-surgical/minoxidil", text: "Minoxidil" },
  { href: "/non-surgical/prp", text: "PRP" },
  { href: "/non-surgical/exosomes", text: "Exosomes" },
  { href: "/non-surgical/low-level-laser-therapy", text: "Laser Therapy" },
  { href: "/non-surgical/scalp-micropigmentation", text: "Scalp Micropigmentation" },
];

const toolsLinks = [
  { href: "/resources/norwood-tool", text: "Norwood Tool" },
  { href: "/resources/graft-calculator", text: "Graft Calculator" },
  { href: "/hair-loss/am-i-a-candidate", text: "Candidacy Quiz" },
  { href: "/resources/glossary", text: "Glossary" },
];

const resultsLinks = [
  { href: "https://www.realself.com/dr/robert-jones-oakville-on", text: "RealSelf Profile ↗", external: true },
  { href: "https://www.realself.com/dr/robert-jones-oakville-on#photos-849", text: "Hair Transplant Cases ↗", external: true },
  { href: "https://www.realself.com/dr/robert-jones-oakville-on#photos-1494008", text: "FUE Cases ↗", external: true },
  { href: "https://www.realself.com/dr/robert-jones-oakville-on#reviews", text: "RealSelf Reviews ↗", external: true },
  { href: "/results/reviews", text: "All Reviews (631+)" },
  { href: "/results/stories", text: "Patient Stories" },
  { href: "/why-toronto-hair/credentials", text: "Published Research" },
];

const aboutLinks = [
  { href: "/why-toronto-hair/founding-story", text: "Founding Story" },
  { href: "/why-toronto-hair/medical-director", text: "Dr. Robert Jones" },
  { href: "/why-toronto-hair/the-jones-technique", text: "The Jones Technique" },
  { href: "/why-toronto-hair/credentials", text: "Credentials" },
  { href: "/why-toronto-hair/our-team", text: "Our Team" },
  { href: "/why-toronto-hair/training", text: "Surgeons Trained" },
  { href: "/why-toronto-hair/press", text: "Press" },
];

const journeyLinks = [
  { href: "/patients/your-journey/stage-1-understanding-hair-loss", text: "03 / Understanding" },
  { href: "/patients/your-journey/stage-2-finding-your-solution", text: "04 / Solutions" },
  { href: "/patients/your-journey/stage-3-choosing-a-doctor", text: "05 / Choosing" },
  { href: "/patients/your-journey/stage-4-the-consultation", text: "06 / Consultation" },
  { href: "/patients/your-journey/stage-5-the-procedure", text: "07 / Procedure" },
  { href: "/patients/your-journey/stage-6-recovery-and-results", text: "08 / Recovery" },
];

const libraryLinks = [
  { href: "/resources/blog", text: "Blog" },
  { href: "/resources/glossary", text: "Glossary" },
  { href: "/resources/celebrity-hair-transplants", text: "Celebrity Analysis" },
  { href: "/resources/research-and-publications", text: "Research & Papers" },
  { href: "/resources/expert-references", text: "Expert References" },
  { href: "/resources/downloadable-guides", text: "Downloadable Guides" },
];

const logisticsLinks = [
  { href: "/patients/travel-to-toronto", text: "Travel to Toronto" },
  { href: "/patients/considering-turkey", text: "Considering Turkey?" },
  { href: "/patients/later-in-life", text: "Later in Life" },
  { href: "/patients/faq", text: "FAQ" },
  { href: "/contact/book-consultation", text: "Book Consultation" },
  { href: "/contact/photo-consultation", text: "Photo Consult" },
];

const locations = [
  { href: "/locations/oakville-flagship", text: "Oakville (HQ)" },
  { href: "/locations/toronto", text: "Toronto" },
  { href: "/locations/mississauga", text: "Mississauga" },
  { href: "/locations/hamilton", text: "Hamilton" },
  { href: "/locations/burlington", text: "Burlington" },
  { href: "/locations/brampton", text: "Brampton" },
  { href: "/locations/markham", text: "Markham" },
  { href: "/locations/vaughan", text: "Vaughan" },
  { href: "/locations/richmond-hill", text: "Richmond Hill" },
  { href: "/locations/ottawa", text: "Ottawa" },
  { href: "/locations/london-ontario", text: "London, ON" },
  { href: "/locations/kitchener-waterloo", text: "Kitchener-Waterloo" },
  { href: "/locations/niagara", text: "Niagara" },
  { href: "/locations/windsor", text: "Windsor" },
  { href: "/locations/barrie", text: "Barrie" },
];

type FooterLink = { href: string; text: string; external?: boolean };

const renderLink = (l: FooterLink) =>
  l.external ? (
    <a key={l.href} href={l.href} target="_blank" rel="noopener" className="footer-link">
      {l.text}
    </a>
  ) : (
    <Link key={l.href} href={l.href} className="footer-link">
      {l.text}
    </Link>
  );

export function MegaFooter() {
  return (
    <footer className="mega-footer-section">
      {/* Contact pod - top of footer, designed element matching site language */}
      <section className="footer-pod" aria-label="Contact form">
        <span className="footer-pod-corner footer-pod-corner-tl" aria-hidden="true" />
        <span className="footer-pod-corner footer-pod-corner-tr" aria-hidden="true" />
        <span className="footer-pod-corner footer-pod-corner-bl" aria-hidden="true" />
        <span className="footer-pod-corner footer-pod-corner-br" aria-hidden="true" />
        <div className="footer-pod-grid" aria-hidden="true" />

        <div className="footer-pod-inner">
          <div className="footer-pod-header">
            <div className="footer-pod-figmark">
              <span className="num">01 /</span>
              <span>Get in Touch</span>
              <span className="line" />
              <span>Begin Here</span>
            </div>
            <h2 className="footer-pod-title">
              Contact The Toronto.Hair{" "}
              <span className="italic-line">Team.</span>
            </h2>
            <p className="footer-pod-blurb">
              The fastest path to a real answer. Dr. Jones reviews personally. Written response
              within 48 hours, no obligation, no follow-up sequences.
            </p>
            <ul className="footer-pod-bullets">
              <li><span className="footer-pod-bullet-num">01a</span> Personally reviewed by Dr. Robert Jones</li>
              <li><span className="footer-pod-bullet-num">01b</span> Written response within 48 hours</li>
              <li><span className="footer-pod-bullet-num">01c</span> No automated triage, no sales sequences</li>
            </ul>
          </div>
          <div className="footer-pod-form-frame">
            <div className="footer-pod-form-tag">01 · Quick Contact Form</div>
            <FooterContactForm />
          </div>
        </div>
      </section>

      <div className="mega-footer-inner mega-footer-inner-after-pod">
        {/* Masthead - framed editorial pod, anchored into the grid system */}
        <div className="footer-masthead">
          <span className="footer-masthead-corner footer-masthead-corner-tl" aria-hidden="true" />
          <span className="footer-masthead-corner footer-masthead-corner-tr" aria-hidden="true" />
          <span className="footer-masthead-corner footer-masthead-corner-bl" aria-hidden="true" />
          <span className="footer-masthead-corner footer-masthead-corner-br" aria-hidden="true" />
          <div className="footer-masthead-grid" aria-hidden="true" />

          <div className="footer-masthead-figmark">
            <span className="num">02 /</span>
            <span>The Brand</span>
            <span className="line" />
            <span>Toronto.Hair</span>
          </div>

          <Link href="/" className="logo footer-masthead-logo">
            <div className="logo-mark">T</div>
            <div className="logo-wordmark">
              TORONTO<span className="dot">.</span>HAIR
            </div>
          </Link>

          <div className="footer-masthead-rule" aria-hidden="true">
            <span className="footer-masthead-rule-line" />
            <span className="footer-masthead-rule-text">
              Oakville · Established 2026 · Founded by Dr. Robert Jones
            </span>
            <span className="footer-masthead-rule-line" />
          </div>

          <h2 className="footer-tagline">
            The hair you
            <em>should have had.</em>
          </h2>

          <p className="footer-masthead-blurb">
            A Canadian hair-restoration practice. Founded by Dr. Robert Jones: twenty-five years of
            FUE, 6,000+ procedures, and over 100 physicians personally trained worldwide.
          </p>

          <div className="footer-masthead-stats" aria-label="Key credentials">
            <div className="footer-masthead-stat">
              <span className="footer-masthead-stat-num">25+</span>
              <span className="footer-masthead-stat-label">Years</span>
            </div>
            <span className="footer-masthead-stat-divider" aria-hidden="true" />
            <div className="footer-masthead-stat">
              <span className="footer-masthead-stat-num">6,000+</span>
              <span className="footer-masthead-stat-label">Procedures</span>
            </div>
            <span className="footer-masthead-stat-divider" aria-hidden="true" />
            <div className="footer-masthead-stat">
              <span className="footer-masthead-stat-num">100+</span>
              <span className="footer-masthead-stat-label">Physicians Trained</span>
            </div>
            <span className="footer-masthead-stat-divider" aria-hidden="true" />
            <div className="footer-masthead-stat">
              <span className="footer-masthead-stat-num">631+</span>
              <span className="footer-masthead-stat-label">Reviews</span>
            </div>
          </div>
        </div>


        {/* Sitemap - 6 columns */}
        <nav className="footer-sitemap" aria-label="Footer navigation">
          <div className="footer-col">
            <div className="footer-col-header"><span className="num">03 /</span> Procedures</div>
            <ul className="footer-link-list">
              {procedureLinks.map((l) => <li key={l.href}>{renderLink(l)}</li>)}
            </ul>
          </div>

          <div className="footer-col">
            <div className="footer-col-header"><span className="num">04 /</span> Hair Loss</div>
            <ul className="footer-link-list">
              {hairLossLinks.map((l) => <li key={l.href}>{renderLink(l)}</li>)}
            </ul>
          </div>

          <div className="footer-col">
            <div className="footer-col-header"><span className="num">05 /</span> Non-Surgical</div>
            <ul className="footer-link-list">
              {nonSurgicalLinks.map((l) => <li key={l.href}>{renderLink(l)}</li>)}
            </ul>
            <div className="footer-col-header" style={{ marginTop: "2rem" }}>
              <span className="num">05b /</span> Tools
            </div>
            <ul className="footer-link-list">
              {toolsLinks.map((l) => <li key={l.href}>{renderLink(l)}</li>)}
            </ul>
          </div>

          <div className="footer-col">
            <div className="footer-col-header"><span className="num">06 /</span> Results</div>
            <ul className="footer-link-list">
              {resultsLinks.map((l) => <li key={l.href}>{renderLink(l)}</li>)}
            </ul>
          </div>

          <div className="footer-col">
            <div className="footer-col-header"><span className="num">07 /</span> About</div>
            <ul className="footer-link-list">
              {aboutLinks.map((l) => <li key={l.href}>{renderLink(l)}</li>)}
            </ul>
            <div className="footer-col-header" style={{ marginTop: "2rem" }}>
              <span className="num">07b /</span> Journey
            </div>
            <ul className="footer-link-list">
              {journeyLinks.map((l) => <li key={l.href}>{renderLink(l)}</li>)}
            </ul>
          </div>

          <div className="footer-col">
            <div className="footer-col-header"><span className="num">08 /</span> Library</div>
            <ul className="footer-link-list">
              {libraryLinks.map((l) => <li key={l.href}>{renderLink(l)}</li>)}
            </ul>
            <div className="footer-col-header" style={{ marginTop: "2rem" }}>
              <span className="num">08b /</span> Logistics
            </div>
            <ul className="footer-link-list">
              {logisticsLinks.map((l) => <li key={l.href}>{renderLink(l)}</li>)}
            </ul>
          </div>
        </nav>

        {/* Locations - sits between sitemap (08) and CTA strip (10–12) */}
        <div className="footer-locations">
          <div className="footer-locations-header">
            <span className="num" style={{ color: "var(--th-text-on-dark-3)", fontFamily: "var(--font-mono)" }}>
              09 /
            </span>
            <span>Serving Patients Across Ontario</span>
          </div>
          <div className="footer-locations-grid">
            {locations.map((l) => (
              <Link key={l.href} href={l.href} className="footer-location-link">
                {l.text}
              </Link>
            ))}
            <Link
              href="/patients/travel-to-toronto"
              className="footer-location-link"
              style={{ color: "var(--th-gold)" }}
            >
              + International
            </Link>
          </div>
        </div>

        {/* CTA strip - three conversion paths, sits below locations */}
        <div className="footer-cta-strip">
          <div className="footer-cta-card">
            <div className="footer-cta-card-num">10 / Quickest Path</div>
            <h4>Book a Free Consultation</h4>
            <p>30 minutes on Zoom with Dr. Jones. Free, no pressure, written follow-up.</p>
            <Link href="/contact/book-consultation" className="btn btn--primary">
              Book Now <span className="arrow">→</span>
            </Link>
          </div>
          <div className="footer-cta-card">
            <div className="footer-cta-card-num">11 / Photo Consult</div>
            <h4>Photo Consultation</h4>
            <p>Submit photos, video, and your details. Personally reviewed by Dr. Jones.</p>
            <Link href="/contact/photo-consultation" className="btn btn--ghost">
              Submit Photos <span className="arrow">→</span>
            </Link>
          </div>
          <div className="footer-cta-card">
            <div className="footer-cta-card-num">12 / Self-Assess</div>
            <h4>Try the Tools</h4>
            <p>Norwood scale, graft calculator, candidacy quiz. Self-assess privately, no consult required.</p>
            <Link href="/resources/candidacy-quiz" className="btn btn--ghost">
              Open the Tools <span className="arrow">→</span>
            </Link>
          </div>
        </div>

        {/* Credentials & social */}
        <div className="footer-creds-strip">
          <div className="footer-creds-list">
            <span className="footer-cred-item">ISHRS Fellow</span>
            <span className="footer-cred-item">ABHRS Certified</span>
            <span className="footer-cred-item">CPSO Licensed</span>
            <span className="footer-cred-item">FISHRS</span>
          </div>
          <div className="footer-social">
            <a href="#" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="18" cy="6" r="1" fill="currentColor" />
              </svg>
            </a>
            <a href="#" aria-label="Facebook">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
              </svg>
            </a>
            <a href="#" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
        </div>

        {/* Address strip */}
        <div
          className="footer-creds-strip"
          style={{ borderTop: "1px solid rgba(212, 176, 105, 0.08)", marginTop: "1rem", paddingTop: "2rem" }}
        >
          <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap", alignItems: "center" }}>
            <a
              href="tel:9052361048"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                fontSize: "0.875rem",
                color: "var(--th-text-on-dark)",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--th-gold)" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
              </svg>
              (905) 236-1048
            </a>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                fontSize: "0.875rem",
                color: "var(--th-text-on-dark-2)",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--th-gold)" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              1495 Cornwall Rd, Suite 31, Oakville, ON
            </span>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                fontSize: "0.875rem",
                color: "var(--th-text-on-dark-2)",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--th-gold)" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
              Mon–Fri 9–5 EST
            </span>
          </div>
          <Link href="/contact/oakville-clinic" className="btn--link">
            Visit the Clinic <span className="arrow">→</span>
          </Link>
        </div>
      </div>

      {/* Newsletter anchor pod - final finishing element of the page */}
      <section className="footer-newsletter-pod" aria-label="Newsletter">
        <span className="footer-newsletter-pod-corner footer-newsletter-pod-corner-tl" aria-hidden="true" />
        <span className="footer-newsletter-pod-corner footer-newsletter-pod-corner-tr" aria-hidden="true" />

        <div className="footer-newsletter-pod-inner">
          <div className="footer-newsletter-pod-header">
            <div className="footer-newsletter-pod-figmark">
              <span className="num">13 /</span>
              <span>Stay Informed</span>
              <span className="line" />
              <span>Final Note</span>
            </div>
            <h2 className="footer-newsletter-pod-title">
              Join the Toronto.Hair <span className="italic-line">VIP List.</span>
            </h2>
            <p className="footer-newsletter-pod-blurb">
              One email a month. New articles, new results, what we&rsquo;re learning in the field.
              No spam, no sales sequences, no follow-up loops. Read it or unsubscribe in one click.
            </p>
          </div>
          <div className="footer-newsletter-pod-form">
            <NewsletterForm />
            <p className="footer-newsletter-pod-meta">
              We respect your inbox. <strong>Average 1 email/month.</strong> Unsubscribe anytime.
            </p>
          </div>
        </div>
      </section>

      {/* Final legal bar */}
      <div className="footer-legal">
        <div className="footer-legal-inner">
          <span className="footer-legal-text">
            © 2026 TORONTO.HAIR · All rights reserved · Founded by Dr. Robert Jones
          </span>
          <div className="footer-legal-links">
            <Link href="/legal/privacy">Privacy</Link>
            <Link href="/legal/terms">Terms</Link>
            <Link href="/legal/accessibility">Accessibility</Link>
            <Link href="/sitemap.xml">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
