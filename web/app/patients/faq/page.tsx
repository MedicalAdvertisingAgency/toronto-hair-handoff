import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/PageHero";
import { FAQSchema } from "@/components/seo/StructuredData";

export const metadata: Metadata = {
  title: { absolute: "Hair Transplant FAQ Toronto | Common Questions Answered | Dr. Robert Jones, ABHRS Diplomate" },
  description:
    "Hair transplant FAQ: candidacy, FUE vs FUT, recovery timeline, travel logistics, before-and-after expectations. Answered by Dr. Robert Jones. (905) 236-1048.",
  alternates: { canonical: "/patients/faq" },
};

const stripHtml = (s: string) => s.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

const faqs = [
  {
    section: "Before Surgery",
    items: [
      { q: "How do I know if I'm a candidate?", a: "Send photos. Dr. Jones reviews personally and sends back a written assessment within 48 hours: candidate or not, recommended technique, estimated graft count, and a cost range. The full self-assessment framework is on the <a href=\"/hair-loss/am-i-a-candidate\">Am I a Candidate</a> page." },
      { q: "How long does the consultation take?", a: "Photo consultations are reviewed within 48 hours. Zoom consultations are 30 minutes, directly with Dr. Jones (not a coordinator). Both are free. The Zoom is usually scheduled within a week of the photo review." },
      { q: "Should I take finasteride before surgery?", a: "If you're already on finasteride, keep taking it. If you're not, we'll discuss whether starting it before surgery makes sense. It depends on your stage and goals. Surgery doesn't require finasteride; long-term result preservation often does." },
      { q: "What if I'm not a candidate?", a: "You'll be told why and pointed at the right next step: usually medical therapy first with a follow-up review in 12–24 months, sometimes a referral to dermatology or trichology if the cause isn't androgenetic." },
    ],
  },
  {
    section: "The Procedure",
    items: [
      { q: "How long does surgery take?", a: "Typically 6–10 hours depending on graft count and technique. FUE is generally longer than FUT for the same graft count because each follicle is extracted individually. You arrive at 8:30am and leave by 5–6pm with a small bandage on the donor area only." },
      { q: "Is it painful?", a: "Local anesthesia eliminates pain during the procedure. You may feel pressure, but not pain. The most uncomfortable part is the initial anesthetic injection: small pinches that fade in seconds. Post-op, mild tightness or tenderness for a few days; standard pain medication is rarely needed beyond day two." },
      { q: "Will I be awake?", a: "Yes. Local anesthesia, not general. You're awake, comfortable, and can watch a film, read, doze, or chat. Lunch is brought in around 1pm." },
      { q: "Who actually performs the surgery?", a: "Dr. Jones leads every case personally. He reviews the consultation, designs the hairline by hand at the start of the day, and is in the room directing the surgery as it happens. A small, trained clinical team carries out extraction and implantation under his direct, in-room supervision at the angles and density he specifies. Not parallel rooms, not unsupervised, not the &lsquo;our team&rsquo; abstraction." },
    ],
  },
  {
    section: "Recovery",
    items: [
      { q: "How long until I'm presentable?", a: "Most patients are presentable in 7–10 days. The recipient area scabs come off in the first week; the donor area looks like a freshly buzzed haircut and grows in normally. You can wear a hat from day one if you'd prefer not to be visible during the early days." },
      { q: "When can I exercise again?", a: "Light activity (walking) on day two. Moderate cardio at one week. Heavy weights and contact sports at two to three weeks. Anything that risks impact or scratch to the recipient area waits four weeks." },
      { q: "What is 'the shed'?", a: "Around weeks 3–6, the transplanted hairs shed. This is normal and expected. The hair shaft falls out, but the follicle is alive and dormant. New hairs emerge around month four. Don't panic at the shed; it's part of the timeline." },
      { q: "When will I see the final result?", a: "Twelve months. Early growth around month four. Density builds steadily through months six to nine. Full mature result at month twelve. Photo follow-ups are scheduled at 1, 3, 6, and 12 months." },
    ],
  },
  {
    section: "Investment & Logistics",
    items: [
      { q: "What does the photo consultation cover?", a: "After you submit photos through the <a href=\"/contact/photo-consultation\">photo-consultation form</a>, Dr. Jones reviews personally and sends back a written assessment within 48 hours: candidacy (yes / no / wait), recommended technique (FUE / FUT / non-surgical), estimated graft count for your case, and a specific quote applicable to your case. The assessment is free and there's no obligation to book." },
      { q: "Do you accept insurance?", a: "Hair restoration for cosmetic indications is not covered by Canadian provincial insurance or most private plans. Insurance occasionally covers reconstruction following burn injury or surgical scarring; we can provide documentation if your case qualifies. See the <a href=\"/patients/insurance\">insurance page</a> for details." },
      { q: "What's included in the procedure?", a: "Your specific case quote includes everything: hairline-design consultation, surgery day, all consumables and post-op supplies, immediate-post-op review, and the full follow-up cadence at 1, 3, 6, and 12 months. There are no per-graft surprise charges or add-on fees on the day. The number you're quoted is the number you pay." },
      { q: "What about international patients? What should I expect?", a: "International patients receive the same written assessment and the same single-quoted-figure approach as local patients. The Canadian dollar typically gives US patients meaningful effective savings versus comparable senior-surgeon work in the US, and our partner hotels and travel arrangements are detailed on the <a href=\"/patients/travel-to-toronto\">Travel to Toronto page</a>." },
    ],
  },
  {
    section: "Travel & Logistics",
    items: [
      { q: "Where is the clinic?", a: "1495 Cornwall Rd, Suite 31, Oakville, ON L6J 0B2, operating from Oakville Plastic Surgery, our partner facility. 30 minutes from Pearson Airport, 30 minutes from downtown Toronto. Free parking on-site. See the <a href=\"/locations/oakville-flagship\">Oakville flagship page</a> for transit and driving details." },
      { q: "I'm flying in. How long should I stay?", a: "Three nights is standard: arrive day before surgery, surgery day, recovery day, fly home morning of day three. Five nights is recommended for international patients flying eight-plus hours, to allow a buffer day. Full breakdown on the <a href=\"/patients/travel-to-toronto\">Travel to Toronto page</a>." },
      { q: "Can I do follow-up visits remotely?", a: "Yes. Photo follow-ups at 1, 3, 6, and 12 months can be done by submitting photos through the patient portal. Dr. Jones reviews personally. In-person follow-up is welcome but not required, particularly for out-of-town patients." },
    ],
  },
];

