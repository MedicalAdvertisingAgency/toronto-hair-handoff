import type { ReactNode } from "react";
import Link from "next/link";
import { PageHero } from "./PageHero";

type HubLink = {
  href: string;
  title: string;
  desc: string;
  badge?: string;
  external?: boolean;
};

type HubGroup = {
  label: string;
  intro?: ReactNode;
  links: HubLink[];
};

export type HubPageProps = {
  figureNum: string;
  figureLabel?: string;
  eyebrow: string;
  headline: ReactNode;
  italicTail?: ReactNode;
  lead: ReactNode;
  heroImg: string;
  heroPos?: string;
  intro?: ReactNode;
  groups: HubGroup[];
};

export function HubPage({
  figureNum,
  figureLabel = "✦",
  eyebrow,
  headline,
  italicTail,
  lead,
  heroImg,
  heroPos = "center 30%",
  intro,
  groups,
}: HubPageProps) {
  return (
    <>
      <PageHero
        backgroundImage={heroImg}
        backgroundPosition={heroPos}
        figureNum={figureNum}
        figureLabel={figureLabel}
        eyebrow={eyebrow}
        headline={headline}
        italicTail={italicTail}
        lead={lead}
      />

      {intro ? (
        <section className="section section--paper">
          <div className="container" style={{ maxWidth: "720px" }}>
            <div className="fs-editorial">{intro}</div>
          </div>
        </section>
      ) : null}

      {groups.map((group, gi) => {
        const cls = gi % 2 === 0 ? "section" : "section section--paper";
        const onLight = gi % 2 !== 0;
        return (
          <section key={group.label} className={cls}>
            <div className="container" style={{ maxWidth: "1080px" }}>
              <div className="fs-chapter-mark">
                <span className="num">{["I", "II", "III", "IV", "V"][gi]}</span>
                <span>{group.label}</span>
                <span className="line" />
              </div>
              {group.intro ? (
                <div className="fs-editorial" style={{ maxWidth: "62ch", marginBottom: "2rem" }}>
                  {group.intro}
                </div>
              ) : null}

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                  gap: "1.25rem",
                }}
              >
                {group.links.map((link) => {
                  const cardStyle: React.CSSProperties = onLight
                    ? {
                        display: "block",
                        padding: "1.75rem",
                        background: "var(--th-paper)",
                        border: "1px solid rgba(148, 115, 58, 0.22)",
                        borderRadius: "2px",
                      }
                    : {
                        display: "block",
                        padding: "1.75rem",
                        background: "linear-gradient(180deg, rgba(28, 25, 22, 0.6) 0%, rgba(19, 17, 16, 0.6) 100%)",
                        border: "1px solid rgba(212, 176, 105, 0.2)",
                        borderRadius: "2px",
                      };
                  const titleColor = onLight ? "var(--th-text-on-light)" : "var(--th-text-on-dark)";
                  const descColor = onLight ? "var(--th-text-on-light)" : "var(--th-text-on-dark)";
                  const goldColor = onLight ? "var(--th-gold-3)" : "var(--th-gold)";

                  const inner = (
                    <>
                      {link.badge ? (
                        <div className="overline" style={{ marginBottom: "0.625rem", color: goldColor }}>
                          {link.badge}
                        </div>
                      ) : null}
                      <h3
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "1.375rem",
                          fontWeight: 500,
                          lineHeight: 1.2,
                          marginBottom: "0.625rem",
                          color: titleColor,
                        }}
                      >
                        {link.title}
                      </h3>
                      <p style={{ fontSize: "0.9375rem", lineHeight: 1.55, color: descColor, marginBottom: "1rem" }}>
                        {link.desc}
                      </p>
                      <span className="btn--link" style={{ color: goldColor, borderColor: goldColor }}>
                        {link.external ? <>Open <span className="arrow">↗</span></> : <>Learn more <span className="arrow">→</span></>}
                      </span>
                    </>
                  );

                  return link.external ? (
                    <a key={link.href} href={link.href} target="_blank" rel="noopener" style={cardStyle}>
                      {inner}
                    </a>
                  ) : (
                    <Link key={link.href} href={link.href} style={cardStyle}>
                      {inner}
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>The fastest path</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>
            Reading the encyclopedia is one path. Sending photos is faster. Dr. Jones reviews each submission personally
            and sends back a written assessment within 48 hours.
          </p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/contact/book-consultation" className="btn btn--ghost">Book a Free Zoom <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
