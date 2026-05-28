import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";
import { GeoSubNav } from "@/components/page/GeoSubNav";
import { DirectionsToClinic } from "@/components/page/DirectionsToClinic";
import { CITIES, hubSubCards } from "@/lib/cityData";

export const metadata: Metadata = {
  title: { absolute: "Hair Transplant Oakville | Toronto.Hair Flagship Clinic | Dr. Robert Jones, 1495 Cornwall Rd" },
  description:
    "Toronto.Hair's flagship hair transplant clinic at 1495 Cornwall Rd, Oakville. Dr. Robert Jones, ABHRS Diplomate, ISHRS Fellow. Free parking. (905) 236-1048.",
  alternates: { canonical: "/locations/oakville-flagship" },
};

export default function OakvilleFlagshipPage() {
  return (
    <>
      <PageHero
        backgroundImage="/locations-oakville/hero.jpg"
        backgroundPosition="center 35%"
        figureNum="Flagship"
        figureLabel="Headquarters"
        eyebrow="The Oakville Clinic"
        headline="Where the work"
        italicTail="happens."
        lead="The Toronto.Hair flagship clinic operates from 1495 Cornwall Rd, Suite 31, Oakville, within Oakville Plastic Surgery, our partner facility led by board-certified plastic surgeon Dr. Nancy de Kleer. 30 minutes from Pearson International, 30 minutes from downtown Toronto, free on-site parking, set up for both single-day procedures and discreet follow-up visits."
        metaRight={<><>1495 Cornwall Rd, Suite 31, <strong>Oakville, ON L6J 0B2</strong></><br />Mon–Fri <strong>9–5 EST</strong> · (905) 236-1048</>}
      />

      <GeoSubNav cards={hubSubCards(CITIES["oakville-flagship"])} columns={2} sectionLabel="Explore This Location" />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>The Clinic</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Built for the <em>way the work happens.</em></h2>
          <div className="fs-editorial">
            <p>The Oakville flagship is purpose-designed around the one-day surgical model. A dedicated surgical suite with the equipment and lighting required for FUE and FUT, an adjacent recovery area, an exam room for consultations and follow-ups, and a private waiting area set up so patients don't routinely cross paths in the corridors.</p>
            <p>The space is set up for the work, not for show. No reception theatre, no spa-style amenities, no &ldquo;experience&rdquo; layered on top of the procedure. Just the right environment to do hair restoration well, calmly, on a single-day timeline.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>Getting Here</span><span className="line" /></div>
          <h2 className="fs-chapter-title">From every <em>direction.</em></h2>
          <div className="fs-editorial">
            <p><strong>From Toronto Pearson Airport (YYZ):</strong> 30 minutes by car or Uber. Direct via the 401 west to Trafalgar Road south, then west on Cornwall. Airport pickup can be arranged on request.</p>
            <p><strong>From downtown Toronto:</strong> 30 minutes via Gardiner / QEW (off-peak). 35–45 minutes in rush hour. Free on-site parking.</p>
            <p><strong>From the US border (Niagara):</strong> 75 minutes via the QEW north.</p>
            <p><strong>By GO Transit:</strong> Lakeshore West line to Oakville GO Station, then a short Uber west to Cornwall Rd.</p>
          </div>
          <div style={{ marginTop: "2.5rem" }}>
            <DirectionsToClinic origin="Toronto" title="Live map · Toronto to the Oakville flagship" caption="Open turn-by-turn directions in Google Maps from downtown Toronto. Same map works from anywhere; just change the origin in Google Maps." />
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>Hours & Contact</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Plain <em>contact details.</em></h2>
          <div className="fs-editorial">
            <p><strong>Address:</strong> 1495 Cornwall Rd, Suite 31, Oakville, ON L6J 0B2 (within Oakville Plastic Surgery)<br />
            <strong>Phone:</strong> (905) 236-1048<br />
            <strong>Hours:</strong> Monday–Friday, 9am–5pm EST<br />
            <strong>Surgery days:</strong> Tuesday–Friday by appointment</p>
            <p>The phone is answered by a real person during business hours. After-hours messages are returned the next business day. Photo consultation submissions are reviewed personally by Dr. Jones within 48 hours.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Visit, virtually or in person</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>Most patients start with a photo consultation or a Zoom. Both happen before any in-person visit. If you want to come see the clinic before committing, that's available too.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/contact/book-consultation" className="btn btn--ghost">Book a Free Zoom <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
