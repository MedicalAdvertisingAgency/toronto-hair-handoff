import type { ReactNode } from "react";
import Link from "next/link";

export type GeoHeroProps = {
  location: string;
  regionLabel?: string;
  eyebrow: string;
  headline: ReactNode;
  italicTail?: string;
  lead: ReactNode;
  driveTime?: string;
  highway?: string;
  transit?: string;
  /** Subpage mode: smaller headline, no ghost name, adds back-link breadcrumb */
  compact?: boolean;
  parentCity?: { name: string; href: string };
};

export function GeoHero({
  location,
  regionLabel = "Greater Toronto Area",
  eyebrow,
  headline,
  italicTail,
  lead,
  driveTime,
  highway,
  transit,
  compact = false,
  parentCity,
}: GeoHeroProps) {
  return (
    <section
      style={{
        background: "var(--th-ink-2)",
        paddingTop: "clamp(3.5rem, 7vw, 5.5rem)",
        paddingBottom: 0,
        borderBottom: "1px solid rgba(212, 176, 105, 0.12)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ghost city name — hub pages only */}
      {!compact && (
        <div aria-hidden="true" className="geo-hero-ghost">
          {location}
        </div>
      )}

      <div className="container" style={{ maxWidth: "1080px", position: "relative", zIndex: 1 }}>
        {/* Breadcrumb */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.875rem",
            fontFamily: "var(--font-mono)",
            fontSize: "0.6875rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "var(--th-text-on-dark-3)",
            marginBottom: "1.75rem",
          }}
        >
          <Link href="/locations" style={{ color: "inherit", transition: "color 200ms" }}>
            Locations
          </Link>
          <span style={{ color: "rgba(212, 176, 105, 0.35)" }}>·</span>
          {parentCity ? (
            <>
              <Link
                href={parentCity.href}
                style={{ color: "var(--th-gold)", transition: "color 200ms" }}
              >
                {parentCity.name}
              </Link>
              <span style={{ color: "rgba(212, 176, 105, 0.35)" }}>·</span>
              <span>{eyebrow}</span>
            </>
          ) : (
            <span>{regionLabel}</span>
          )}
        </div>

        {/* Rule */}
        <div style={{ borderTop: "1px solid rgba(212, 176, 105, 0.18)", marginBottom: "2.5rem" }} />

        {/* Typeplate + optional right meta */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: driveTime && !compact ? "1fr auto" : "1fr",
            gap: "3rem",
            alignItems: "start",
          }}
        >
          <div>
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.6875rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "var(--th-gold)",
                marginBottom: "1.25rem",
              }}
            >
              {eyebrow}
            </p>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: compact
                  ? "clamp(2.25rem, 4.5vw, 3.5rem)"
                  : "clamp(3rem, 7vw, 5.5rem)",
                fontWeight: 400,
                letterSpacing: compact ? "-0.01em" : "-0.015em",
                lineHeight: 0.98,
                color: "var(--th-text-on-dark)",
              }}
            >
              {headline}
              {italicTail && (
                <>
                  {" "}
                  <span className="italic-line">{italicTail}</span>
                </>
              )}
            </h1>
            <p
              style={{
                marginTop: "1.75rem",
                fontSize: "1.125rem",
                lineHeight: 1.65,
                color: "var(--th-text-on-dark-2)",
                maxWidth: "56ch",
              }}
            >
              {lead}
            </p>
          </div>

          {/* Drive time — hub only */}
          {driveTime && !compact && (
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.6875rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "var(--th-text-on-dark-3)",
                textAlign: "right",
                flexShrink: 0,
                paddingTop: "0.25rem",
              }}
            >
              <div style={{ color: "var(--th-gold)", marginBottom: "0.375rem" }}>Drive</div>
              <div
                style={{
                  color: "var(--th-text-on-dark)",
                  fontSize: "1rem",
                  fontWeight: 500,
                  letterSpacing: "0.04em",
                  marginBottom: "0.75rem",
                }}
              >
                {driveTime}
              </div>
              {highway && (
                <div style={{ fontSize: "0.625rem", color: "var(--th-text-on-dark-3)" }}>
                  {highway}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Bottom meta bar */}
        <div
          style={{
            marginTop: "3rem",
            paddingTop: "1.25rem",
            paddingBottom: "1.75rem",
            borderTop: "1px solid rgba(212, 176, 105, 0.1)",
            display: "flex",
            gap: "2.5rem",
            flexWrap: "wrap",
            alignItems: "center",
            fontFamily: "var(--font-mono)",
            fontSize: "0.625rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "var(--th-text-on-dark-3)",
          }}
        >
          <span>
            <span style={{ color: "var(--th-gold)", marginRight: "0.625rem" }}>Clinic</span>
            1495 Cornwall Rd, Suite 31, Oakville, ON
          </span>
          {driveTime && (
            <span>
              <span style={{ color: "var(--th-gold)", marginRight: "0.625rem" }}>
                From {location}
              </span>
              {driveTime}
            </span>
          )}
          {transit && !compact && (
            <span>
              <span style={{ color: "var(--th-gold)", marginRight: "0.625rem" }}>Transit</span>
              {transit}
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
