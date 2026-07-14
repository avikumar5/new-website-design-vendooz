// app/work/page.tsx
import React from "react";
import Header from "../components/Header";
import Footer from "../components/landing_page/Footer";
import HeroWorkSection from "../components/work/HeroWorkSection";
import ContactWorkSection from "../components/work/ContactWorkSection";
import { getWorkPageData } from "../lib/work_payload";
import Header2 from "../components/header2";
export const revalidate = 60; // Revalidate every 60 seconds

export default async function WorkPage() {
  // Fetch data from Payload CMS
  const workData = await getWorkPageData();

  // Fallback if no data is available
  if (!workData) {
    return (
      <div className="  flex items-center justify-center bg-surface text-text">
        <p className="text-text-muted">
          Unable to load work page content. Please try again later.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-surface ">
      <Header />
      <Header2 textColor="white" logoFilter="brightness(10) contrast(200%)" />

      <HeroWorkSection data={workData} />
      <ContactWorkSection />
      <Footer />
    </div>
  );
}
