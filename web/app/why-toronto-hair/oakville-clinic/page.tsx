import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "The Oakville Clinic",
  alternates: { canonical: "/locations/oakville-flagship" },
  robots: { index: false, follow: true },
};

// Mega-menu links to /why-toronto-hair/oakville-clinic; the canonical clinic
// page lives under /locations/oakville-flagship. Redirect to the canonical URL
// so the menu link doesn't 404 and the SEO juice consolidates on one page.
export default function OakvilleClinicRedirect() {
  redirect("/locations/oakville-flagship");
}
