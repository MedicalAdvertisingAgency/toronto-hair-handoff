import Link from "next/link";
import { GeoHero } from "@/components/page/GeoHero";
import { GeoSubNav } from "@/components/page/GeoSubNav";
import { siblingSubCards, type CityData } from "@/lib/cityData";

export function CityTreatmentPage({ city }: { city: CityData }) {
  const oakvilleLine = city.isFar
    ? `For ${city.name} patients, the surgical clinic is in Oakville. The procedure runs as a single day, and most out-of-town patients schedule a one- or two-night stay nearby.`
    : `For ${city.name} patients, the surgical clinic is in Oakville, ${city.driveTimeWords} away on ${city.highway}. The procedure is a single day. Most patients are home by evening.`;

  return (
    <>
      <GeoHero
        location={city.name}
        compact
        parentCity={{ name: city.name, href: `/locations/${city.slug}` }}
        eyebrow="Hair Loss Treatment"
        headline="Two Paths."
        italicTail="One Decision."
        lead="For most patients, hair loss treatment splits into two broad categories. Non-surgical (medications, PRP, laser) and surgical (hair transplant). Which path makes sense for you depends on the nature of your loss, how far it has progressed, and what you are actually trying to achieve."
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER I</span>
            <span>Non-Surgical Treatment</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">
            Slows loss. <em>Rarely reverses it.</em>
          </h2>
          <div className="fs-editorial">
            <p>
              Non-surgical treatment fits patients in early-stage loss, patients who are not yet
              surgical candidates, and as ongoing maintenance for patients who have had surgery.
              The honest version: these treatments slow progression and, in some cases, partially
              maintain or improve density. They do not regrow significant hair in areas where the
              follicles have already miniaturised past the point of meaningful function.
            </p>
            <p>
              <strong>Finasteride (oral).</strong> The most studied and effective medication for
              pattern hair loss. It blocks DHT at the follicle level, slowing or halting
              miniaturisation. Six to twelve months to show measurable effect. The side effect
              profile is real but statistically small. The literature is available and worth
              reading before you decide. Detailed walkthrough on{" "}
              <Link
                href="/non-surgical/finasteride"
                style={{
                  color: "var(--th-gold-3)",
                  borderBottom: "1px solid rgba(148,115,58,0.4)",
                  paddingBottom: "1px",
                }}
              >
                the finasteride page
              </Link>
              .
            </p>
            <p>
              <strong>Minoxidil (topical or oral).</strong> Over-the-counter, widely used. It
              mainly maintains existing hair and supports follicle health. Works best paired with
              finasteride. Requires ongoing use. Stop, and any benefit reverses within months.
            </p>
            <p>
              <strong>PRP (platelet-rich plasma).</strong> Modest evidence in the right candidate.
              Not a standalone solution. Reasonable as an add-on for some patients, not as a
              primary treatment. Evidence review on{" "}
              <Link
                href="/non-surgical/prp"
                style={{
                  color: "var(--th-gold-3)",
                  borderBottom: "1px solid rgba(148,115,58,0.4)",
                  paddingBottom: "1px",
                }}
              >
                the PRP page
              </Link>
              .
            </p>
            <p>
              <strong>Low-level laser therapy (LLLT).</strong> Some evidence for maintenance,
              weak evidence for regrowth. Reasonable as an adjunct with low downside risk.
            </p>
            <p>
              <strong>What does not work.</strong> Scalp serums marketed as DHT blockers.
              DHT-blocking shampoos. Biotin supplements (unless you are actually deficient). Most
              topical products that claim to restore hair. The evidence simply is not there,
              regardless of marketing budget.
            </p>
          </div>
          <div style={{ marginTop: "2rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link href="/non-surgical" className="btn btn--ghost">
              Non-surgical overview <span className="arrow">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER II</span>
            <span>Surgical Treatment</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">
            Restores what is gone. <em>Does not stop what is coming.</em>
          </h2>
          <div className="fs-editorial">
            <p>
              Surgery fits patients with established, stable loss and adequate donor supply. It is
              a permanent solution for the area treated. Donor hair from the back and sides of
              the scalp keeps its DHT-resistance after transplantation, and those hairs grow for
              life in their new location.
            </p>
            <p>
              What surgery does not do: stop ongoing loss in the native hair around the
              transplanted area. A patient who has surgery at thirty and continues to lose native
              hair through their thirties ends up with an island of transplanted hair in a sea of
              continued loss, unless that ongoing loss is being actively managed with medication.
              Planning a surgical case without a plan for ongoing loss is a common and avoidable
              mistake.
            </p>
            <p>
              The combination approach (surgery for what has already gone, medication to protect
              what remains) is how most patients with progressive pattern loss should be thinking
              about long-term hair management.
            </p>
            <p>{oakvilleLine}</p>
          </div>
          <div style={{ marginTop: "2rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link href="/procedures" className="btn btn--ghost">
              All procedures <span className="arrow">→</span>
            </Link>
            <Link
              href={`/locations/${city.slug}/fue-hair-transplant`}
              className="btn btn--ghost"
            >
              FUE for {city.name} patients <span className="arrow">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER III</span>
            <span>Finding Your Path</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">
            Neither path <em>fits everyone.</em>
          </h2>
          <div className="fs-editorial">
            <p>
              Some patients are clear surgical candidates. Stable loss, adequate donor, realistic
              expectations. Others belong firmly in the non-surgical lane. Early stage, still
              responding to medication, or not yet candidates for surgery for other reasons. Most
              patients sit somewhere in the middle, and the right starting point comes from an
              honest look at their specific situation.
            </p>
            <p>
              The assessment process here does not push toward surgery. If non-surgical management
              is the right starting point for your case, that is the recommendation you will
              receive. The goal is a plan that fits your case, not a plan that generates a
              procedure for the clinic.
            </p>
            <p>
              For {city.name} patients, the first step is photos.{" "}
              {city.isFar
                ? `No travel at this stage.`
                : `No drive to Oakville at this stage.`}{" "}
              Dr. Jones reviews personally and replies in writing within forty-eight hours with a
              frank assessment of where you stand and what the path forward looks like for your
              situation specifically.
            </p>
          </div>
          <div style={{ marginTop: "2rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link href="/resources/candidacy-quiz" className="btn btn--ghost">
              Candidacy quiz <span className="arrow">→</span>
            </Link>
            <Link
              href={`/locations/${city.slug}/understanding-your-case`}
              className="btn btn--ghost"
            >
              Understanding your case <span className="arrow">→</span>
            </Link>
          </div>
        </div>
      </section>

      <GeoSubNav
        cards={siblingSubCards(city, "treatment")}
        columns={3}
        sectionLabel={`More for ${city.name} Patients`}
      />

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>
            Find out which path actually fits you
          </div>
          <p
            style={{
              maxWidth: "50ch",
              margin: "0 auto 2rem",
              color: "var(--th-text-on-dark)",
              fontSize: "1.125rem",
              lineHeight: 1.7,
            }}
          >
            Photos tell most of the story. Send yours and Dr. Jones replies in writing within
            forty-eight hours with the path that fits your case.
          </p>
          <div
            style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center" }}
          >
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
