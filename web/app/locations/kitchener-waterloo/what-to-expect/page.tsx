import type { Metadata } from "next";
import { CityJourneyPage } from "@/components/page/CityJourneyPage";
import { CITIES, cityMetadata } from "@/lib/cityData";

const city = CITIES["kitchener-waterloo"];

export const metadata: Metadata = cityMetadata(city, "journey");

export default function Page() {
  return <CityJourneyPage city={city} />;
}