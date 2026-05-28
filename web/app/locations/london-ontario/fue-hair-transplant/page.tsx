import type { Metadata } from "next";
import { CityFuePage } from "@/components/page/CityFuePage";
import { CITIES, cityMetadata } from "@/lib/cityData";

const city = CITIES["london-ontario"];

export const metadata: Metadata = cityMetadata(city, "fue");

export default function Page() {
  return <CityFuePage city={city} />;
}