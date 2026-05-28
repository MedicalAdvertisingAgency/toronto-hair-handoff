import Link from "next/link";
import { GeoHero } from "@/components/page/GeoHero";
import { GeoSubNav } from "@/components/page/GeoSubNav";
import { DirectionsToClinic } from "@/components/page/DirectionsToClinic";
import { siblingSubCards, type CityData } from "@/lib/cityData";

export function CityJourneyPage({ city }: { city: CityData }) {
  return (
    <>
      <GeoHero
        location={city.name}
        compact
        parentCity={{ name: city.name, href: `/locations/${city.slug}` }}
        eyebrow="What to Expect"
        headline="The Full Arc"
        italicTail={`for ${city.name} Patients.`}
        lead={
          city.isFar
            ? `For ${city.name} patients, the process from first assessment to final results runs twelve to eighteen months. The procedure itself is a single day, typically scheduled as part of a one- or two-night trip. Here is the whole arc, beginning to end, with no marketing in the middle.`
            : `Most ${city.name} patients are ${city.driveTimeWords} from the clinic. The process from first assessment to final results runs twelve to eighteen months. The procedure itself is a single day. Here is the whole arc, beginning to end, with no marketing in the middle.`
        }
        driveTime={city.driveTime !== "in town" ? city.driveTime : undefined}
        highway={city.driveTime !== "in town" ? city.highway : undefined}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER I</span>
            <span>The Assessment Phase</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">
            Photos first. <em>No drive required.</em>
          </h2>
          <div className="fs-editorial">
            <p>
              The process starts online, not in Oakville. You submit photos of your hairline, the
              top of your scalp, and your donor area through the photo consultation form. Dr.
              Jones personally reviews every submission and returns a written assessment within
              forty-eight hours.
            </p>
            <p>
              The assessment tells you whether surgical candidacy looks likely, what extra
              information is needed (if any), and what the recommended next step is. If surgery
              is not appropriate at this stage, that is the answer you receive, along with what
              the alternative path looks like and why.
            </p>
            <p>
              If the photos suggest candidacy, the next step is a Zoom consultation. Still no
              travel required. The Zoom is a proper clinical conversation about your case, your
              goals, and the approach we would take. In-person visits to Oakville happen when
              you are seriously considering moving forward, or if the photos raise clinical
              questions that need an in-room examination.
            </p>
            <p>
              <strong>No fee at any stage of the assessment.</strong> Submitting photos does not
              commit you to anything. Booking a Zoom does not commit you to anything. The point
              of the process is to put you in a position to make a decision, not to pressure you
              into one.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER II</span>
            <span>{city.isFar ? `Getting to Oakville from ${city.name}` : `Getting to Oakville from ${city.name}`}</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">
            {city.isFar ? (
              <>
                A short trip. <em>Worth it.</em>
              </>
            ) : (
              <>
                {city.highway}. <em>{city.driveTimeWords}.</em>
              </>
            )}
          </h2>
          <div className="fs-editorial">
            {city.isFar ? (
              <>
                <p>
                  The clinic is at 1495 Cornwall Road, Suite 31, Oakville. {city.travelLead} Once
                  you are in the GTA, we are twenty minutes west of Pearson by Uber, or a
                  ten-minute Uber from Aldershot Station for VIA Rail arrivals.
                </p>
                <p>
                  We can help with hotel reservations. There are several options within walking
                  distance of the clinic, and others within a short drive. Many out-of-town
                  patients arrive the afternoon before the procedure, do a brief in-person check
                  in the morning, complete the procedure that day, and fly or train home the
                  following morning.
                </p>
              </>
            ) : (
              <>
                <p>
                  The clinic is at 1495 Cornwall Road, Suite 31, Oakville.{" "}
                  {city.driveTimeWords} from {city.name} via {city.highway}. {city.exitNote}.
                  Free parking in our own lot beside the building. No meters, no garage tickets.
                  Arriving early gains you nothing; the clinic opens at the scheduled time.
                </p>
                <p>
                  <strong>By GO Transit.</strong> {city.transit}.
                </p>
                <p>
                  <strong>On surgery day specifically.</strong> Most patients drive themselves in
                  and arrange a ride home for the evening. You will be tired by then, and the
                  local anaesthesia has fully worn off. Same-day driving is not recommended. A
                  friend, a family member, or a pre-booked Uber works. We can also reserve a
                  hotel close to the clinic if you would prefer to stay overnight before driving
                  back.
                </p>
              </>
            )}
          </div>
          {city.driveTime !== "in town" && (
            <div style={{ marginTop: "2.5rem" }}>
              <DirectionsToClinic origin={city.name} />
            </div>
          )}
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER III</span>
            <span>Procedure Day</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">
            One long day. <em>Then home.</em>
          </h2>
          <div className="fs-editorial">
            <p>
              Procedure days begin early morning, typically around 7:30 or 8:00. The day runs six
              to ten hours depending on session size. The sequence stays the same case to case.
            </p>
            <p>
              <strong>Hairline design.</strong> Dr. Jones marks the proposed hairline before
              anything else happens. You review the design and approve it. Nothing proceeds until
              you are both aligned on the plan.
            </p>
            <p>
              <strong>Anaesthesia.</strong> Local anaesthetic delivered by block injection. The
              injection phase is the most uncomfortable part of the whole day. It is brief, then
              largely over. The scalp stays numb through extraction and placement.
            </p>
            <p>
              <strong>Extraction.</strong> Individual follicular units are removed from the donor
              area one at a time using a small punch. The trained surgical team performs this
              work under Dr. Jones&rsquo;s direct supervision throughout. Two to five hours
              depending on session size. The donor zone is shaved in the extraction area for
              standard FUE. No-shave FUE is available for patients who need to keep their
              existing length.
            </p>
            <p>
              <strong>Placement.</strong> The extracted grafts are placed by hand into the
              recipient area. This is the most time-sensitive phase. Grafts need to be placed
              before they degrade. Dr. Jones personally places the hairline zone (where the
              aesthetic stakes are highest), while the team places the remaining grafts under his
              supervision in the same room.
            </p>
            <p>
              <strong>Departure.</strong> Most patients leave by early evening. You will receive
              aftercare instructions and the post-procedure products you need on the way out.{" "}
              {city.isFar
                ? `Out-of-town patients typically return to a hotel within walking distance of the clinic.`
                : `For ${city.name} patients, that means home well before bedtime.`}
            </p>
            <p>
              <strong>What to avoid that evening.</strong> Alcohol. Strenuous activity. Any
              direct pressure on the recipient area. Sleeping face-down. Sleep elevated, on your
              back, two pillows.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER IV</span>
            <span>Recovery at Home in {city.name}</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">
            Twelve to eighteen months. <em>One shed phase.</em>
          </h2>
          <div className="fs-editorial">
            <p>
              <strong>Days one to ten.</strong> Grafts are settling. The scalp will look red and
              have small crusts around each graft site. Both resolve on their own. Follow the
              washing protocol exactly. Avoid anything that puts pressure or friction on the
              recipient area. Desk work is usually fine by day three to five. Physical labour
              waits two weeks.
            </p>
            <p>
              <strong>Weeks three to six (the shed phase).</strong> The transplanted hairs fall
              out. This is telogen effluvium of the graft. The follicles, the actual living
              machinery underneath, stay in place. The hairs fall, the follicles remain, and they
              regrow once they cycle back into anagen. Most patients find this stretch the
              hardest psychological part of the whole arc. Knowing it is coming helps.
            </p>
            <p>
              <strong>Months four to six.</strong> New growth becomes visible. Often fine and
              slightly lighter in texture at first. Density builds gradually through this window.
            </p>
            <p>
              <strong>Months twelve to eighteen.</strong> Final result lands. Hair texture and
              calibre normalise. The density you have at eighteen months is what you carry
              forward.
            </p>
            <p>
              <strong>Follow-up.</strong> Most check-ins through the recovery year are handled by
              Zoom. You submit photos at key intervals and Dr. Jones tracks healing and growth
              from there. An in-person visit back to Oakville is only required if something
              specifically needs direct examination.{" "}
              {city.isFar
                ? `For most out-of-town patients, after procedure day, no return trip is needed.`
                : `For most ${city.name} patients, after procedure day, the trip to the clinic is a one-time thing.`}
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
        cards={siblingSubCards(city, "journey")}
        columns={3}
        sectionLabel={`More for ${city.name} Patients`}
      />

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>
            Start the process, no travel required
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
            The first step is photos. Send yours and Dr. Jones returns a written assessment
            within forty-eight hours. From there, a Zoom, then Oakville when you are ready.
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
