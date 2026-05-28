import Link from "next/link";

export type GeoSubNavCard = {
  type: string;
  title: string;
  italicTail?: string;
  description: string;
  href: string;
  cta?: string;
};

type GeoSubNavProps = {
  cards: GeoSubNavCard[];
  sectionLabel?: string;
  /** 2 = 2×2 grid (hub pages w/ 4 cards), 3 = 3-across (subpages w/ 3 cards) */
  columns?: 2 | 3;
};

export function GeoSubNav({ cards, sectionLabel = "Explore This Location", columns = 2 }: GeoSubNavProps) {
  return (
    <section
      style={{
        background: "var(--th-ink)",
        padding: "clamp(3rem, 7vw, 5rem) 0",
        borderBottom: "1px solid rgba(212, 176, 105, 0.1)",
      }}
    >
      <div className="container" style={{ maxWidth: "1080px" }}>
        {/* Label + extending rule */}
        <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "2rem" }}>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.625rem",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "var(--th-text-on-dark-3)",
              flexShrink: 0,
            }}
          >
            {sectionLabel}
          </span>
          <div style={{ flex: 1, height: "1px", background: "rgba(212, 176, 105, 0.15)" }} />
        </div>

        {/* Gap-as-border card grid */}
        <div
          className={`geo-subnav-grid geo-subnav-grid--${columns}col`}
        >
          {cards.map((card) => (
            <Link key={card.href} href={card.href} className="geo-subnav-card">
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.6rem",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: "var(--th-gold)",
                  marginBottom: "1rem",
                }}
              >
                {card.type}
              </div>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.375rem, 2.5vw, 1.875rem)",
                  fontWeight: 400,
                  lineHeight: 1.1,
                  color: "var(--th-text-on-dark)",
                }}
              >
                {card.title}
                {card.italicTail && (
                  <>
                    <br />
                    <span className="italic-line">{card.italicTail}</span>
                  </>
                )}
              </h3>
              <p
                style={{
                  marginTop: "0.875rem",
                  fontSize: "0.9375rem",
                  lineHeight: 1.6,
                  color: "var(--th-text-on-dark-2)",
                  marginBottom: "1.5rem",
                }}
              >
                {card.description}
              </p>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.6875rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "var(--th-gold)",
                  borderBottom: "1px solid rgba(148, 115, 58, 0.55)",
                  paddingBottom: "3px",
                }}
              >
                {card.cta ?? "Read more"} →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
