import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Candidacy Quiz",
  alternates: { canonical: "/hair-loss/am-i-a-candidate" },
  robots: { index: false, follow: true },
};

// Mega-menu links to /resources/candidacy-quiz; canonical content is at
// /hair-loss/am-i-a-candidate. Redirect to consolidate.
export default function CandidacyQuizRedirect() {
  redirect("/hair-loss/am-i-a-candidate");
}
