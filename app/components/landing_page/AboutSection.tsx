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

    // All hover-slide images, scoped to the services section (not the whole document)
    const getServiceImages = () =>
        Array.from(
            servicesSectionRef.current?.querySelectorAll<HTMLImageElement>(".service-image") ?? []
        );

    // Parallax mouse-direction hover slide animation for columns
    useEffect(() => {
        if (window.innerWidth < 1024) return;

        const images = getServiceImages();
        if (images.length === 0) return;

        // Stop any in-flight slides so fast mouse moves don't leave tweens fighting
        gsap.killTweensOf(images);

        if (activeCol !== null) {
            // Moving left→right: new image enters from the left, old one exits right.
            // Moving right→left (or first entry): enter from the right, exit left.
            const movingRight = prevActiveCol !== null && activeCol > prevActiveCol;
            const enterFrom = movingRight ? "-100%" : "100%";
            const exitTo = movingRight ? "100%" : "-100%";

            images.forEach((img, i) => {
                if (i === activeCol) {
                    gsap.fromTo(img, { x: enterFrom }, { x: "0%", duration: 0.6, ease: "power3.out" });
                } else if (i === prevActiveCol) {
                    gsap.to(img, { x: exitTo, duration: 0.6, ease: "power3.out" });
                } else {
                    // Instantly park the other images outside the frame
                    gsap.set(img, { x: i < activeCol ? "-100%" : "100%" });
                }
            });
        } else {
            // Mouse left the columns: slide the last active image out to the right
            images.forEach((img, i) => {
                if (i === prevActiveCol) {
                    gsap.to(img, { x: "100%", duration: 0.4, ease: "power3.out" });
                } else {
                    gsap.set(img, { x: "100%" });
                }
            });
        }
    }, [activeCol, prevActiveCol]);

    // Reset hover transforms on resize back to mobile, and kill tweens on unmount
    useEffect(() => {
        // captured on mount: the ref may already be detached when the cleanup runs
        const images = getServiceImages();

        const handleResize = () => {
            if (window.innerWidth >= 1024) return;
            gsap.killTweensOf(images);
            // only clear the transform: next/image `fill` relies on its own inline styles
            gsap.set(images, { clearProps: "transform" });
        };

        window.addEventListener("resize", handleResize);
        return () => {
            window.removeEventListener("resize", handleResize);
            gsap.killTweensOf(images);
        };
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
                        start: "top 85%",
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
                className="relative z-20 w-full bg-surface flex items-center font-sans overflow-hidden"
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
                        className="grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-0"
                        onMouseLeave={handleMouseLeaveSection}
                    >
                        {/* Column 1 */}
                        <div
                            className="service-col-1 col-span-12 lg:col-span-4 flex flex-col h-full group cursor-pointer"
                            onMouseEnter={() => handleColumnMouseEnter(0)}
                        >
                            <div className="px-4 sm:px-6 lg:px-12 xl:px-14 2xl:px-16 py-4 sm:py-8 flex-grow">
                                <span className="service-number text-primary text-4xl sm:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-light">01</span>
                                <SplitTextReveal
                                    text="Round-the-Clock Access & Support"
                                    className="text-2xl sm:text-3xl xl:text-4xl 2xl:text-5xl font-semibold text-text mb-2 sm:mb-8 xl:mb-10 2xl:mb-12 leading-snug sm:leading-tight"
                                    as="h3"
                                    triggerOnScroll={true}
                                />
                                <div className="space-y-2 xl:space-y-3 text-text-muted text-sm sm:text-base xl:text-lg 2xl:text-xl leading-relaxed mb-4 sm:mb-12 xl:mb-14 2xl:mb-16">
                                    <SplitTextReveal
                                        text="Our machines stay lit, stocked and serving through the night, backed by remote monitoring and a support team that responds at any hour."
                                        as="p"
                                        triggerOnScroll={true}
                                    />
                                </div>
                            </div>
                            <div className="service-image-container w-full flex-1 min-h-[200px] sm:min-h-[250px] lg:min-h-[300px] xl:min-h-[350px] 2xl:min-h-[400px] relative overflow-hidden">
                                <Image src="/Residential.avif" alt="Bright lounge with sofas and a garden view" fill className="service-image object-cover opacity-100 lg:translate-x-full" />
                            </div>
                        </div>

                        {/* Column 2 */}
                        <div
                            className="service-col-2 col-span-12 lg:col-span-4 flex flex-col h-full group cursor-pointer"
                            onMouseEnter={() => handleColumnMouseEnter(1)}
                        >
                            <div className="px-4 sm:px-6 lg:px-12 xl:px-14 2xl:px-16 py-4 sm:py-8 flex-grow">
                                <span className="service-number text-primary text-4xl sm:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-light">02</span>
                                <SplitTextReveal
                                    text="Transit Hubs & High-Traffic Zones"
                                    className="text-2xl sm:text-3xl xl:text-4xl 2xl:text-5xl font-semibold text-text mb-2 sm:mb-8 xl:mb-10 2xl:mb-12 leading-snug sm:leading-tight"
                                    as="h3"
                                    triggerOnScroll={true}
                                />
                                <div className="space-y-2 xl:space-y-3 text-text-muted text-sm sm:text-base xl:text-lg 2xl:text-xl leading-relaxed mb-4 sm:mb-12 xl:mb-14 2xl:mb-16">
                                    <SplitTextReveal
                                        text="Rugged cashless vending networks designed for long-lasting public reliability..."
                                        as="p"
                                        triggerOnScroll={true}
                                    />
                                </div>
                            </div>
                            <div className="service-image-container w-full flex-1 min-h-[200px] sm:min-h-[250px] lg:min-h-[300px] xl:min-h-[350px] 2xl:min-h-[400px] relative overflow-hidden">
                                <Image src="/Professional.avif" alt="Open-plan office floor with desks and planters" fill className="service-image object-cover opacity-100 lg:translate-x-full" />
                            </div>
                        </div>

                        {/* Column 3 */}
                        <div
                            className="service-col-3 col-span-12 lg:col-span-4 flex flex-col h-full group cursor-pointer"
                            onMouseEnter={() => handleColumnMouseEnter(2)}
                        >
                            <div className="px-4 sm:px-6 lg:px-12 xl:px-14 2xl:px-16 py-4 sm:py-8 flex-grow">
                                <span className="service-number text-primary text-4xl sm:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-light">03</span>
                                <SplitTextReveal
                                    text="Colleges & Campus Kiosks"
                                    className="text-2xl sm:text-3xl xl:text-4xl 2xl:text-5xl font-semibold text-text mb-2 sm:mb-8 xl:mb-10 2xl:mb-12 leading-snug sm:leading-tight"
                                    as="h3"
                                    triggerOnScroll={true}
                                />
                                <div className="space-y-2 xl:space-y-3 text-text-muted text-sm sm:text-base xl:text-lg 2xl:text-xl leading-relaxed mb-4 sm:mb-12 xl:mb-14 2xl:mb-16">
                                    <SplitTextReveal
                                        text="Subsidized snack plans and touchless automated hydration points for campus life..."
                                        as="p"
                                        triggerOnScroll={true}
                                    />
                                </div>
                            </div>
                            <div className="service-image-container w-full flex-1 min-h-[200px] sm:min-h-[250px] lg:min-h-[300px] xl:min-h-[350px] 2xl:min-h-[400px] relative overflow-hidden">
                                <Image src="/Wellness.avif" alt="Dining hall with long wooden tables and hanging plants" fill className="service-image object-cover opacity-100 lg:translate-x-full" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}