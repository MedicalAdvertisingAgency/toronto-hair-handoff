const CLINIC_QUERY = "1495+Cornwall+Rd+Suite+31+Oakville+ON+L6J+0B2";
const CLINIC_LABEL = "1495 Cornwall Rd, Suite 31, Oakville, ON L6J 0B2";

const buildOriginQuery = (origin: string, province?: string): string => {
  const trimmed = origin.trim();
  const stem = province && !/, /.test(trimmed) ? `${trimmed}, ${province}` : trimmed;
  return encodeURIComponent(stem);
};

const directionsUrl = (originQuery: string, mode: "driving" | "transit") =>
  `https://www.google.com/maps/dir/?api=1&origin=${originQuery}&destination=${CLINIC_QUERY}&travelmode=${mode}`;

const embedUrl = (originQuery: string) =>
  `https://maps.google.com/maps?saddr=${originQuery}&daddr=${CLINIC_QUERY}&output=embed`;

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M7 17L17 7M17 7H8M17 7V16" />
  </svg>
);

export type DirectionsToClinicProps = {
  /** The city or origin address (e.g. "Hamilton", "Mississauga", "Toronto") */
  origin: string;
  /** Province defaults to Ontario; pass override if needed (e.g. "Quebec") */
  originProvince?: string;
  /** Optional headline override */
  title?: string;
  /** Optional caption override */
  caption?: string;
};

export function DirectionsToClinic({
  origin,
  originProvince = "Ontario",
  title,
  caption,
}: DirectionsToClinicProps) {
  const originQuery = buildOriginQuery(origin, originProvince);
  const driveUrl = directionsUrl(originQuery, "driving");
  const transitUrl = directionsUrl(originQuery, "transit");
  const embed = embedUrl(originQuery);
  const headline = title || `Directions from ${origin} to the clinic`;
  const note =
    caption ||
    `Live route from ${origin} to ${CLINIC_LABEL}. Tap a button below to open turn-by-turn directions in Google Maps, by car or by transit.`;

  return (
    <div
      style={{
        background: "var(--th-paper)",
        border: "1px solid rgba(148, 115, 58, 0.22)",
        borderLeft: "3px solid var(--th-gold-3)",
        borderRadius: "2px",
        overflow: "hidden",
      }}
    >
      <div style={{ padding: "1.5rem 1.75rem 1.25rem" }}>
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.6875rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "var(--th-gold-3)",
            marginBottom: "0.5rem",
          }}
        >
          Live Map · Google
        </div>
        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "1.25rem",
            fontWeight: 500,
            color: "var(--th-text-on-light)",
            margin: "0 0 0.5rem",
          }}
        >
          {headline}
        </h3>
        <p style={{ fontSize: "0.9375rem", lineHeight: 1.55, color: "var(--th-text-on-light-2)", margin: 0 }}>
          {note}
        </p>
      </div>
      <div
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "16 / 9",
          background: "rgba(0,0,0,0.06)",
          borderTop: "1px solid rgba(148, 115, 58, 0.18)",
          borderBottom: "1px solid rgba(148, 115, 58, 0.18)",
        }}
      >
        <iframe
          src={embed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title={`Map: route from ${origin} to ${CLINIC_LABEL}`}
          width="100%"
          height="100%"
          style={{ border: 0, position: "absolute", inset: 0 }}
        />
      </div>
      <div
        style={{
          padding: "1.25rem 1.75rem",
          display: "flex",
          gap: "0.75rem",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          background: "rgba(247, 243, 234, 0.6)",
        }}
      >
        <div style={{ fontSize: "0.8125rem", color: "var(--th-text-on-light-2)", fontFamily: "var(--font-mono)", letterSpacing: "0.08em" }}>
          {CLINIC_LABEL}
        </div>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          <a
            href={driveUrl}
            target="_blank"
            rel="noopener"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              padding: "0.6rem 1rem",
              fontFamily: "var(--font-mono)",
              fontSize: "0.75rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--th-gold-3)",
              border: "1px solid rgba(148, 115, 58, 0.5)",
              borderRadius: "2px",
              textDecoration: "none",
              background: "rgba(255,255,255,0.6)",
            }}
          >
            By car <ArrowIcon />
          </a>
          <a
            href={transitUrl}
            target="_blank"
            rel="noopener"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              padding: "0.6rem 1rem",
              fontFamily: "var(--font-mono)",
              fontSize: "0.75rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--th-gold-3)",
              border: "1px solid rgba(148, 115, 58, 0.5)",
              borderRadius: "2px",
              textDecoration: "none",
              background: "rgba(255,255,255,0.6)",
            }}
          >
            By transit <ArrowIcon />
          </a>
        </div>
      </div>
    </div>
  );
}
