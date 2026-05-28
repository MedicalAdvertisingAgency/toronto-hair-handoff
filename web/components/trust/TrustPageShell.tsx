import type { ReactNode } from "react";
import Link from "next/link";

type TrustPageShellProps = {
  figureNum: string;
  figureLabel: string;
  eyebrow: string;
  headline: string;
  italicTail?: string;
  lead: string;
  children: ReactNode;
};

export function TrustPageShell({
  figureNum,
  figureLabel,
  eyebrow,
  headline,
  italicTail,
  lead,
  children,
}: TrustPageShellProps) {
  return (
    <>
      <section className="section section--ink-deep" style={{ paddingTop: "clamp(5rem, 9vw, 7rem)" }}>
        <div className="container">
          <div className="fig-mark">
            <span className="num">{figureNum}</span>
            <span>{figureLabel}</span>
            <span className="line" />
            <span>{eyebrow}</span>
          </div>
          <h1
            className="display-l h-caps reveal"
            style={{ maxWidth: "22ch", marginTop: "1.5rem" }}
          >
            {headline}
            {italicTail ? (
              <>
                {" "}
                <span className="italic-line">{italicTail}</span>
              </>
            ) : null}
          </h1>
          <p
            className="lead reveal"
            style={{ marginTop: "2rem", maxWidth: "60ch" }}
          >
            {lead}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">{children}</div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div
            style={{
              display: "grid",
              gap: "2rem",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              alignItems: "stretch",
            }}
          >
            <div className="footer-cta-card">
              <div className="footer-cta-card-num">01 / Free Zoom</div>
              <h4>Book a Consultation</h4>
              <p>
                Thirty minutes with Dr. Jones. Free, written follow-up, no pressure.
              </p>
              <Link href="/contact/book-consultation" className="btn btn--primary">
                Book Now <span className="arrow">→</span>
              </Link>
            </div>
            <div className="footer-cta-card">
              <div className="footer-cta-card-num">02 / Async</div>
              <h4>Photo Consultation</h4>
              <p>Submit photos and details. Personally reviewed by Dr. Jones.</p>
              <Link href="/contact/photo-consultation" className="btn btn--ghost">
                Submit Photos <span className="arrow">→</span>
              </Link>
            </div>
            <div className="footer-cta-card">
              <div className="footer-cta-card-num">03 / Browse</div>
              <h4>Verified Cases on RealSelf</h4>
              <p>146 photos · 36 reviews · third-party hosted, patient-uploaded.</p>
              <a
                href="https://www.realself.com/dr/robert-jones-oakville-on"
                target="_blank"
                rel="noopener"
                className="btn btn--ghost"
              >
                Open RealSelf <span className="arrow">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
