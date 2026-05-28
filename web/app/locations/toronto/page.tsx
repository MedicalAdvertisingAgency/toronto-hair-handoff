import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";
import { GeoSubNav } from "@/components/page/GeoSubNav";
import { DirectionsToClinic } from "@/components/page/DirectionsToClinic";
import { CITIES, hubSubCards } from "@/lib/cityData";

export const metadata: Metadata = {
  title: { absolute: "Hair Transplant Toronto | Dr. Robert Jones, ABHRS Diplomate | World's First Large-Session FUE 2003" },
  description:
    "Hair transplant for Toronto patients by Dr. Robert Jones in Oakville (30 min from downtown via QEW). World's first large-session FUE 2003. (905) 236-1048.",
  alternates: { canonical: "/locations/toronto" },
};

export default function TorontoLocationPage() {
  return (
    <>
      <PageHero
        backgroundImage="/locations-toronto/hero.jpg"
        backgroundPosition="center 50%"
        figureNum="Locations"
        figureLabel="Greater Toronto Area"
        eyebrow="Hair Transplant Toronto"
        headline="Performing in"
        italicTail="Oakville. For Toronto."
        lead="The Toronto.Hair clinic is in Oakville, a 30-minute drive from downtown Toronto, with GO Transit service from Union Station and easy access from every Toronto neighbourhood. Same surgeon, same standards, easier parking."
        metaRight={<><>Clinic at <strong>1495 Cornwall Rd, Suite 31, Oakville</strong></><br />30 min from <strong>Downtown Toronto</strong></>}
      />

      <GeoSubNav cards={hubSubCards(CITIES["toronto"])} columns={2} sectionLabel="Explore This Location" />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>Why Toronto Patients Come to Us</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Same Toronto. <em>Different surgeon.</em></h2>
          <div className="fs-editorial">
            <p>If you live in Toronto and you're considering hair restoration, you have local options. What distinguishes Toronto.Hair is who leads the procedure: <strong>Dr. Robert Jones</strong>, performer of the world's first large-session FUE in 2003, with 6,000+ procedures across a 25+ year practice and over 100 physicians trained globally in his methodology.</p>
            <p>The clinic is in Oakville (a 30-minute drive west of downtown), not in Toronto proper. But the patient base is overwhelmingly Toronto-based. Most patients drive in for the consultation; surgery is typically a single-day procedure with a short hotel stay if you'd rather not drive home the same evening.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>Getting Here</span><span className="line" /></div>
          <h2 className="fs-chapter-title">From every <em>Toronto neighbourhood.</em></h2>
          <div className="fs-editorial">
            <p><strong>By car:</strong> 30 minutes from downtown via the Gardiner Expressway and QEW (off-peak). 35–45 minutes during rush hour. Free parking on-site at the clinic.</p>
            <p><strong>By GO Transit:</strong> Lakeshore West line from Union Station to Oakville GO (45 minutes). 12-minute Uber from Oakville GO to the clinic.</p>
            <p><strong>By Uber/taxi:</strong> Direct from anywhere in Toronto. Allow 30–45 minutes from downtown depending on time of day.</p>
            <p>Surgery day: most Toronto patients arrange a ride home (you'll be tired but otherwise fine to be a passenger). If you'd prefer to stay overnight, we can recommend hotels within 5 minutes of the clinic.</p>
          </div>
          <div style={{ marginTop: "2.5rem" }}>
            <DirectionsToClinic origin="Toronto" />
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>Toronto Patients We've Worked With</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Twenty-five years <em>of Toronto cases.</em></h2>
          <div className="fs-editorial">
            <p>Dr. Jones has performed thousands of procedures on Toronto-area patients across every neighbourhood: from the financial district to the Beaches, from North York to Etobicoke, from the GTA suburbs to international travellers passing through Pearson.</p>
            <p>The verifiable record lives on RealSelf: third-party hosted, patient-uploaded, independently verified. <strong>146 photos</strong>, <strong>36 reviews averaging 4.8 / 5</strong>, and <strong>201 patient questions answered personally by Dr. Jones</strong>. None of it controlled by us.</p>
          </div>
          <div style={{ marginTop: "2rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <a href="https://www.realself.com/dr/robert-jones-oakville-on" target="_blank" rel="noopener" className="btn btn--ghost">Open RealSelf <span className="arrow">↗</span></a>
            <Link href="/results/stories" className="btn btn--ghost">Patient stories <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Quick first step from Toronto</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>The fastest start is a photo consultation, no driving required. Dr. Jones reviews and sends back an assessment within 48 hours. From there, a free Zoom or in-person visit at your convenience.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/contact/book-consultation" className="btn btn--ghost">Book a Free Zoom <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
