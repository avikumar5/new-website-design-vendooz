"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Image from "next/image";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitTextReveal from "../SplitTextReveal";

// Register ScrollTrigger (only on client)
if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export default function AboutSection() {
    const aboutSectionRef = useRef<HTMLDivElement>(null);
    const servicesSectionRef = useRef<HTMLDivElement>(null);

    const [activeCol, setActiveCol] = useState<number | null>(null);
    const [prevActiveCol, setPrevActiveCol] = useState<number | null>(null);

    const handleColumnMouseEnter = (index: number) => {
        setPrevActiveCol(activeCol);
        setActiveCol(index);
    };

    const handleMouseLeaveSection = () => {
        setPrevActiveCol(activeCol);
        setActiveCol(null);
    };

    // Parallax mouse-direction hover slide animation for columns
    useEffect(() => {
        if (typeof window === "undefined" || window.innerWidth < 1024) return;

        const images = document.querySelectorAll(".service-image-container");
        if (images.length === 0) return;

        if (activeCol !== null) {
            let enterFrom = "100%";
            let exitTo = "-100%";

            if (prevActiveCol !== null) {
                if (activeCol > prevActiveCol) {
                    // Moving Left to Right:
                    // Previous active image slides out to the right (exitTo: "100%")
                    // New active image slides in from the left (enterFrom: "-100%")
                    enterFrom = "-100%";
                    exitTo = "100%";
                } else if (activeCol < prevActiveCol) {
                    // Moving Right to Left:
                    // Previous active image slides out to the left (exitTo: "-100%")
                    // New active image slides in from the right (enterFrom: "100%")
                    enterFrom = "100%";
                    exitTo = "-100%";
                }
            } else {
                // First entry - slide in from the right
                enterFrom = "100%";
            }

            images.forEach((img, i) => {
                const imgElement = img.querySelector("img");
                if (!imgElement) return;

                if (i === activeCol) {
                    gsap.fromTo(
                        imgElement,
                        { x: enterFrom },
                        { x: "0%", duration: 0.6, ease: "power2.out" }
                    );
                } else if (i === prevActiveCol) {
                    gsap.to(imgElement, {
                        x: exitTo,
                        duration: 0.6,
                        ease: "power2.out",
                    });
                } else {
                    // Instantly place other images outside boundaries
                    gsap.set(imgElement, { x: i < activeCol ? "-100%" : "100%" });
                }
            });
        } else {
            // Mouse leaves columns
            images.forEach((img, i) => {
                const imgElement = img.querySelector("img");
                if (!imgElement) return;

                if (i === prevActiveCol) {
                    // Slide the last active image out to the right
                    gsap.to(imgElement, {
                        x: "100%",
                        duration: 0.4,
                        ease: "power2.out",
                    });
                } else {
                    gsap.set(imgElement, { x: "100%" });
                }
            });
        }
    }, [activeCol, prevActiveCol]);

    // Cleanup animations on viewport resize back to mobile
    useEffect(() => {
        const handleResize = () => {
            const images = document.querySelectorAll(".service-image");
            if (window.innerWidth < 1024) {
                images.forEach((img) => {
                    gsap.set(img, { clearProps: "all" });
                });
            }
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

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
                        start: "top 70%",
                    },
                });
            }

            // Services Section Animations
            if (servicesSectionRef.current) {
                // Column 1 animations
                gsap.from(".service-col-1", {
                    y: 80,
                    opacity: 0,
                    duration: 1,
                    delay: 0.2,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: ".service-col-1",
                        start: "top 85%",
                    },
                });

                // Column 2 animations
                gsap.from(".service-col-2", {
                    y: 80,
                    opacity: 0,
                    duration: 1,
                    delay: 0.4,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: ".service-col-2",
                        start: "top 85%",
                    },
                });

                // Column 3 animations
                gsap.from(".service-col-3", {
                    y: 80,
                    opacity: 0,
                    duration: 1,
                    delay: 0.6,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: ".service-col-3",
                        start: "top 85%",
                    },
                });

                // Animate service numbers
                gsap.from(".service-number", {
                    scale: 0,
                    opacity: 0,
                    duration: 0.8,
                    ease: "back.out(1.7)",
                    stagger: 0.2,
                    scrollTrigger: {
                        trigger: servicesSectionRef.current,
                        start: "top 70%",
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

                <div className="relative z-10 max-w-screen mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20 py-12 md:py-20 w-full">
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
                                    delay={1}
                                    duration={0.8}
                                    stagger={0.02}
                                    ease="power3.out"
                                />
                                <div className="hidden sm:block absolute left-60 xl:left-72 2xl:left-80 top-1/2 -translate-y-1/2 w-screen h-px bg-border -z-10"></div>
                            </div>

                            {/* Heading */}
                            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.5rem] xl:text-5xl 2xl:text-6xl font-semibold leading-snug sm:leading-tight text-text mb-6 sm:mb-8 xl:mb-10 2xl:mb-12">
                                <SplitTextReveal as="span"
                                    text="With extensive expertise in automated retail and vending machine setups, we create smart hydration, snack, and micro-market hubs tailored to exceed your expectations."
                                    className="inline"
                                    triggerOnScroll={true}
                                    delay={1}
                                    duration={0.8}
                                    stagger={0.02}
                                    ease="power3.out"
                                />
                                <SplitTextReveal as="span"
                                    text=" Smart automated retail is at the heart of everything we do."
                                    className="text-primary font-semibold inline"
                                    triggerOnScroll={true}
                                    delay={1}
                                    duration={0.8}
                                    stagger={0.02}
                                    ease="power3.out"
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

            {/* Services Section */}
            <section
                ref={servicesSectionRef}
                className="relative w-full bg-surface font-sans"
            >
                {/* Vertical Lines */}
                <div className="absolute inset-0 z-0 hidden lg:block">
                    <div className="h-full w-full relative">
                        <div className="absolute left-1/3 top-0 w-px bg-border" style={{ height: "91%" }} />
                        <div className="absolute left-2/3 top-0 w-px bg-border" style={{ height: "91%" }} />
                    </div>
                </div>

                <div className="relative z-10 w-full">
                    <div
                        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0"
                        onMouseLeave={handleMouseLeaveSection}
                    >
                        {/* Column 1 */}
                        <div
                            className="service-col-1 col-span-12 lg:col-span-4 flex flex-col h-full group cursor-pointer"
                            onMouseEnter={() => handleColumnMouseEnter(0)}
                        >
                            <div className="px-4 sm:px-6 lg:px-12 xl:px-14 2xl:px-16 py-8 flex-grow">
                                <span className="service-number text-primary text-4xl sm:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-light">01</span>
                                <SplitTextReveal
                                    text="Office Breakrooms & Pantries"
                                    className="text-2xl sm:text-3xl xl:text-4xl 2xl:text-5xl font-semibold text-text mb-6 sm:mb-8 xl:mb-10 2xl:mb-12 leading-snug sm:leading-tight"
                                    as="h3"
                                    triggerOnScroll={true}
                                    stagger={0.01}
                                />
                                <div className="space-y-2 xl:space-y-3 text-text-muted text-sm sm:text-base xl:text-lg 2xl:text-xl leading-relaxed mb-8 sm:mb-12 xl:mb-14 2xl:mb-16">
                                    <SplitTextReveal
                                        text="Premium coffee brewers and high-capacity snack options tailored to office sizes..."
                                        as="p"
                                        triggerOnScroll={true}
                                        delay={0.1}
                                        stagger={0.005}
                                    />
                                </div>
                            </div>
                            <div className="service-image-container w-full flex-1 min-h-[200px] sm:min-h-[250px] lg:min-h-[300px] xl:min-h-[350px] 2xl:min-h-[400px] relative overflow-hidden">
                                <Image src="/Residential.avif" alt="Residential" fill className="service-image object-cover opacity-100 lg:translate-x-full" />
                            </div>
                        </div>

                        {/* Column 2 */}
                        <div
                            className="service-col-2 col-span-12 lg:col-span-4 flex flex-col h-full group cursor-pointer"
                            onMouseEnter={() => handleColumnMouseEnter(1)}
                        >
                            <div className="px-4 sm:px-6 lg:px-12 xl:px-14 2xl:px-16 py-8 flex-grow">
                                <span className="service-number text-primary text-4xl sm:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-light">02</span>
                                <SplitTextReveal
                                    text="Transit Hubs & High-Traffic Zones"
                                    className="text-2xl sm:text-3xl xl:text-4xl 2xl:text-5xl font-semibold text-text mb-6 sm:mb-8 xl:mb-10 2xl:mb-12 leading-snug sm:leading-tight"
                                    as="h3"
                                    triggerOnScroll={true}
                                    stagger={0.01}
                                />
                                <div className="space-y-2 xl:space-y-3 text-text-muted text-sm sm:text-base xl:text-lg 2xl:text-xl leading-relaxed mb-8 sm:mb-12 xl:mb-14 2xl:mb-16">
                                    <SplitTextReveal
                                        text="Rugged cashless vending networks designed for long-lasting public reliability..."
                                        as="p"
                                        triggerOnScroll={true}
                                        delay={0.1}
                                        stagger={0.005}
                                    />
                                </div>
                            </div>
                            <div className="service-image-container w-full flex-1 min-h-[200px] sm:min-h-[250px] lg:min-h-[300px] xl:min-h-[350px] 2xl:min-h-[400px] relative overflow-hidden">
                                <Image src="/Professional.avif" alt="Professional" fill className="service-image object-cover opacity-100 lg:translate-x-full" />
                            </div>
                        </div>

                        {/* Column 3 */}
                        <div
                            className="service-col-3 col-span-12 lg:col-span-4 flex flex-col h-full group cursor-pointer"
                            onMouseEnter={() => handleColumnMouseEnter(2)}
                        >
                            <div className="px-4 sm:px-6 lg:px-12 xl:px-14 2xl:px-16 py-8 flex-grow">
                                <span className="service-number text-primary text-4xl sm:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-light">03</span>
                                <SplitTextReveal
                                    text="Colleges & Campus Kiosks"
                                    className="text-2xl sm:text-3xl xl:text-4xl 2xl:text-5xl font-semibold text-text mb-6 sm:mb-8 xl:mb-10 2xl:mb-12 leading-snug sm:leading-tight"
                                    as="h3"
                                    triggerOnScroll={true}
                                    stagger={0.01}
                                />
                                <div className="space-y-2 xl:space-y-3 text-text-muted text-sm sm:text-base xl:text-lg 2xl:text-xl leading-relaxed mb-8 sm:mb-12 xl:mb-14 2xl:mb-16">
                                    <SplitTextReveal
                                        text="Subsidized snack plans and touchless automated hydration points for campus life..."
                                        as="p"
                                        triggerOnScroll={true}
                                        delay={0.1}
                                        stagger={0.005}
                                    />
                                </div>
                            </div>
                            <div className="service-image-container w-full flex-1 min-h-[200px] sm:min-h-[250px] lg:min-h-[300px] xl:min-h-[350px] 2xl:min-h-[400px] relative overflow-hidden">
                                <Image src="/Wellness.avif" alt="Hospitality" fill className="service-image object-cover opacity-100 lg:translate-x-full" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Services Badge */}
                <div className="relative hidden lg:flex items-center gap-3 xl:gap-4 2xl:gap-5 px-4 sm:px-6 lg:px-12 xl:px-16 2xl:px-20 py-4 sm:py-6 xl:py-8 2xl:py-10">
                    <div className="w-3 h-3 xl:w-4 xl:h-4 2xl:w-5 2xl:h-5 rounded-full bg-primary" />
                    <SplitTextReveal
                        text="Services"
                        className="text-base sm:text-lg xl:text-xl 2xl:text-2xl text-text font-bold"
                        as="span"
                        triggerOnScroll={true}
                    />
                    <div className="flex-1 h-px bg-border ml-6 xl:ml-8 2xl:ml-10 max-w-[1000px] hidden sm:block"></div>
                </div>
            </section>
        </>
    );
}