const faqSchemaItems = faqs.flatMap((g) => g.items.map((i) => ({ question: i.q, answer: stripHtml(i.a) })));

export default function FAQPage() {
  return (
    <>
      <FAQSchema items={faqSchemaItems} />
      <PageHero
        backgroundImage="/faq/hero.jpg"
        backgroundPosition="center 30%"
        figureNum="Patients"
        figureLabel="✦"
        eyebrow="Frequently Asked Questions"
        headline="The questions"
        italicTail="patients actually ask."
        lead="Honest answers to the most-asked questions across the patient process: before surgery, the procedure itself, recovery, cost, and travel logistics. Reviewed personally by Dr. Jones."
        metaRight={<><>Reviewed by <strong>Dr. Robert Jones</strong></><br />Updated as questions evolve</>}
      />

      {faqs.map((group, gi) => (
        <section key={group.section} className={gi % 2 === 0 ? "section section--paper" : "section"}>
          <div className="container" style={{ maxWidth: "780px" }}>
            <div className="fs-chapter-mark">
              <span className="num">{["I", "II", "III", "IV", "V"][gi]}</span>
              <span>{group.section}</span>
              <span className="line" />
            </div>
            <h2 className="fs-chapter-title" style={{ marginBottom: "2.5rem" }}>{group.section}.</h2>

            <div style={{ display: "grid", gap: "2rem" }}>
              {group.items.map((item, i) => (
                <article key={i} style={{ paddingTop: "1.5rem", borderTop: "1px solid rgba(148, 115, 58, 0.18)" }}>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.25rem, 2vw, 1.5rem)", fontWeight: 500, lineHeight: 1.25, marginBottom: "0.875rem", color: gi % 2 === 0 ? "var(--th-text-on-light)" : "var(--th-text-on-dark)" }}>
                    {item.q}
                  </h3>
                  <p
                    style={{ fontSize: "1.0625rem", lineHeight: 1.7, color: gi % 2 === 0 ? "var(--th-text-on-light)" : "var(--th-text-on-dark)", maxWidth: "65ch" }}
                    dangerouslySetInnerHTML={{ __html: item.a }}
                  />
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="fs-closing">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="overline" style={{ marginBottom: "1.5rem" }}>Question not answered?</div>
          <p style={{ maxWidth: "52ch", margin: "0 auto 2rem", color: "var(--th-text-on-dark)", fontSize: "1.125rem", lineHeight: 1.7 }}>The fastest way to a specific answer is a photo consultation or a free Zoom. Both go directly to Dr. Jones, not a coordinator.</p>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center", marginTop: "2rem" }}>
            <Link href="/contact/photo-consultation" className="btn btn--primary">Send Your Photos <span className="arrow">→</span></Link>
            <Link href="/contact/book-consultation" className="btn btn--ghost">Book a Free Zoom <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
