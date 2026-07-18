"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitTextReveal from "../SplitTextReveal";

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ServicesCTASection() {
  const leftCtaRef = useRef<HTMLAnchorElement>(null);
  const rightCtaRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    // Left CTA animation
    if (leftCtaRef.current) {
      gsap.from(leftCtaRef.current, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: leftCtaRef.current,
          start: "top 85%",
          toggleActions: "play none none none"
        }
      });
    }

    // Right CTA animation
    if (rightCtaRef.current) {
      gsap.from(rightCtaRef.current, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: rightCtaRef.current,
          start: "top 85%",
          toggleActions: "play none none none"
        }
      });
    }
  }, []);

  return (
    <section className="w-full flex flex-col md:flex-row">
      {/* Left Section */}
      <div className="w-full md:w-1/2 bg-primary text-white flex flex-col items-start justify-center p-12 2xl:p-16 3xl:p-24 gap-6 2xl:gap-8 3xl:gap-12">
        <SplitTextReveal
          text="Explore our services"
          className="text-4xl md:text-5xl 2xl:text-6xl 3xl:text-7xl 4xl:text-8xl font-bold"
          as="h2"
          triggerOnScroll={true}
          delay={1}
          duration={0.8}
          stagger={0.02}
          ease="power3.out"
        />
        <SplitTextReveal
          text="Explore the full range of smart retail and automated vending services."
          className="text-base md:text-lg 2xl:text-xl 3xl:text-2xl 4xl:text-3xl max-w-screen-lg"
          as="p"
          triggerOnScroll={true}
          delay={1}
          duration={0.8}
          stagger={0.02}
          ease="power3.out"
        />
        <div className="col-span-4 flex justify-end">
          <Link
            ref={leftCtaRef}
            href="/contact"
            className="cta-link group relative flex items-center gap-4 px-6 py-3 2xl:px-8 2xl:py-4 3xl:px-10 3xl:py-5 rounded-full border border-gray-300 bg-white text-gray-900 text-base 2xl:text-lg 3xl:text-xl font-medium transition-all duration-300 hover:bg-gray-100 select-none"
          >
            {/* Swapping text */}
            <span className="relative h-6 2xl:h-7 3xl:h-8 overflow-hidden">
              <span >
                See our services
              </span>
            </span>

            {/* Circle with growing dot */}
            <div className="relative flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 2xl:w-12 2xl:h-12 3xl:w-14 3xl:h-14 rounded-full bg-primary overflow-hidden">
              <svg
                className="absolute left-1/2 -translate-x-1/2 opacity-100 group-hover:opacity-0 transition-all duration-300"
                width="20" height="20" viewBox="0 0 24 24" fill="none"
              >
                <path d="M4 12H20M20 12L14 6M20 12L14 18"
                  stroke="#fff" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <svg
                className="absolute left-full opacity-0 group-hover:left-1/2 group-hover:opacity-100 -translate-x-1/2 transition-all duration-300"
                width="20" height="20" viewBox="0 0 24 24" fill="none"
              >
                <path d="M4 12H20M20 12L14 6M20 12L14 18"
                  stroke="#fff" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </Link>
        </div>
      </div>

      {/* Right Section */}
      <div className="w-full md:w-1/2 bg-secondary text-bg flex flex-col items-start justify-center p-12 2xl:p-16 3xl:p-24 gap-6 2xl:gap-8 3xl:gap-12">
        <SplitTextReveal
          text="Ready to start?"
          className="text-4xl md:text-5xl 2xl:text-6xl 3xl:text-7xl 4xl:text-8xl font-bold"
          as="h2"
          triggerOnScroll={true}
          delay={1}
          duration={0.8}
          stagger={0.02}
          ease="power3.out"
        />
        <SplitTextReveal
          text="Let's work together to design and build the ultimate smart market for your space."
          className="text-base md:text-lg 2xl:text-xl 3xl:text-2xl 4xl:text-3xl max-w-screen"
          as="p"
          triggerOnScroll={true}
          delay={1}
          duration={0.8}
          stagger={0.02}
          ease="power3.out"
        />
        <Link
          ref={rightCtaRef}
          href="/contact"
          className="cta-link group relative flex items-center gap-4 px-6 py-3 2xl:px-8 2xl:py-4 3xl:px-10 3xl:py-5 rounded-full border border-gray-300 bg-white text-gray-900 text-base 2xl:text-lg 3xl:text-xl font-medium transition-all duration-300 hover:bg-gray-100 select-none"
        >
          {/* Swapping text */}
          <span className="relative h-6 2xl:h-7 3xl:h-8 overflow-hidden">
            <span >
              Work With Us
            </span>
          </span>

          {/* Circle with growing dot */}
          <div className="relative flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 2xl:w-12 2xl:h-12 3xl:w-14 3xl:h-14 rounded-full bg-primary  overflow-hidden">
            <svg
              className="absolute left-1/2 -translate-x-1/2 opacity-100 group-hover:opacity-0 transition-all duration-300"
              width="20" height="20" viewBox="0 0 24 24" fill="none"
            >
              <path d="M4 12H20M20 12L14 6M20 12L14 18"
                stroke="#fff" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <svg
              className="absolute left-full opacity-0 group-hover:left-1/2 group-hover:opacity-100 -translate-x-1/2 transition-all duration-300"
              width="20" height="20" viewBox="0 0 24 24" fill="none"
            >
              <path d="M4 12H20M20 12L14 6M20 12L14 18"
                stroke="#fff" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </Link>
      </div>
    </section>
  );
}