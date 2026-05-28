import type { ReactNode } from "react";

/** For local images, prefer WebP with the original format as fallback. */
function bgImageSet(src: string): string {
  if (src.startsWith("/") && /\.(jpe?g|png)$/i.test(src)) {
    const webp = src.replace(/\.(jpe?g|png)$/i, ".webp");
    const mime = /\.png$/i.test(src) ? "image/png" : "image/jpeg";
    return `image-set(url('${webp}') type("image/webp"), url('${src}') type("${mime}"))`;
  }
  return `url('${src}')`;
}

type PageHeroProps = {
  backgroundImage: string;
  backgroundPosition?: string;
  figureNum: string;
  figureLabel: string;
  eyebrow: string;
  headline: ReactNode;
  italicTail?: ReactNode;
  lead: ReactNode;
  metaLeft?: ReactNode;
  metaRight?: ReactNode;
};

export function PageHero({
  backgroundImage,
  backgroundPosition = "center",
  figureNum,
  figureLabel,
  eyebrow,
  headline,
  italicTail,
  lead,
  metaRight,
}: PageHeroProps) {
  return (
    <section className="page-hero">
      <div
        className="page-hero-bg"
        style={{ backgroundImage: bgImageSet(backgroundImage), backgroundPosition }}
      />
      <div className="page-hero-grid" />
      <span className="page-hero-corner page-hero-corner-tl" />
      <span className="page-hero-corner page-hero-corner-tr" />
      <span className="page-hero-corner page-hero-corner-bl" />
      <span className="page-hero-corner page-hero-corner-br" />

      <div className="page-hero-content">
        <div className="page-hero-typeplate">
          <div className="page-hero-eyebrow">
            <span className="num">{figureNum}</span>
            <span>{figureLabel}</span>
            <span className="line" />
            <span>{eyebrow}</span>
          </div>
          <h1 className="page-hero-headline">
            {headline}
            {italicTail ? (
              <>
                {" "}
                <span className="italic-line">{italicTail}</span>
              </>
            ) : null}
          </h1>
          <p className="page-hero-lead">{lead}</p>
        </div>
      </div>

      {metaRight ? <div className="page-hero-meta">{metaRight}</div> : null}
    </section>
  );
}
