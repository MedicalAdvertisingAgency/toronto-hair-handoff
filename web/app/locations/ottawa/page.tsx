import type { Metadata } from "next";
import { CityClusterHub } from "@/components/page/CityClusterHub";
import { CITIES, cityMetadata } from "@/lib/cityData";

const city = CITIES["ottawa"];

export const metadata: Metadata = cityMetadata(city, "hub");

export default function Page() {
  return <CityClusterHub city={city} />;
}