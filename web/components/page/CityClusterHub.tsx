import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";
import { GeoSubNav } from "@/components/page/GeoSubNav";
import { DirectionsToClinic } from "@/components/page/DirectionsToClinic";
import { hubSubCards, type CityData } from "@/lib/cityData";

export function CityClusterHub({ city }: { city: CityData }) {
  return (
    <>
      <PageHero
        backgroundImage="/locations-toronto/hero.jpg"
        backgroundPosition="center 50%"
        figureNum="Locations"
        figureLabel={city.region}
        eyebrow={`Hair Transplant ${city.name}`}
        headline="Hair restoration in"
        italicTail={`Oakville. For ${city.name}.`}
        lead={city.heroLead}
        metaRight={
          <>
            Clinic at <strong>1495 Cornwall Rd, Suite 31, Oakville</strong>
            <br />
            {city.driveTime === "in town" ? (
              <>Located in <strong>{city.name}</strong></>
            ) : (
              <>{city.driveTime} from <strong>{city.name}</strong></>
            )}
          </>
        }
      />

      <GeoSubNav cards={hubSubCards(city)} columns={2} sectionLabel="Explore This Location" />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER I</span>
            <span>Why {city.name} Patients Come to Us</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">
            Same {city.region.includes("Ontario") ? "Ontario" : "region"}. <em>Different surgeon.</em>
          </h2>
          <div className="fs-editorial">
            <p>
              {city.name} has hair transplant clinics. What sets Toronto.Hair apart is the person
              doing the work. <strong>Dr. Robert Jones</strong> performed the world&rsquo;s first
              large-session FUE in 2003. Over the twenty-five years since, he has led more than
              6,000 procedures and trained over 100 surgeons in his methodology, including
              physicians now practising across Asia, the Middle East, and Latin America.
            </p>
            {city.driveTime === "in town" ? (
              <p>
                For you, this is the most local hair restoration option in the GTA. The clinic
                is in Oakville. Free parking. Surgery runs as a single day, arrive in the
                morning, leave in the evening. No travel required.
              </p>
            ) : city.isFar ? (
              <p>
                The clinic is in Oakville. For {city.name} patients, this typically means a
                short trip rather than a daily commute. {city.travelLead || "The assessment process happens entirely by photo and Zoom before any travel is booked."} Surgery is a single day. Most
                out-of-town patients schedule a one- or two-night stay nearby and head home the
                next day.
              </p>
            ) : (
              <p>
                The clinic is in Oakville. {city.driveTimeWords} from most parts of {city.name}{" "}
                via {city.highway}. Most patients drive in for the consultation. Surgery runs as
                a single day, arrive in the morning, leave in the evening. If you would rather
                not drive home that night, we can point you toward hotels within five minutes of
                the clinic. Most {city.name} patients are home before dinner.
              </p>
            )}
            <p>
              The structural difference that matters most is how the procedure runs. Dr. Jones
              designs every hairline personally, performs the critical work in the hairline zone
              himself, and stays in the room supervising the trained surgical team throughout
              the day. Nothing happens unsupervised. That is different from clinics where the
              surgeon shows up for the hairline design at the start of the day and then
              disappears while technicians finish the procedure on their own.
            </p>
          </div>
        </div>
      </section>

      {city.driveTime !== "in town" && (
        <section className="section">
          <div className="container" style={{ maxWidth: "720px" }}>
            <div className="fs-chapter-mark">
              <span className="num">CHAPTER II</span>
              <span>Getting Here from {city.name}</span>
              <span className="line" />
            </div>
            <h2 className="fs-chapter-title">
              {city.isFar ? (
                <>
                  A short trip. <em>Worth taking.</em>
                </>
              ) : (
                <>
                  {city.driveTimeWords}. <em>Free parking.</em>
                </>
              )}
            </h2>
            <div className="fs-editorial">
              {city.isFar ? (
                <>
                  <p>{city.travelLead}</p>
                  <p>
                    Once you are in the GTA, the clinic is at 1495 Cornwall Road, Suite 31,
                    Oakville. Twenty minutes from Pearson by Uber. Ten minutes from Aldershot
                    Station if you arrive by VIA Rail. Free parking on-site if you do drive in.
                  </p>
                  <p>
                    Hotels within walking distance can be arranged. Most out-of-town patients
                    arrive the afternoon before the procedure, complete the procedure the next
                    day, and travel home the following morning.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <strong>By car.</strong> {city.highway} toward Oakville.{" "}
                    {city.exitNote.charAt(0).toUpperCase() + city.exitNote.slice(1)}.{" "}
                    {city.driveTimeWords} off-peak. Rush hour adds {city.rushHourAdd}. The clinic
                    has its own parking lot beside the building. No meters, no garage fees, no
                    fighting downtown traffic.
                  </p>
                  <p>
                    <strong>By transit.</strong> {city.transit}.
                  </p>
                  <p>
                    <strong>On procedure day.</strong> Most {city.name} patients arrange a ride
                    home rather than driving themselves. You will not be incapacitated, but you
                    will be tired, and the local anaesthesia has fully worn off by then. A
                    friend, family member, or pre-booked Uber works. We can also reserve a hotel
                    close to the clinic if you would rather sleep over before the drive back.
                  </p>
                </>
              )}
            </div>
            <div style={{ marginTop: "2.5rem" }}>
              <DirectionsToClinic origin={city.name} />
            </div>
          </div>
        </section>
      )}

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER {city.driveTime === "in town" ? "II" : "III"}</span>
            <span>Patients Travel from Across Canada</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">
            {city.driveTime === "in town"
              ? "You live next to it."
              : city.isFar
              ? "You are not alone in travelling."
              : `${city.name} is the easy version.`}
          </h2>
          <div className="fs-editorial">
            <p>
              We work with patients from every province. Vancouver, Calgary, Edmonton, Saskatoon,
              Winnipeg, Halifax. The clinic regularly hosts patients who fly into Pearson, drive
              twenty minutes to Oakville, stay one or two nights, and fly home. Pearson sits at
              the eastern edge of Mississauga, twenty minutes from the clinic.
            </p>
            <p>
              The international clinical record is part of why people travel for this. Dr. Jones
              lectures at the International Society of Hair Restoration Surgery, is referenced
              in the standard textbooks, and trains surgeons who go on to practise in their own
              countries. Patients from Australia, the UK, India, and the United States have made
              the same trip.
            </p>
            {city.driveTime === "in town" ? (
              <p>
                You have the easiest version of all. The clinic is in your city. Other patients
                fly across the country for what is, for you, a short drive across town.
              </p>
            ) : city.isFar ? (
              <p>
                The short trip from {city.name} is one many patients make routinely. The
                assessment process happens by photo and Zoom first, so you know what you are
                travelling for before you book the trip.
              </p>
            ) : (
              <p>
                If you live in {city.name}, you have it easier than they do. The drive is
                shorter than most cross-town errands, and you sleep in your own bed that night.
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER {city.driveTime === "in town" ? "III" : "IV"}</span>
            <span>The Verifiable Record</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">
            Third-party hosted. <em>Patient-uploaded.</em>
          </h2>
          <div className="fs-editorial">
            <p>
              The patient record we point to is not ours to edit. RealSelf hosts it, patients
              upload their own photos and reviews, and Dr. Jones answers questions there in his
              own name. The current count: <strong>146 photos</strong>,{" "}
              <strong>36 reviews averaging 4.8&nbsp;/&nbsp;5</strong>, and{" "}
              <strong>201 patient questions answered</strong>. All independently verified.
            </p>
            <p>
              If you want to read unfiltered accounts from people who made the same trip you are
              considering, the link below opens it.
            </p>
          </div>
          <div style={{ marginTop: "2rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <a
              href="https://www.realself.com/dr/robert-jones-oakville-on"
              target="_blank"
              rel="noopener"
              className="btn btn--ghost"
            >
              Open RealSelf <span className="arrow">↗</span>
            </a>
            <Link href="/results/stories" className="btn btn--ghost">
              Patient stories <span className="arrow">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>
            {city.driveTime === "in town"
              ? "Start with photos, the easiest first step"
              : `Start from ${city.name}, no ${city.isFar ? "travel" : "driving"} required`}
          </div>
          <p
            style={{
              maxWidth: "52ch",
              margin: "0 auto 2rem",
              color: "var(--th-text-on-dark)",
              fontSize: "1.125rem",
              lineHeight: 1.7,
            }}
          >
            Photos are the first step. Dr. Jones reviews every submission himself and replies
            in writing within forty-eight hours. No fee, no commitment, no follow-up sales call.
          </p>
          <div
            style={{
              display: "flex",
              gap: "1.25rem",
              flexWrap: "wrap",
              justifyContent: "center",
              marginTop: "2rem",
            }}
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
