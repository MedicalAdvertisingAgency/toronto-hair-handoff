import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Considering a Hair Transplant in Turkey? | The Honest Comparison | Toronto.Hair" },
  description:
    "Hair transplant in Turkey vs Toronto: surgeon involvement, post-op care, repair rates, what Canadian patients need to know before booking. (905) 236-1048.",
  alternates: { canonical: "/patients/considering-turkey" },
};

export default function ConsideringTurkeyPage() {
  return (
    <>
      <PageHero
        backgroundImage="/jones-technique/hero.jpg"
        backgroundPosition="center 35%"
        figureNum="Patient Education"
        figureLabel="Honest Read"
        eyebrow="Considering Turkey?"
        headline="Read this first."
        italicTail="Then decide."
        lead="Turkey performs more hair-transplant procedures per year than any country in the world. The price is roughly a quarter of North-American rates, the marketing is everywhere, and patients are travelling. The honest read on what you&rsquo;re getting for the price difference, and why two patients died in 2025, should factor into the decision."
        metaRight={<><strong>2 reported deaths</strong> in Istanbul, 2025<br />ISHRS &amp; Health Canada both warn</>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>Why This Page Exists</span><span className="line" /></div>
          <h2 className="fs-chapter-title">We&rsquo;re not going to <em>pretend.</em></h2>
          <div className="fs-editorial">
            <p>If you&rsquo;ve been researching hair transplants seriously, Turkey is in your search results. Istanbul clinics advertise prices roughly one-quarter of what a senior North-American surgeon charges, the procedures look slick on Instagram, and a noisy industry of online influencers and Reddit posters report happy outcomes.</p>
            <p>Some of those happy outcomes are real. Turkey has genuinely skilled surgeons. The country also has the largest hair-transplant industry in the world by volume, which means significant scale and operational efficiency at the better clinics.</p>
            <p>It also has, by the same scale, the largest population of clinics in the world that operate on a technician-driven model that is illegal to advertise as in Canada, the US, the UK, and most of Europe. The ISHRS, the international professional society for the field, has issued multiple consumer alerts specifically about this model. In 2025, the cost of choosing the wrong Turkish clinic became visible in the way it always eventually does.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER II</span><span>Two Deaths, 2025</span><span className="line" /></div>
          <h2 className="fs-chapter-title">The hard <em>numbers.</em></h2>
          <div className="fs-editorial">
            <p><strong>July 2025: Martyn Latchman.</strong> A 38-year-old British man flew to Istanbul for a hair transplant. He died during the preparatory phase of the procedure, before extraction had begun, at a clinic offering combined-procedure tourism packages. UK media coverage prompted a renewed wave of consumer warnings from British dermatology and hair-restoration bodies.</p>
            <p><strong>November 2025: British male, 36.</strong> A 36-year-old British man died hours after undergoing a combined hair-transplant and dental procedure at an Istanbul clinic. He had travelled to Turkey for what was advertised as a multi-procedure package, a model that is generally considered medically unsafe by Canadian and UK regulators because of the cumulative anaesthetic load and the difficulty of properly monitoring patients undergoing more than one elective procedure in a single travel day.</p>
            <p>Two deaths in five months at separate Istanbul clinics is not a statistical anomaly the way one isolated event might be. It is a pattern visible to anyone willing to read what the regulators have been saying for years.</p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER III</span><span>What ISHRS Is Saying</span><span className="line" /></div>
          <h2 className="fs-chapter-title">The professional society&rsquo;s <em>warning.</em></h2>
          <div className="fs-editorial">
            <p>The <strong>International Society of Hair Restoration Surgery</strong>, the global professional body for the field with members across 70 countries including most of the senior surgeons doing this work in North America and Europe, has been clear about the pattern in Turkey.</p>
            <p>The ISHRS Consumer Alert on hair mills (linked below) describes the structural problem: many high-volume clinics across the world (Turkey is the loudest example, but it&rsquo;s not the only one) are run by technicians performing the actual surgical extraction and implantation, with a licensed physician supervising in name only or not at all. The surgeon is sometimes performing extractions on multiple patients in different rooms simultaneously. Sometimes the surgeon never sees the patient.</p>
            <p>The ISHRS warns specifically about the predictable downstream effects: <strong>scarring, unnatural hairlines, poor graft survival, infection, and depleted donor areas</strong>. The donor-depletion failure mode is particularly cruel. Patients who were Norwood IV when they arrived can leave with permanently destroyed donor capacity, foreclosing any future surgical option for the rest of their lives.</p>
            <p>The Canadian and US regulatory bodies (CPSO, AMA) hold a similar position: the surgeon must perform the surgery. Delegation of extraction or implantation to non-licensed personnel is not permitted in Canada or the US for this reason.</p>
            <div style={{ marginTop: "1.75rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <a href="https://ishrs.org/patients/consumer-alert/" target="_blank" rel="noopener" className="btn btn--ghost">ISHRS Hair-Mill Consumer Alert <span className="arrow">↗</span></a>
              <Link href="/why-toronto-hair/canadian-standards" className="btn btn--ghost">Canadian regulatory standards <span className="arrow">→</span></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER IV</span><span>Travel Advisories</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Three governments&rsquo; <em>current position.</em></h2>
          <div className="fs-editorial">
            <p>As of the most recent updates, three major source-country governments maintain travel advisories for Turkey:</p>
            <p><strong>Government of Canada:</strong> Maintains a &ldquo;high degree of caution&rdquo; advisory for Turkey, with elevated warnings for southeastern provinces near the Syrian border. Canadian patients should review the current advisory before booking elective medical travel; advisories can change rapidly in response to regional developments.</p>
            <p><strong>US Department of State:</strong> Level 2 advisory (&ldquo;Exercise Increased Caution&rdquo;) nationally, escalating to Level 4 (&ldquo;Do Not Travel&rdquo;) within 10 km of the Syria/Iraq border. Comparable to advisories for high-risk regions of other countries.</p>
            <p><strong>UK Foreign Office (FCDO):</strong> Advises against all travel within 10 km of the Syrian border, with a country-wide caution about elevated terrorism risk in major urban areas including Istanbul.</p>
            <p>Beyond the geopolitical risk, the medical-travel-specific consideration is more practical: if a complication develops mid-procedure or in the days following surgery, having to navigate a foreign healthcare system in a foreign language with no local advocate is materially harder than having a complication at home.</p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER V</span><span>What Defines Hair Mill</span><span className="line" /></div>
          <h2 className="fs-chapter-title">How to <em>recognise it.</em></h2>
          <div className="fs-editorial">
            <p>Not every Turkish clinic is a hair mill. There are senior, ISHRS-member surgeons in Turkey doing genuinely good work. The structural risk-markers are independent of country. If a clinic, anywhere in the world, has any of the following, the model is one the ISHRS has flagged:</p>
            <p><strong>1. Aggressive package pricing.</strong> Clinics advertising flat-rate &ldquo;mega session&rdquo; packages of 4,000–6,000 grafts for a fraction of senior-surgeon rates can only meet that economics by extracting more grafts in less time per case. That means technician-driven extraction, often with multiple patients running in parallel.</p>
            <p><strong>2. Same-day or next-day surgery.</strong> Senior surgeons require photo or in-person consultation, candidacy review, and a deliberate decision-period before booking. Clinics that book surgery for a patient who landed yesterday are operating on a tourism timeline, not a medical one.</p>
            <p><strong>3. Combined-procedure packages.</strong> The November 2025 Istanbul death was a hair-transplant + dental procedure on the same day. The cumulative anaesthetic load of multiple procedures concentrated in a single travel window is not safe for the patient regardless of how individually safe each procedure would be alone.</p>
            <p><strong>4. No surgeon visible in marketing materials.</strong> Look at the clinic&rsquo;s website. Is there a named, credentialled surgeon with verifiable training, board certifications, and society memberships you can independently confirm? Or just &ldquo;our team,&rdquo; &ldquo;our doctors,&rdquo; or stock photos? The ISHRS has commented specifically on this absence.</p>
            <p><strong>5. No CPSO/equivalent licence number visible.</strong> In Canada, every licensed physician&rsquo;s CPSO number is public, and you can verify their licensure history at register.cpso.on.ca. Most countries have an equivalent. A clinic that doesn&rsquo;t make its surgeons&rsquo; licence numbers easy to verify is asking you to trust them on faith.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER VI</span><span>What We Do Differently</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Surgeon-led. <em>Every step.</em></h2>
          <div className="fs-editorial">
            <p>At Toronto.Hair, Dr. Robert Jones reviews every consultation personally, designs every hairline by hand, and is in the room directing every case as it happens. A small, trained clinical team executes extraction and implantation under his direct, in-room supervision. Not unsupervised, not in parallel rooms, not the &ldquo;our team&rdquo; abstraction that obscures who is doing the work.</p>
            <p>His <Link href="/why-toronto-hair/credentials" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>credentials</Link> are independently verifiable: ABHRS Diplomate (certified 2010, recertified 2020), ISHRS Fellow (FISHRS) since 2015, ISHRS member since 1996, CPSO #31693, McMaster MD 1979. His <Link href="/results/reviews" style={{ color: "var(--th-gold-3)", borderBottom: "1px solid rgba(148,115,58,0.4)" }}>234 RateMDs reviews at 4.6/5</Link> and 36 RealSelf reviews are on platforms outside our control.</p>
            <p>You don&rsquo;t pay Toronto-clinic prices for marketing or amenity layers. You pay them for the only thing that genuinely cannot be discounted: the actual surgeon doing the actual surgery, in a regulated jurisdiction, with the credentials and review record that let you verify what you&rsquo;re getting before you book.</p>
            <p>If, after reading this, you still want to consider a Turkish clinic, that&rsquo;s your decision. There are senior, ISHRS-member surgeons in Turkey worth considering, and we&rsquo;re happy to help you evaluate a specific surgeon&rsquo;s credentials honestly, even if our case isn&rsquo;t the one you choose.</p>
          </div>
        </div>
      </section>

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>The honest comparison</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>
            Send us photos, get a written assessment from Dr. Jones within 48 hours. If it&rsquo;s honest, that may include a referral to a senior surgeon closer to where you live. The point is the right outcome, not necessarily the outcome happening here.
          </p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/why-toronto-hair/credentials" className="btn btn--ghost">Verifiable credentials <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
