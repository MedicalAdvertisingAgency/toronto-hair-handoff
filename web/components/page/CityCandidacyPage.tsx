import Link from "next/link";
import { GeoHero } from "@/components/page/GeoHero";
import { GeoSubNav } from "@/components/page/GeoSubNav";
import { siblingSubCards, type CityData } from "@/lib/cityData";

export function CityCandidacyPage({ city }: { city: CityData }) {
  return (
    <>
      <GeoHero
        location={city.name}
        compact
        parentCity={{ name: city.name, href: `/locations/${city.slug}` }}
        eyebrow="Understanding Your Case"
        headline="Your Case"
        italicTail="Is Specific."
        lead="Hair restoration does not have a standard answer. What gets recommended, and whether surgery is even on the table for you, depends on factors that vary significantly from patient to patient. The first step is figuring out where your situation actually sits."
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER I</span>
            <span>What Goes Into a Recommendation</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">
            Five variables. <em>One picture.</em>
          </h2>
          <div className="fs-editorial">
            <p>
              Every assessment at Toronto.Hair works through the same five clinical variables.
              None of them are complicated to understand, but getting the picture right requires
              looking at actual photos and, for some patients, an in-person examination.
            </p>
            <p>
              <strong>Donor density and supply.</strong> The back and sides of the scalp are the
              donor area, the region from which grafts are harvested. Density there, plus the
              total available count, determines how many grafts can realistically be moved over
              the course of one or more sessions. A patient with thin or sparse donor coverage
              has a fundamentally different set of options than one with thick, dense donor hair.
              We cannot create donor supply that is not there.
            </p>
            <p>
              <strong>Extent of loss.</strong> Where are you now on the loss spectrum, and how
              big is the area that needs coverage? This is not just aesthetic. It is math. Graft
              supply divided by coverage demand decides what is achievable.
            </p>
            <p>
              <strong>Pattern and progression.</strong> Is the loss stable, or is it actively
              advancing? A patient in rapid active progression is not a strong surgical candidate
              at this moment. Surgery restores what is gone. It does not stop what is coming.
              Planning around likely progression is part of every recommendation we make.
            </p>
            <p>
              <strong>Age.</strong> Younger patients present a different planning challenge. At
              twenty-two, the final pattern of your loss is often unknown. Designing a permanent
              hairline around an uncertain future requires real conservatism and a frank
              conversation about what that means in practice.
            </p>
            <p>
              <strong>Prior non-surgical history.</strong> Has finasteride been tried? Minoxidil?
              What was the response? This history shapes the picture and the path forward, and it
              determines whether your loss is being actively managed or running unchecked.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER II</span>
            <span>Strong Candidates and Poor Fits</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">
            Honest about <em>who qualifies.</em>
          </h2>
          <div className="fs-editorial">
            <p>
              A strong surgical candidate generally has loss that has stabilised (or is being
              actively managed with medication), adequate donor density, realistic expectations
              about what surgery can and cannot deliver, and good general health for a procedure
              of several hours under local anaesthesia.
            </p>
            <p>
              Surgery is not the right answer for everyone who walks in wanting it. Patients with
              active rapid loss and an uncertain trajectory are usually better served by
              stabilising first. Patients with insufficient donor supply face hard limits on what
              surgery can achieve, no matter how motivated they are. Patients in very early loss
              with an unknown final pattern may need to wait before a responsible plan can be
              drawn.
            </p>
            <p>
              This is a conversation Dr. Jones does not avoid. If surgery is not the right
              answer for your case at this moment, you will hear that in the assessment. You
              will also hear what the alternative looks like, and when (if ever) to come back
              and revisit the surgical question.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER III</span>
            <span>How the Assessment Works</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">
            Photos first. <em>From your phone.</em>
          </h2>
          <div className="fs-editorial">
            <p>
              The whole thing starts from your phone. {city.name} patients submit photos through
              the online form. {city.isFar
                ? `No travel at this stage. The same is true for patients flying in from across the country, or driving in from elsewhere in the GTA.`
                : `No driving to Oakville at this stage.`}{" "}
              Dr. Jones personally reviews every submission and replies in writing within
              forty-eight hours.
            </p>
            <p>
              The written reply is a real assessment. What the photos show. Whether surgical
              candidacy looks likely. What the recommended next step is. It is not a sales
              document and it is not a generic pitch. If your photos suggest surgery is not
              appropriate, that is what the assessment will say.
            </p>
            <p>
              If your photos suggest candidacy, the next step is usually a Zoom consultation. The
              Zoom is a real clinical conversation, not a fifteen-minute sales pitch. An in-person
              visit to Oakville comes after, and only if you are seriously considering a procedure
              or if the photos leave clinical questions that need an in-room examination.
            </p>
            <p>
              <strong>There is no fee at any stage of the assessment.</strong> Submitting photos
              does not commit you to anything. Booking a Zoom does not commit you to anything.
              The process is built to give you a clear picture of where you stand before you make
              any decision.
            </p>
          </div>
          <div style={{ marginTop: "2rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link href="/resources/candidacy-quiz" className="btn btn--ghost">
              Candidacy quiz <span className="arrow">→</span>
            </Link>
            <Link href="/hair-loss/am-i-a-candidate" className="btn btn--ghost">
              Am I a candidate? <span className="arrow">→</span>
            </Link>
          </div>
        </div>
      </section>

      <GeoSubNav
        cards={siblingSubCards(city, "candidacy")}
        columns={3}
        sectionLabel={`More for ${city.name} Patients`}
      />

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>
            Start with photos, no commitment, no fee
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
            Send photos of your hairline and donor area. Dr. Jones reviews personally and
            returns a written assessment within forty-eight hours telling you exactly where you
            stand.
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
