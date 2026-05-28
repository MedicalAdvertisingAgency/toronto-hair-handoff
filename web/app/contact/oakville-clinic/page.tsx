import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "The Oakville Clinic",
  // Tell crawlers the canonical version of this content lives at the destination.
  alternates: { canonical: "/locations/oakville-flagship" },
  robots: { index: false, follow: true },
};

export default function OakvilleContactRedirect() {
  redirect("/locations/oakville-flagship");
}
