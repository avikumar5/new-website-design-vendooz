"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitTextReveal from "../SplitTextReveal";
import { useTransitionContext } from "../TransitionProvider";

// Register GSAP plugins
if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

export default function ContactCTASection() {
    const { isTransitionComplete } = useTransitionContext();
    const sectionRef = useRef<HTMLElement>(null);
    const leftCtaRef = useRef<HTMLDivElement>(null);
    const rightCtaRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!isTransitionComplete) return;

        const section = sectionRef.current;
        if (!section) return;

        const setupScrollTriggers = () => {
            // Left CTA animation
            if (leftCtaRef.current) {
                gsap.fromTo(leftCtaRef.current,
                    { y: 40, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.8,
                        delay: 0.4,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: section,
                            start: "top 85%",
                            toggleActions: "play none none none"
                        }
                    }
                );
            }

            // Right CTA animation
            if (rightCtaRef.current) {
                gsap.fromTo(rightCtaRef.current,
                    { y: 40, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.8,
                        delay: 0.6,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: section,
                            start: "top 85%",
                            toggleActions: "play none none none"
                        }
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
        <section ref={sectionRef} className="w-full flex flex-col md:flex-row">
            {/* Left Section */}
            <div className="w-full md:w-1/2 bg-primary text-white flex flex-col items-start justify-center p-8 sm:p-12 xl:p-16 2xl:p-20 gap-6 xl:gap-8 2xl:gap-10">
                <SplitTextReveal
                    text="See the work we do."
                    className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl 2xl:text-7xl font-bold"
                    as="h2"
                    triggerOnScroll={true}
                    delay={1}
                    duration={0.8}
                    stagger={0.02}
                    ease="power3.out"
                />
                <SplitTextReveal
                    text="Explore the projects that showcase our commitment to the craft."
                    className="text-base md:text-lg xl:text-xl 2xl:text-2xl max-w-screen"
                    as="p"
                    triggerOnScroll={true}
                    delay={1}
                    duration={0.8}
                    stagger={0.02}
                    ease="power3.out"
                />
                <div ref={leftCtaRef} className="col-span-4 flex justify-end">
                    <Link
                        href="/contact"
                        className="cta-link group relative flex items-center gap-3 sm:gap-4 xl:gap-5 2xl:gap-6 px-5 sm:px-6 xl:px-7 2xl:px-9 py-2.5 sm:py-3 xl:py-3.5 2xl:py-4 rounded-full border border-gray-300 bg-white text-gray-900 text-sm sm:text-base xl:text-lg 2xl:text-xl font-medium transition-all duration-300 hover:bg-gray-100 select-none"
                    >
                        {/* Swapping text */}
                        <span className="relative h-5 sm:h-6 xl:h-7 2xl:h-8 overflow-hidden">
                            <span>
                                Check out our work
                            </span>
                        </span>

                        {/* Circle with growing dot */}
                        <div className="relative flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 xl:w-12 xl:h-12 2xl:w-14 2xl:h-14 rounded-full bg-primary overflow-hidden">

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

            {/* Right Section */}
            <div className="w-full md:w-1/2 bg-secondary text-gray-900 flex flex-col items-start justify-center p-8 sm:p-12 xl:p-16 2xl:p-20 gap-6 xl:gap-8 2xl:gap-10">
                <SplitTextReveal
                    text="Let's make it exceptional."
                    className="text-white text-3xl sm:text-4xl md:text-5xl xl:text-6xl 2xl:text-7xl font-bold"
                    as="h2"
                    triggerOnScroll={true}
                    delay={1}
                    duration={0.8}
                    stagger={0.02}
                    ease="power3.out"
                />
                <SplitTextReveal
                    text="Let's create something truly exceptional together."
                    className="text-white text-base md:text-lg xl:text-xl 2xl:text-2xl max-w-screen"
                    as="p"
                    triggerOnScroll={true}
                    delay={1}
                    duration={0.8}
                    stagger={0.02}
                    ease="power3.out"
                />
                <div ref={rightCtaRef}>
                    <Link
                        href="/contact"
                        className="cta-link group relative flex items-center gap-3 sm:gap-4 xl:gap-5 2xl:gap-6 px-5 sm:px-6 xl:px-7 2xl:px-9 py-2.5 sm:py-3 xl:py-3.5 2xl:py-4 rounded-full border border-gray-300 bg-white text-gray-900 text-sm sm:text-base xl:text-lg 2xl:text-xl font-medium transition-all duration-300 hover:bg-gray-100 select-none"
                    >
                        {/* Swapping text */}
                        <span className="relative h-5 sm:h-6 xl:h-7 2xl:h-8 overflow-hidden">
                            <span>
                                Let&apos;s work together
                            </span>
                        </span>

                        {/* Circle with growing dot */}
                        <div className="relative flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 xl:w-12 xl:h-12 2xl:w-14 2xl:h-14 rounded-full bg-primary overflow-hidden">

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
        </section>
    );
}