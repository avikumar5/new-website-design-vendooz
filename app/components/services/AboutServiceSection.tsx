// components/services/AboutServiceSection.tsx
"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitTextReveal from "../SplitTextReveal";
import { useTransitionContext } from "../TransitionProvider";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface AboutServiceSectionProps {
  mainParagraph: string;
}

export default function AboutServiceSection({
  mainParagraph,
}: AboutServiceSectionProps) {
  const { isTransitionComplete } = useTransitionContext();
  const aboutSectionRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isTransitionComplete) return;

    const section = aboutSectionRef.current;
    if (!section) return;

    const setupScrollTriggers = () => {
      if (ctaRef.current) {
        gsap.fromTo(ctaRef.current,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 70%",
              toggleActions: "play none none none"
            },
          }
        );
      }
      ScrollTrigger.refresh();
    };

    const timeoutId = setTimeout(setupScrollTriggers, 100);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [isTransitionComplete]);

  return (
    <section
      ref={aboutSectionRef}
      className="relative w-full bg-surface flex items-center font-sans overflow-hidden"
    >
      <div className="relative z-10 max-w-screen mx-auto px-4 sm:px-6 md:px-8 lg:px-12 2xl:px-16 3xl:px-20 py-12 md:py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 2xl:gap-12 3xl:gap-16 items-center">
          <div className="lg:col-span-8">
            {isTransitionComplete && (
              <SplitTextReveal
                text={mainParagraph}
                className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.5rem] 2xl:text-5xl 3xl:text-6xl 4xl:text-7xl font-semibold leading-snug sm:leading-tight text-secondary mb-6 sm:mb-8 2xl:mb-10 3xl:mb-12"
                as="h2"
                triggerOnScroll={true}
                delay={1}
                duration={0.8}
                stagger={0.02}
                ease="power3.out"
              />
            )}
          </div>

          <div ref={ctaRef} className="lg:col-span-4 flex justify-start lg:justify-end mt-6 lg:mt-0">
            <Link
              href="/contact"
              className="about-cta group relative flex items-center gap-3 sm:gap-4 xl:gap-5 2xl:gap-6 px-5 sm:px-6 xl:px-7 2xl:px-9 py-2.5 sm:py-3 xl:py-3.5 2xl:py-4 rounded-full border border-gray-700 bg-surface-2 text-text text-sm sm:text-base xl:text-lg 2xl:text-xl font-medium transition-all duration-300 hover:bg-surface"
            >
              <span>Start Now</span>
              <div className="relative flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 xl:w-12 xl:h-12 2xl:w-14 2xl:h-14 rounded-full bg-surface group-hover:bg-surface-2 transition-colors duration-300 overflow-hidden">
                {/* Arrow Icons */}
                <svg
                  className="absolute left-1/2 -translate-x-1/2 opacity-100 group-hover:opacity-0 transition-all duration-300 w-5 h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7"
                  viewBox="0 0 24 24" fill="none"
                >
                  <path d="M4 12H20M20 12L14 6M20 12L14 18"
                    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <svg
                  className="absolute left-full opacity-0 group-hover:left-1/2 group-hover:opacity-100 -translate-x-1/2 transition-all duration-300 w-5 h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7"
                  viewBox="0 0 24 24" fill="none"
                >
                  <path d="M4 12H20M20 12L14 6M20 12L14 18"
                    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
