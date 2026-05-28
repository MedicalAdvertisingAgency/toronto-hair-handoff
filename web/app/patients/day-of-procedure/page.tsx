import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Day of Procedure",
  alternates: { canonical: "/patients/your-journey/stage-5-the-procedure" },
  robots: { index: false, follow: true },
};

// Same content as Stage 5 of the patient journey. Redirect rather than duplicate.
export default function DayOfProcedureRedirect() {
  redirect("/patients/your-journey/stage-5-the-procedure");
}
