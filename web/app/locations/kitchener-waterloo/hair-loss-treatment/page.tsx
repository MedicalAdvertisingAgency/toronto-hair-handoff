import type { Metadata } from "next";
import { CityTreatmentPage } from "@/components/page/CityTreatmentPage";
import { CITIES, cityMetadata } from "@/lib/cityData";

const city = CITIES["kitchener-waterloo"];

export const metadata: Metadata = cityMetadata(city, "treatment");

export default function Page() {
  return <CityTreatmentPage city={city} />;
}