import type { Metadata } from "next";
import HomePageClient from "./components/HomePageClient";
import { createPageMetadata } from "./lib/seo.config";

export const metadata: Metadata = createPageMetadata({
  title: "Vendooz | Smart Vending Machine & Automated Retail Solutions",
  description:
    "Transform your office, hospitality, or campus space with custom automated vending machines, micro-markets, and smart coffee breakroom solutions in Ahmedabad, India.",
  path: "/",
});

export default function Home() {
  return <HomePageClient />;
}
