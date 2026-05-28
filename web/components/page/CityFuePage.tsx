import Link from "next/link";
import { GeoHero } from "@/components/page/GeoHero";
import { GeoSubNav } from "@/components/page/GeoSubNav";
import { siblingSubCards, type CityData } from "@/lib/cityData";

export function CityFuePage({ city }: { city: CityData }) {
  return (
    <>
      <GeoHero
        location={city.name}
        compact
        parentCity={{ name: city.name, href: `/locations/${city.slug}` }}
        eyebrow="FUE Hair Transplant"
        headline={`FUE for ${city.name}`}
        italicTail="Patients."
        lead={
          city.isFar
            ? `Follicular unit extraction is the standard surgical approach at Toronto.Hair. Individual follicles, harvested and placed by hand. No linear scar. For ${city.name} patients, the procedure is typically scheduled as part of a short trip, with assessment by photo and Zoom before any travel.`
            : `Follicular unit extraction is the standard surgical approach at Toronto.Hair. Individual follicles, harvested and placed by hand. No linear scar. For most ${city.name} patients, the entire procedure is a single trip to Oakville and home the same evening.`
        }
        driveTime={city.driveTime !== "in town" ? city.driveTime : undefined}
        highway={city.driveTime !== "in town" ? city.highway : undefined}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER I</span>
            <span>What FUE Actually Is</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">
            Individual follicles. <em>No linear scar.</em>
          </h2>
          <div className="fs-editorial">
            <p>
              In FUE, follicular units (the small natural groupings of 1 to 4 hairs as they exist
              on the scalp) are removed one at a time from the donor area using a small punch
              instrument. Each one is then placed by hand into the recipient area. The donor zone
              is typically the back and sides of the scalp, where the hairs are genetically
              programmed to resist DHT and continue growing for life.
            </p>
            <p>
              Because the extractions are individual rather than from a strip of tissue, the
              healing pattern is a distributed set of tiny round marks rather than one continuous
              line. For {city.name} patients who keep their hair short, or who might in the future,
              this matters. With FUT (the strip method), the linear scar is permanent and visible
              at short lengths. With FUE, the donor area looks like donor area, just slightly less
              dense.
            </p>
            <p>
              Recovery is faster than FUT. Most patients are back at a desk within a few days. The
              grafts settle in the first ten days. The transplanted hairs shed during weeks three
              to six (this is expected, not a failure mode). New growth becomes visible at month
              four to six. The final result is typically clear at twelve to eighteen months.
            </p>
            <p>
              For a deeper technical walkthrough on candidacy, session planning, and how decisions
              get made about graft count and area, the{" "}
              <Link
                href="/procedures/fue-hair-transplant"
                style={{
                  color: "var(--th-gold-3)",
                  borderBottom: "1px solid rgba(148,115,58,0.4)",
                  paddingBottom: "1px",
                }}
              >
                main FUE page
              </Link>{" "}
              covers it in detail.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER II</span>
            <span>Who Holds the Instrument</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">
            Surgeon-led. <em>Surgeon-supervised.</em>
          </h2>
          <div className="fs-editorial">
            <p>
              Hair restoration is a team procedure at every legitimate clinic in the world. A
              single surgeon cannot personally extract and place two or three thousand grafts in
              a day. The honest question is not whether a clinic uses a team. It is how involved
              the named surgeon actually is in your case.
            </p>
            <p>
              At Toronto.Hair, Dr. Jones designs every hairline personally, performs the critical
              placement work in the hairline zone himself, and stays in the room supervising the
              trained team throughout the entire procedure. The team handles extraction work and
              the bulk of the placement under his direct, continuous oversight. Nothing happens
              without him present.
            </p>
            <p>
              The contrast is with clinics, including some well-marketed ones, where the named
              surgeon shows up for the hairline design at the start of the day, then leaves the
              technicians to finish the procedure unsupervised. That structural difference is the
              single biggest variable in your long-term result.
            </p>
            <p>
              When you talk to any clinic, ask the question directly. Is the surgeon in the room
              for the whole procedure? Does the surgeon personally place the hairline? The answer
              tells you what you are actually paying for.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER III</span>
            <span>Procedure Day from {city.name}</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">
            {city.isFar ? (
              <>
                A short trip. <em>One full day.</em>
              </>
            ) : (
              <>
                One day. <em>{city.driveTimeWords} away.</em>
              </>
            )}
          </h2>
          <div className="fs-editorial">
            {city.isFar ? (
              <>
                <p>
                  For {city.name} patients, procedure day is typically scheduled as part of a one-
                  or two-night trip. {city.travelLead} Once you are in town, the clinic is at 1495
                  Cornwall Road in Oakville, with free parking and hotels within walking distance.
                </p>
                <p>
                  Many out-of-town patients arrive the afternoon before, do a brief in-person
                  check the morning of the procedure, then have the procedure and head home the
                  next day. The procedure itself runs six to ten hours.
                </p>
              </>
            ) : (
              <>
                <p>
                  For {city.name} patients, the logistics are straightforward. The clinic is{" "}
                  {city.driveTimeWords} away via {city.highway}. Take {city.exitNote}. Free
                  parking in our own lot beside the building. There is no benefit to coming the
                  night before unless you want to. Sleep at home, drive in fresh.
                </p>
                <p>
                  Arrival is typically around 7:30 or 8:00 in the morning. The day runs in
                  sequence: hairline marking by Dr. Jones (you review and approve before anything
                  begins), local anaesthesia, extraction by the surgical team under Dr.
                  Jones&rsquo;s supervision, then placement (with Dr. Jones personally placing
                  the hairline zone). A full session runs six to ten hours depending on graft
                  count. You leave the same evening.
                </p>
              </>
            )}
            <p>
              <strong>What you cannot do that day.</strong> Drive yourself home. Fly. Perform any
              strenuous activity. Arrange a ride from a friend, family member, or pre-booked
              Uber. {city.isFar
                ? `Most out-of-town patients stay overnight in Oakville and travel home the next day.`
                : `Most ${city.name} patients are home by early evening.`}
            </p>
            <p>
              <strong>First ten days.</strong> The grafts are settling. Sleep on your back with
              your head elevated on two pillows. Avoid any direct pressure on the recipient area.
              Gentle rinsing only, per the post-procedure protocol you will be given on the way
              out. Desk work is usually fine by day three to five. Physical labour waits two
              weeks.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER IV</span>
            <span>Recovery Back in {city.name}</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">
            The shed. <em>Then the growth.</em>
          </h2>
          <div className="fs-editorial">
            <p>
              Weeks three through six bring what is called telogen effluvium of the graft. The
              transplanted hairs fall out. The follicles, the actual living machinery that grows
              hair, remain in place. They enter a rest phase after the disruption of extraction
              and reseating, and they grow new hairs once they cycle back into anagen. This is
              expected. It looks unsettling. Most patients find this period the most
              psychologically difficult part of the whole arc. Knowing it is coming helps.
            </p>
            <p>
              Month four to six, new growth begins. Often fine and slightly lighter in texture at
              first. By month six, most patients see meaningful density in the recipient area,
              though not the final result.
            </p>
            <p>
              Month twelve to eighteen, the result lands. Hair calibre normalises, density reaches
              its peak, the hairline settles. This is what you carry forward.
            </p>
            <p>
              <strong>Follow-up visits.</strong> Most check-ins through the recovery year are
              handled over Zoom. You submit photos at key intervals. Dr. Jones reviews them and
              responds in writing. An in-person visit back to Oakville is only needed if something
              clinical warrants direct examination. For most {city.name} patients, after procedure
              day, the trip to the clinic is a one-time thing.
            </p>
          </div>
          <div style={{ marginTop: "2rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link href="/patients/post-procedure-care" className="btn btn--ghost">
              Post-procedure care guide <span className="arrow">→</span>
            </Link>
            <Link
              href="/patients/your-journey/stage-6-recovery-and-results"
              className="btn btn--ghost"
            >
              Recovery timeline <span className="arrow">→</span>
            </Link>
          </div>
        </div>
      </section>

      <GeoSubNav
        cards={siblingSubCards(city, "fue")}
        columns={3}
        sectionLabel={`More for ${city.name} Patients`}
      />

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>
            The first step is photos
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
            Dr. Jones reviews every photo submission himself and replies with a written
            assessment within forty-eight hours. No fee, no commitment, no follow-up sales call.
          </p>
          <div
            style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center" }}
          >
            <Link href="/contact/photo-consultation" className="btn btn--primary">
              Send Your Photos <span className="arrow">→</span>
            </Link>
            <Link href="/procedures/fue-hair-transplant" className="btn btn--ghost">
              Full FUE Overview <span className="arrow">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
