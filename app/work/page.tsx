// app/work/page.tsx
import React from "react";
import Header from "../components/Header";
import Footer from "../components/landing_page/Footer";
import HeroWorkSection from "../components/work/HeroWorkSection";
import ContactWorkSection from "../components/work/ContactWorkSection";
import { staticWorkData } from "../lib/static_data";
import Header2 from "../components/header2";

export default async function WorkPage() {
  const workData = staticWorkData;

  return (
    <div className="bg-surface pt-16 lg:pt-0">
      <Header />
      <Header2 textColor="white" logoFilter="brightness(10) contrast(200%)" />

      <HeroWorkSection data={workData} />
      <ContactWorkSection />
      <Footer />
    </div>
  );
}
