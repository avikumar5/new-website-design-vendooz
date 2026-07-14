"use client";
import { useEffect } from "react";
import HeroSection from "./components/landing_page/HeroSection";
import AboutSection from "./components/landing_page/AboutSection";
import Services from "./components/landing_page/service";
import Projects from "./components/landing_page/projects";
import TeamSection from "./components/landing_page/team";
import ContactSection from "./components/landing_page/contactSection";
import PerksSection from "./components/landing_page/PerksSection";
import Footer from "./components/landing_page/Footer";
import Header2 from "./components/header2";
import { useTransitionContext } from "./components/TransitionProvider";
import Header from "./components/Header";

export default function Home() {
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
      <Services />
      <Projects />
      <PerksSection />
      <TeamSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
