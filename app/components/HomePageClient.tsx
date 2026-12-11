"use client";
import { useEffect } from "react";
import HeroSection from "./landing_page/HeroSection";
import AboutSection from "./landing_page/AboutSection";
import Projects from "./landing_page/projects";
import TeamSection from "./landing_page/team";
import ContactSection from "./landing_page/contactSection";
import PerksSection from "./landing_page/PerksSection";
import Footer from "./landing_page/Footer";
import FaqSection from "./FaqSection";
import { faqs } from "../lib/faqs";
import Header2 from "./header2";
import { useTransitionContext } from "./TransitionProvider";
import Header from "./Header";

export default function HomePageClient() {
  const { isTransitionComplete } = useTransitionContext();

  useEffect(() => {
    // Scroll to top on component mount (page load/refresh)
    window.scrollTo(0, 0);

    // Optional: Disable browser's scroll restoration
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
  }, []);

  return (
    <main className="overflow-hidden">
      <Header />
      <div className="relative">
        {isTransitionComplete && (
          <div className="absolute top-0 left-0 right-0 z-50">
            <Header2
              textColor="white"
              logoFilter="brightness(10) contrast(200%)"
            />
          </div>
        )}
        <HeroSection />
      </div>
      <AboutSection />
      <Projects />
      <PerksSection />
      <TeamSection />
      <FaqSection items={faqs.home} />
      <ContactSection />
      <Footer />
    </main>
  );
}
