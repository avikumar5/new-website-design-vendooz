"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugins
if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

export default function ContactCTASection() {
    const leftTitleRef = useRef<HTMLHeadingElement>(null);
    const leftTextRef = useRef<HTMLParagraphElement>(null);
    const leftCtaRef = useRef<HTMLAnchorElement>(null);
    const rightTitleRef = useRef<HTMLHeadingElement>(null);
    const rightTextRef = useRef<HTMLParagraphElement>(null);
    const rightCtaRef = useRef<HTMLAnchorElement>(null);

    useEffect(() => {
        // Left section animations
        if (leftTitleRef.current) {
            gsap.from(leftTitleRef.current, {
                y: 80,
                opacity: 0,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: leftTitleRef.current,
                    start: "top 85%",
                    toggleActions: "play none none none"
                }
            });
        }

        if (leftTextRef.current) {
            gsap.from(leftTextRef.current, {
                y: 60,
                opacity: 0,
                duration: 0.8,
                delay: 0.1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: leftTextRef.current,
                    start: "top 85%",
                    toggleActions: "play none none none"
                }
            });
        }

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

        // Right section animations
        if (rightTitleRef.current) {
            gsap.from(rightTitleRef.current, {
                y: 80,
                opacity: 0,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: rightTitleRef.current,
                    start: "top 85%",
                    toggleActions: "play none none none"
                }
            });
        }

        if (rightTextRef.current) {
            gsap.from(rightTextRef.current, {
                y: 60,
                opacity: 0,
                duration: 0.8,
                delay: 0.1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: rightTextRef.current,
                    start: "top 85%",
                    toggleActions: "play none none none"
                }
            });
        }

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
            <div className="w-full md:w-1/2 bg-[#FAFAE4] text-white flex flex-col items-start justify-center p-8 sm:p-12 xl:p-16 2xl:p-20 gap-6 xl:gap-8 2xl:gap-10">
                <h2
                    ref={leftTitleRef}
                    className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl 2xl:text-7xl font-bold"
                >
                    See the work we do.
                </h2>
                <p
                    ref={leftTextRef}
                    className="text-base md:text-lg xl:text-xl 2xl:text-2xl max-w-screen"
                >
                    Explore the projects that showcase our
                    commitment to the craft.
                </p>
                <div className="col-span-4 flex justify-end">
                    <Link
                        ref={leftCtaRef}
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
                        <div className="relative flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 xl:w-12 xl:h-12 2xl:w-14 2xl:h-14 rounded-full bg-[#B13053] overflow-hidden">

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
            <div className="w-full md:w-1/2 bg-[#f5b800] text-gray-900 flex flex-col items-start justify-center p-8 sm:p-12 xl:p-16 2xl:p-20 gap-6 xl:gap-8 2xl:gap-10">
                <h2
                    ref={rightTitleRef}
                    className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl 2xl:text-7xl font-bold"
                >
                    Let&apos;s make it exceptional.
                </h2>
                <p
                    ref={rightTextRef}
                    className="text-base md:text-lg xl:text-xl 2xl:text-2xl max-w-screen"
                >
                    Let&apos;s create something truly exceptional together.
                </p>
                <Link
                    ref={rightCtaRef}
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
                    <div className="relative flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 xl:w-12 xl:h-12 2xl:w-14 2xl:h-14 rounded-full bg-[#B13053] overflow-hidden">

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
        </section>
    );
}