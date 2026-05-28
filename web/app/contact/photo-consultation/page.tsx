import type { Metadata } from "next";
import { PageHero } from "@/components/page/PageHero";
import { ConsultationSection } from "@/components/homepage/ConsultationSection";
import { JotformEmbed } from "@/components/page/JotformEmbed";

export const metadata: Metadata = {
  title: { absolute: "Free Hair Transplant Photo Consultation Toronto | Dr. Robert Jones Reviews in 48 Hours" },
  description:
    "Free photo consultation for hair transplant in Toronto. Submit photos, Dr. Robert Jones reviews personally and returns a written assessment within 48 hours. No obligation.",
  alternates: { canonical: "/contact/photo-consultation" },
  openGraph: {
    title: "Photo Consultation: Free 48-Hour Written Assessment by Dr. Robert Jones",
    description:
      "Five photos and optional selfie video. Personally reviewed by Dr. Jones. Written assessment within 48 hours.",
    url: "/contact/photo-consultation",
    type: "article",
  },
};

export default function PhotoConsultationPage() {
  return (
    <>
      <PageHero
        backgroundImage="/photo-consult/hero.jpg"
        backgroundPosition="center 30%"
        figureNum="Photo Consultation"
        figureLabel="✦"
        eyebrow="Personally reviewed by Dr. Jones"
        headline="Five photos."
        italicTail="Eight minutes."
        lead="The fastest way from &ldquo;I&rsquo;m thinking about this&rdquo; to &ldquo;I have a written plan from a senior surgeon.&rdquo; Submit five photos and a few details. Dr. Jones reviews personally and sends back a written assessment within 48 hours."
        metaRight={<><>Reviewed by <strong>Dr. Robert Jones</strong></><br />Written assessment <strong>within 48 hours</strong></>}
      />

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">OPENING</span><span>What you'll get back</span><span className="line" /></div>
          <h2 className="fs-chapter-title">A real assessment. <em>In writing.</em></h2>
          <div className="fs-editorial">
            <p>The submitted form goes directly to Dr. Jones, not to a coordinator, not to a sales team, not to an automated triage tool. He reviews each case personally and sends back a written assessment within 48 hours covering:</p>
            <p><strong>Candidacy.</strong> Yes, no, or wait. If &ldquo;wait&rdquo;, you&rsquo;ll be told why and when to revisit. If &ldquo;no&rdquo;, you&rsquo;ll be pointed at the right next step (medical therapy, dermatology, scalp micropigmentation, or just continued observation).</p>
            <p><strong>Recommended technique.</strong> FUE, FUT, body hair transplant, repair, or non-surgical. Sometimes a combination. The recommendation is based on your specific case, not what books a surgery slot.</p>
            <p><strong>Estimated graft count.</strong> A range based on what you&rsquo;ve sent. Refined further at your Zoom or in-person consultation.</p>
            <p><strong>What the result would look like.</strong> Realistic outcome description: what to expect at month four, month twelve, and beyond. No before-and-after photos of unrelated patients.</p>
            <p>What it does not include: pricing pressure, time-limited offers, or a follow-up sequence designed to convert you. There&rsquo;s no follow-up unless you ask for one.</p>
          </div>
        </div>
      </section>

      {/* The actual form */}
      <PhotoConsultationForm />

      <section className="section">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="fs-chapter-mark"><span className="num">CHAPTER I</span><span>How to Take Good Photos</span><span className="line" /></div>
          <h2 className="fs-chapter-title">Five frames. <em>Natural light.</em></h2>
          <div className="fs-editorial">
            <p><strong>1. Front view.</strong> Standing facing the camera, looking straight ahead. Hair styled the way you usually wear it. Natural daylight (window light or outside, not a bathroom mirror).</p>
            <p><strong>2. Top-down view.</strong> Camera held above your head pointing down. Capture the full crown and any thinning. Easiest with someone else holding the phone.</p>
            <p><strong>3. Left profile.</strong> Side view of the left half of your head. Capture the temple, hairline, and side donor area.</p>
            <p><strong>4. Right profile.</strong> Same as left, on the right.</p>
            <p><strong>5. Back of head.</strong> The donor area at the back. Critical for assessing donor density and surgical candidacy. Have someone else take this one.</p>
            <p><em>No hat. Hair dry. Natural daylight. Hair styled normally (not freshly washed and slicked back).</em> Rough-and-ready photos with good lighting are better than studio-quality photos in bathroom fluorescent.</p>
          </div>
        </div>
      </section>

    </>
  );
}

/**
 * Photo consultation form. Uses Jotform iframe when configured
 * (NEXT_PUBLIC_JOTFORM_PHOTO_FORM_ID), otherwise falls back to the
 * homepage's custom-styled form. Once you create the Jotform with file-upload
 * fields and add the form ID to .env.local, the iframe takes over automatically.
 */
function PhotoConsultationForm() {
  const formId = process.env.NEXT_PUBLIC_JOTFORM_PHOTO_FORM_ID;
  if (formId && formId.trim().length > 0) {
    return (
      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "880px" }}>
          <div className="fs-chapter-mark"><span className="num">FORM</span><span>Submit your photos</span><span className="line" /></div>
          <h2 className="fs-chapter-title" style={{ marginBottom: "2.5rem" }}>Five frames. <em>Eight minutes.</em></h2>
          <JotformEmbed formId={formId} />
        </div>
      </section>
    );
  }
  return <ConsultationSection />;
}
