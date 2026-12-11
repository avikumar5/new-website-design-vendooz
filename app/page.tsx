import type { Metadata } from "next";
import HomePageClient from "./components/HomePageClient";
import { pageMetadata } from "./lib/seo.config";

export const metadata: Metadata = pageMetadata("/");

export default function Home() {
  return <HomePageClient />;
}
