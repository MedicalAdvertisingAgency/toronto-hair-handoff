import type { Metadata } from "next";
import { CityCandidacyPage } from "@/components/page/CityCandidacyPage";
import { CITIES, cityMetadata } from "@/lib/cityData";

const city = CITIES["london-ontario"];

export const metadata: Metadata = cityMetadata(city, "candidacy");

export default function Page() {
  return <CityCandidacyPage city={city} />;
}