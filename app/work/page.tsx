// app/work/page.tsx
import React from "react";
import Header from "../components/Header";
import Footer from "../components/landing_page/Footer";
import HeroWorkSection from "../components/work/HeroWorkSection";
import ContactWorkSection from "../components/work/ContactWorkSection";
import { staticWorkData } from "../lib/static_data";
import Header2 from "../components/header2";
import type { Metadata } from "next";
import { pageMetadata } from "../lib/site";

export const metadata: Metadata = pageMetadata("/work");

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
