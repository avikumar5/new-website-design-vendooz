import React from "react";
import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/landing_page/Footer";
import HeroWorkSection from "../components/work/HeroWorkSection";
import ContactWorkSection from "../components/work/ContactWorkSection";
import { staticWorkData } from "../lib/static_data";
import Header2 from "../components/header2";
import { createPageMetadata } from "../lib/seo.config";

export const metadata: Metadata = createPageMetadata({
  title: "Installation Portfolio & Case Studies | Vendooz",
  description: "Explore Vendooz's portfolio of custom smart vending machine installations, micro-market setups, and corporate coffee breakrooms.",
  path: "/work",
});

export default async function WorkPage() {
  const workData = staticWorkData;

  return (
    <div className="bg-surface pt-16 lg:pt-0">
      <Header />
      <Header2 />

      <HeroWorkSection data={workData} />
      <ContactWorkSection />
      <Footer />
    </div>
  );
}
