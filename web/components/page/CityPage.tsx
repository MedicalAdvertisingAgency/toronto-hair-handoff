import Link from "next/link";
import { PageHero } from "./PageHero";
import { DirectionsToClinic } from "./DirectionsToClinic";

type CityPageProps = {
  name: string;
  province?: string;
  driveTime: string;
  highways: string;
  transit?: string;
  description?: string;
  heroBg?: string;
  heroBgPos?: string;
};

export function CityPage({
  name,
  province = "Ontario",
  driveTime,
  highways,
  transit,
  description,
  heroBg = "/locations-toronto/hero.jpg",
  heroBgPos = "center 50%",
}: CityPageProps) {
  return (
    <>
      <PageHero
        backgroundImage={heroBg}
        backgroundPosition={heroBgPos}
        figureNum="Locations"
        figureLabel={`Greater Toronto Area`}
        eyebrow={`Hair Transplant ${name}`}
        headline="Performing in"
        italicTail={`Oakville. For ${name}.`}
        lead={
          description ||
          `The Toronto.Hair clinic is in Oakville, ${driveTime} from ${name} via ${highways}, set up for both single-day procedures and follow-up visits. Same surgeon, same standards.`
        }
        metaRight={
          <>
            Clinic at <strong>1495 Cornwall Rd, Suite 31, Oakville</strong>
            <br />
            {driveTime} from <strong>{name}</strong>
          </>
        }
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>Why {name} Patients Come to Us</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Same {province}. <em>Different surgeon.</em></h2>
          <div className="fs-editorial">
            <p>If you live in {name} and you&rsquo;re considering hair restoration, you have local options. What distinguishes Toronto.Hair is who leads the procedure: <strong>Dr. Robert Jones</strong>, performer of the world&rsquo;s first large-session FUE in 2003, with 6,000+ procedures across a 25+ year practice and over 100 physicians trained globally in his methodology.</p>
            <p>The clinic is in Oakville ({driveTime} from {name}), not in your city directly, but the geography works for most patients: most drive in for the consultation; surgery is typically a single-day procedure with an optional overnight stay if you&rsquo;d rather not drive home the same evening.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>Getting Here from {name}</span><span className="line" /></div>
          <h2 className="fs-chapter-title">The realistic <em>commute.</em></h2>
          <div className="fs-editorial">
            <p><strong>By car:</strong> Approximately {driveTime} via {highways} (off-peak). Add 10–20 minutes during rush hour. Free parking on-site at the clinic.</p>
            {transit ? <p><strong>By transit:</strong> {transit}</p> : null}
            <p><strong>By Uber/taxi:</strong> Direct from anywhere in {name}. We can recommend hotel options 5 minutes from the clinic if you&rsquo;d prefer to stay overnight.</p>
            <p>Surgery day: most patients arrange a ride home. We can also book a hotel if you&rsquo;d rather not drive after a full surgery day.</p>
          </div>
          <div style={{ marginTop: "2.5rem" }}>
            <DirectionsToClinic origin={name} originProvince={province} />
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>{name} Patients We&rsquo;ve Worked With</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Twenty-five years <em>of regional cases.</em></h2>
          <div className="fs-editorial">
            <p>Dr. Jones has led thousands of procedures for patients from {name} and the surrounding region. The verifiable record lives on RealSelf: third-party hosted, patient-uploaded, independently verified. <strong>146 photos</strong>, <strong>36 reviews averaging 4.8 / 5</strong>, and <strong>201 patient questions answered personally by Dr. Jones</strong>. None of it controlled by us.</p>
          </div>
          <div style={{ marginTop: "2rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <a href="https://www.realself.com/dr/robert-jones-oakville-on" target="_blank" rel="noopener" className="btn btn--ghost">Open RealSelf <span className="arrow">↗</span></a>
            <Link href="/results/stories" className="btn btn--ghost">Patient stories <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Quick first step from {name}</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>The fastest start is a photo consultation, no driving required. Dr. Jones reviews and sends back an assessment within 48 hours.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/contact/book-consultation" className="btn btn--ghost">Book a Free Zoom <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
