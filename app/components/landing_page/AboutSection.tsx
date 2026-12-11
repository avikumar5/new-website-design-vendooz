"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitTextReveal from "../SplitTextReveal";

// Register ScrollTrigger (only on client)
if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export default function AboutSection() {
    const aboutSectionRef = useRef<HTMLDivElement>(null);


    useEffect(() => {
        const ctx = gsap.context(() => {
            // About Section Animations
            if (aboutSectionRef.current) {
                // Animate CTA button
                gsap.from(".about-cta", {
                    y: 80,
                    opacity: 0,
                    duration: 1,
                    ease: "power3.out",
                    delay: 0.8,
                    scrollTrigger: {
                        trigger: aboutSectionRef.current,
                        start: "top 85%",
                    },
                });
            }

        });

        return () => ctx.revert();
    }, []);

    return (
        <>
            {/* About Section */}
            <section
                ref={aboutSectionRef}
                className="relative w-full bg-surface flex items-center font-sans overflow-hidden"
            >
                {/* Vertical Lines - only on large screens */}
                <div className="absolute inset-0 z-0 hidden lg:block">
                    <div className="h-full w-full relative">
                        <div className="absolute left-1/3 w-px bg-border"
                            style={{ top: "calc(50% - 12rem)", height: "calc(50% + 30rem)" }} />
                        <div className="absolute left-2/3 w-px bg-border"
                            style={{ top: "calc(50% - 12rem)", height: "calc(50% + 30rem)" }} />
                    </div>
                </div>

                <div className="relative z-10 max-w-screen mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20 section-y w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 2xl:gap-16 items-center">
                        {/* Left Content */}
                        <div className="lg:col-span-8">
                            {/* Badge */}
                            <div className="relative flex items-center gap-3 xl:gap-4 2xl:gap-5 mb-8 sm:mb-12 xl:mb-14 2xl:mb-16">
                                <div className="w-3 h-3 xl:w-4 xl:h-4 2xl:w-5 2xl:h-5 rounded-full bg-primary" />
                                <SplitTextReveal
                                    text="Our installation zones"
                                    className="text-base sm:text-lg xl:text-xl 2xl:text-2xl text-text font-bold"
                                    triggerOnScroll={true}
                                />
                                <div className="hidden sm:block absolute left-60 xl:left-72 2xl:left-80 top-1/2 -translate-y-1/2 w-screen h-px bg-border -z-10"></div>
                            </div>

                            {/* Heading */}
                            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.5rem] xl:text-5xl 2xl:text-6xl font-semibold leading-snug sm:leading-tight text-text mb-6 sm:mb-8 xl:mb-10 2xl:mb-12">
                                <SplitTextReveal as="span"
                                    text="With extensive expertise in automated retail and vending machine setups, we create smart snack vending setups tailored to exceed your expectations."
                                    className="inline"
                                    triggerOnScroll={true}
                                />
                                <SplitTextReveal as="span"
                                    text=" Smart automated retail is at the heart of everything we do."
                                    className="text-primary font-semibold inline"
                                    triggerOnScroll={true}
                                />
                            </h2>
                        </div>

                        {/* CTA */}
                        <div className="lg:col-span-4 flex justify-start lg:justify-end mt-6 lg:mt-0">
                            <Link
                                href="/contact"
                                className="about-cta group relative flex items-center gap-3 sm:gap-4 xl:gap-5 2xl:gap-6 px-5 sm:px-6 xl:px-7 2xl:px-9 py-2.5 sm:py-3 xl:py-3.5 2xl:py-4 rounded-full border border-gray-700 bg-surface-2 text-text text-sm sm:text-base xl:text-lg 2xl:text-xl font-medium transition-all duration-300 hover:bg-surface"
                            >
                                <span>Get in touch</span>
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
        </>
    );
}