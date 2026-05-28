import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";
import { GeoSubNav } from "@/components/page/GeoSubNav";
import { DirectionsToClinic } from "@/components/page/DirectionsToClinic";

export const metadata: Metadata = {
  title: { absolute: "Hair Transplant Mississauga | Dr. Robert Jones | 20 Min Away, Free Parking, ABHRS Diplomate" },
  description:
    "Hair transplant for Mississauga patients, 20 min away in Oakville via QEW. Dr. Robert Jones, ABHRS Diplomate. Free parking. Call (905) 236-1048.",
  alternates: { canonical: "/locations/mississauga" },
};

const SUB_CARDS = [
  {
    type: "Procedure",
    title: "FUE Hair Transplant",
    italicTail: "for Mississauga.",
    description:
      "What FUE actually involves. Why it matters who is holding the instrument. What procedure day looks like when you are driving in from Erin Mills, Port Credit, or Cooksville.",
    href: "/locations/mississauga/fue-hair-transplant",
  },
  {
    type: "Candidacy",
    title: "Understanding",
    italicTail: "Your Case.",
    description:
      "Donor density, the loss pattern, your age, the trajectory. Five variables that decide whether surgery is on the table, and how the assessment starts from your phone.",
    href: "/locations/mississauga/understanding-your-case",
  },
  {
    type: "Treatment",
    title: "Hair Loss Treatment",
    italicTail: "Options.",
    description:
      "Two paths, surgical and non-surgical. What works, what doesn't, and how to figure out which path actually fits your situation.",
    href: "/locations/mississauga/hair-loss-treatment",
  },
  {
    type: "Patient Journey",
    title: "What to Expect",
    italicTail: "as a Mississauga Patient.",
    description:
      "From the first photo submission to month-eighteen results. The commute, the procedure day, the shed phase, the timeline. Everything mapped out.",
    href: "/locations/mississauga/what-to-expect",
  },
];

export default function MississaugaPage() {
  return (
    <>
      <PageHero
        backgroundImage="/locations-toronto/hero.jpg"
        backgroundPosition="center 50%"
        figureNum="Locations"
        figureLabel="Greater Toronto Area"
        eyebrow="Hair Transplant Mississauga"
        headline="Hair restoration in"
        italicTail="Oakville. For Mississauga."
        lead="Our clinic sits in Oakville, twenty minutes from most of Mississauga on the QEW. Patients drive in from Erin Mills, Streetsville, Port Credit, Cooksville, and the Square One area. Free parking, no downtown traffic, and an internationally trained surgical team you would otherwise need to fly somewhere to see."
        metaRight={
          <>
            Clinic at <strong>1495 Cornwall Rd, Suite 31, Oakville</strong>
            <br />
            20 min from <strong>Mississauga</strong>
          </>
        }
      />

      <GeoSubNav cards={SUB_CARDS} columns={2} sectionLabel="Explore This Location" />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER I</span>
            <span>Why Mississauga Patients Come to Us</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">
            Same Mississauga. <em>Different surgeon.</em>
          </h2>
          <div className="fs-editorial">
            <p>
              Mississauga has hair transplant clinics. What sets Toronto.Hair apart is the person doing
              the work. <strong>Dr. Robert Jones</strong> performed the world&rsquo;s first large-session
              FUE in 2003. Over the twenty-five years since, he has led more than 6,000 procedures and
              trained over 100 surgeons in his methodology, including physicians now practicing across
              Asia, the Middle East, and Latin America.
            </p>
            <p>
              The clinic is in Oakville. Twenty minutes from most parts of Mississauga via the QEW. Most
              patients drive in for the consultation. Surgery runs as a single day, arrive in the morning,
              leave in the evening. If you would rather not drive home that night, we can point you toward
              hotels within five minutes of the clinic. Most Mississauga patients are home before dinner.
            </p>
            <p>
              The structural difference that matters most is how the procedure runs. Dr. Jones
              designs every hairline personally, performs the critical work in the hairline
              zone himself, and stays in the room supervising the trained surgical team
              throughout the day. Nothing happens unsupervised. That is different from clinics
              where the surgeon shows up for the hairline design at the start of the day and
              then disappears while technicians finish the procedure on their own.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER II</span>
            <span>Getting Here from Mississauga</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">
            Twenty minutes. <em>Free parking.</em>
          </h2>
          <div className="fs-editorial">
            <p>
              <strong>By car.</strong> QEW west toward Oakville. Exit 118 for Trafalgar Road, head
              north, then right on Cornwall Road. Twenty minutes off-peak. Rush hour adds ten or
              fifteen. The clinic has its own parking lot beside the building. No meters, no garage
              fees, no fighting downtown traffic.
            </p>
            <p>
              <strong>By GO Transit.</strong> Lakeshore West from Clarkson GO or Port Credit GO puts
              you at Oakville GO in six minutes. The Milton line also stops at Oakville GO. From the
              station to the clinic is a short Uber, about eight minutes.
            </p>
            <p>
              <strong>By Uber or taxi.</strong> Direct from anywhere in the city. About twenty-five
              dollars from Square One, less from Erin Mills or Clarkson.
            </p>
            <p>
              <strong>On procedure day.</strong> Most Mississauga patients arrange a ride home rather
              than driving themselves. You will not be incapacitated, but you will be tired, and the
              local anaesthesia has fully worn off by then. A friend, family member, or a pre-booked
              Uber works. We can also reserve a hotel close to the clinic if you would rather sleep
              over before the drive back.
            </p>
          </div>
          <div style={{ marginTop: "2.5rem" }}>
            <DirectionsToClinic origin="Mississauga" />
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER III</span>
            <span>Patients Travel from Across Canada</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">
            Mississauga is the easy version.
          </h2>
          <div className="fs-editorial">
            <p>
              We work with patients from every province. Vancouver, Calgary, Edmonton, Saskatoon,
              Winnipeg, Halifax. The clinic regularly hosts patients who fly into Pearson, drive
              twenty minutes to Oakville, stay one or two nights, and fly home. Pearson sits at
              the eastern edge of Mississauga. For most of the country, the trip to our clinic is
              one flight and a short drive.
            </p>
            <p>
              The international clinical record is part of why people travel for this. Dr. Jones
              lectures at the International Society of Hair Restoration Surgery, is referenced in
              the standard textbooks, and trains surgeons who go on to practise in their own
              countries. Patients from Australia, the UK, India, and the United States have made
              the same trip.
            </p>
            <p>
              If you live in Mississauga, you have it easier than they do. The drive is shorter
              than most cross-town errands, and you sleep in your own bed that night.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark">
            <span className="num">CHAPTER IV</span>
            <span>The Verifiable Record</span>
            <span className="line" />
          </div>
          <h2 className="fs-chapter-title">
            Third-party hosted. <em>Patient-uploaded.</em>
          </h2>
          <div className="fs-editorial">
            <p>
              The patient record we point to is not ours to edit. RealSelf hosts it, patients upload
              their own photos and reviews, and Dr. Jones answers questions there in his own name.
              The current count: <strong>146 photos</strong>,{" "}
              <strong>36 reviews averaging 4.8&nbsp;/&nbsp;5</strong>, and{" "}
              <strong>201 patient questions answered</strong>. All independently verified.
            </p>
            <p>
              Mississauga patients are well-represented in that record. If you want to read
              unfiltered accounts from people who made the same twenty-minute drive you are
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
            Start from Mississauga, no driving required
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
            Photos are the first step. Dr. Jones reviews every submission himself and replies in
            writing within forty-eight hours. No fee, no commitment, no sales call follow-up.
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
