"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger (only on client)
if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export default function AboutSection() {
    const aboutSectionRef = useRef<HTMLDivElement>(null);
    const servicesSectionRef = useRef<HTMLDivElement>(null);
    const aboutHeadingRef = useRef<HTMLHeadingElement>(null);
    const aboutBadgeRef = useRef<HTMLDivElement>(null);
    const servicesBadgeRef = useRef<HTMLDivElement>(null);
    const col1HeadingRef = useRef<HTMLHeadingElement>(null);
    const col1TextRef = useRef<HTMLDivElement>(null);
    const col2HeadingRef = useRef<HTMLHeadingElement>(null);
    const col2TextRef = useRef<HTMLDivElement>(null);
    const col3HeadingRef = useRef<HTMLHeadingElement>(null);
    const col3TextRef = useRef<HTMLDivElement>(null);

    // Function to recursively process text nodes and preserve HTML structure
    const wrapWordsInTextNodes = (element: Element) => {
        const walker = document.createTreeWalker(
            element,
            NodeFilter.SHOW_TEXT,
            null
        );

        const textNodes = [];
        let node: Node | null = walker.nextNode();
        while (node) {
            if (node.nodeValue && node.nodeValue.trim()) {
                textNodes.push(node);
            }
            node = walker.nextNode();
        }


        textNodes.forEach(textNode => {
            if (textNode.nodeValue !== null) {
                const words = textNode.nodeValue.split(/(\s+)/);
                const fragment = document.createDocumentFragment();

                words.forEach(word => {
                    if (word.trim()) {
                        // Create span for actual words
                        const span = document.createElement('span');
                        span.className = 'word-span';
                        span.style.display = 'inline';
                        span.style.transform = 'translateY(40px)';
                        span.style.opacity = '0';
                        span.textContent = word;
                        fragment.appendChild(span);
                    } else {
                        // Preserve spaces as text nodes
                        fragment.appendChild(document.createTextNode(word));
                    }
                });

                textNode.parentNode && textNode.parentNode.replaceChild(fragment, textNode);
            }
        });
    };

    useEffect(() => {
        // Wrap words in all text elements
        const elementsToAnimate = [
            aboutHeadingRef.current,
            aboutBadgeRef.current?.querySelector('span'),
            servicesBadgeRef.current?.querySelector('span'),
            col1HeadingRef.current,
            col1TextRef.current,
            col2HeadingRef.current,
            col2TextRef.current,
            col3HeadingRef.current,
            col3TextRef.current
        ].filter(Boolean);

        elementsToAnimate.forEach(element => {
            if (element) wrapWordsInTextNodes(element);
        });

        const ctx = gsap.context(() => {
            // About Section Animations
            if (aboutSectionRef.current) {
                // Animate badge
                gsap.from(aboutBadgeRef.current, {
                    y: 50,
                    opacity: 0,
                    duration: 0.8,
                    delay: 0.2,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: aboutSectionRef.current,
                        start: "top 80%",
                    },
                });

                // Animate badge text words
                if (aboutBadgeRef.current) {
                    gsap.to(aboutBadgeRef.current.querySelectorAll(".word-span"), {
                        y: 0,
                        opacity: 1,
                        duration: 0.6,
                        ease: "power2.out",
                        delay: 0.4,
                        stagger: {
                            amount: 0.8,
                            from: "start",
                        },
                        scrollTrigger: {
                            trigger: aboutSectionRef.current,
                            start: "top 80%",
                        },
                    });
                }
                // Animate main heading words
                if (aboutHeadingRef.current) {
                    gsap.to(aboutHeadingRef.current.querySelectorAll(".word-span"), {
                        y: 80,
                        scale: 0,
                        opacity: 1,
                        duration: 1,
                        ease: "power3.out",
                        delay: 0.6,
                        stagger: {
                            amount: 2,
                            from: "start",
                            ease: "power2.out"
                        },
                        scrollTrigger: {
                            trigger: aboutSectionRef.current,
                            start: "top 70%",
                        },
                    });
                }

                // Animate CTA button
                gsap.from(".about-cta", {
                    y: 80,
                    opacity: 0,
                    duration: 1,
                    ease: "power3.out",
                    delay: 1.5,
                    scrollTrigger: {
                        trigger: aboutSectionRef.current,
                        start: "top 70%",
                    },
                });
            }

            // Services Section Animations
            if (servicesSectionRef.current) {
                // Animate services badge
                gsap.from(servicesBadgeRef.current, {
                    y: 50,
                    opacity: 0,
                    duration: 0.8,
                    delay: 0.2,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: servicesSectionRef.current,
                        start: "top 80%",
                    },
                });

                // Animate services badge text
                if (servicesBadgeRef.current) {
                    gsap.to(servicesBadgeRef.current.querySelectorAll(".word-span"), {
                        y: 0,
                        opacity: 1,
                        duration: 0.6,
                        ease: "power2.out",
                        delay: 0.4,
                        stagger: {
                            amount: 0.5,
                            from: "start",
                        },
                        scrollTrigger: {
                            trigger: servicesBadgeRef.current,
                            start: "top 80%",
                        },
                    });
                }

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

                if (col1HeadingRef.current) {
                    gsap.to(col1HeadingRef.current.querySelectorAll(".word-span"), {
                        y: 0,
                        opacity: 1,
                        duration: 0.6,
                        ease: "power2.out",
                        delay: 0.8,
                        stagger: {
                            amount: 1,
                            from: "start",
                        },
                        scrollTrigger: {
                            trigger: ".service-col-1",
                            start: "top 80%",
                        },
                    });
                }
                if (col1TextRef.current) {
                    gsap.to(col1TextRef.current.querySelectorAll(".word-span"), {
                        y: 0,
                        opacity: 1,
                        duration: 0.5,
                        ease: "power2.out",
                        delay: 1.2,
                        stagger: {
                            amount: 1.5,
                            from: "start",
                        },
                        scrollTrigger: {
                            trigger: ".service-col-1",
                            start: "top 75%",
                        },
                    });
                }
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
                if (col2HeadingRef.current) {
                    gsap.to(col2HeadingRef.current.querySelectorAll(".word-span"), {
                        y: 0,
                        opacity: 1,
                        duration: 0.6,
                        ease: "power2.out",
                        delay: 1,
                        stagger: {
                            amount: 1,
                            from: "start",
                        },
                        scrollTrigger: {
                            trigger: ".service-col-2",
                            start: "top 80%",
                        },
                    });
                }
                if (col2TextRef.current) {
                    gsap.to(col2TextRef.current.querySelectorAll(".word-span"), {
                        y: 0,
                        opacity: 1,
                        duration: 0.5,
                        ease: "power2.out",
                        delay: 1.4,
                        stagger: {
                            amount: 1.2,
                            from: "start",
                        },
                        scrollTrigger: {
                            trigger: ".service-col-2",
                            start: "top 75%",
                        },
                    });
                }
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
                if (col3HeadingRef.current) {
                    gsap.to(col3HeadingRef.current.querySelectorAll(".word-span"), {
                        y: 0,
                        opacity: 1,
                        duration: 0.6,
                        ease: "power2.out",
                        delay: 1.2,
                        stagger: {
                            amount: 1,
                            from: "start",
                        },
                        scrollTrigger: {
                            trigger: ".service-col-3",
                            start: "top 80%",
                        },
                    });
                }
                if (col3TextRef.current) {
                    gsap.to(col3TextRef.current.querySelectorAll(".word-span"), {
                        y: 0,
                        opacity: 1,
                        duration: 0.5,
                        ease: "power2.out",
                        delay: 1.6,
                        stagger: {
                            amount: 1.5,
                            from: "start",
                        },
                        scrollTrigger: {
                            trigger: ".service-col-3",
                            start: "top 75%",
                        },
                    });
                }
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

                // Don't animate service images on scroll - preserve hover effect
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

                <div className="relative z-10 max-w-screen mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20 py-20 sm:py-24 xl:py-28 2xl:py-36 w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 2xl:gap-16 items-center">
                        {/* Left Content */}
                        <div className="lg:col-span-8">
                            {/* Badge */}
                            <div ref={aboutBadgeRef} className="relative flex items-center gap-3 xl:gap-4 2xl:gap-5 mb-8 sm:mb-12 xl:mb-14 2xl:mb-16">
                                <div className="w-3 h-3 xl:w-4 xl:h-4 2xl:w-5 2xl:h-5 rounded-full bg-primary" />
                                <span className="text-base sm:text-lg xl:text-xl 2xl:text-2xl text-text font-bold">
                                    Our installation zones
                                </span>
                                <div className="hidden sm:block absolute left-60 xl:left-72 2xl:left-80 top-1/2 -translate-y-1/2 w-screen h-px bg-border -z-10"></div>
                            </div>

                            {/* Heading */}
                            <h2
                                ref={aboutHeadingRef}
                                className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.5rem] xl:text-5xl 2xl:text-6xl font-semibold leading-snug sm:leading-tight text-text mb-6 sm:mb-8 xl:mb-10 2xl:mb-12"
                            >
                                With extensive expertise in automated retail and vending machine setups, we create smart hydration, snack, and micro-market hubs tailored to exceed your expectations.
                                <span className="text-primary font-semibold"> Smart automated retail</span> is at the heart of everything we do.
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
                className="relative   w-full bg-surface font-sans"
            >
                {/* Vertical Lines */}
                <div className="absolute inset-0 z-0 hidden lg:block">
                    <div className="h-full w-full relative">
                        <div className="absolute left-1/3 top-0 w-px bg-border" style={{ height: "91%" }} />
                        <div className="absolute left-2/3 top-0 w-px bg-border" style={{ height: "91%" }} />
                    </div>
                </div>

                <div className="relative z-10 w-full py-8 sm:py-12 lg:py-16 xl:py-20 2xl:py-24">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0">
                        {/* Column 1 */}
                        <div className="service-col-1 col-span-12 lg:col-span-4 flex flex-col h-full group cursor-pointer">
                            <div className="px-4 sm:px-6 lg:px-12 xl:px-14 2xl:px-16 py-8 sm:py-12 xl:py-14 2xl:py-16 flex-grow">
                                <span className="service-number text-primary text-4xl sm:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-light">01</span>
                                <h3 ref={col1HeadingRef} className="text-2xl sm:text-3xl xl:text-4xl 2xl:text-5xl font-semibold text-text mb-6 sm:mb-8 xl:mb-10 2xl:mb-12 leading-snug sm:leading-tight">
                                    Office Breakrooms &<br />Pantries
                                </h3>
                                <div ref={col1TextRef} className="space-y-2 xl:space-y-3 text-text-muted text-sm sm:text-base xl:text-lg 2xl:text-xl leading-relaxed mb-8 sm:mb-12 xl:mb-14 2xl:mb-16">
                                    <p>Premium coffee brewers and high-capacity snack options tailored to office sizes...</p>
                                </div>
                            </div>
                            <div className="w-full flex-1 min-h-[200px] sm:min-h-[250px] lg:min-h-[300px] xl:min-h-[350px] 2xl:min-h-[400px] relative overflow-hidden">
                                <Image src="/Residential.avif" alt="Residential" fill className="service-image object-cover translate-x-0 opacity-100 lg:translate-x-full lg:opacity-0 transition-all duration-300 ease-in-out lg:group-hover:translate-x-0 lg:group-hover:opacity-100" />
                            </div>
                        </div>

                        {/* Column 2 */}
                        <div className="service-col-2 col-span-12 lg:col-span-4 flex flex-col h-full group cursor-pointer">
                            <div className="px-4 sm:px-6 lg:px-12 xl:px-14 2xl:px-16 py-8 sm:py-12 xl:py-14 2xl:py-16 flex-grow">
                                <span className="service-number text-primary text-4xl sm:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-light">02</span>
                                <h3 ref={col2HeadingRef} className="text-2xl sm:text-3xl xl:text-4xl 2xl:text-5xl font-semibold text-text mb-6 sm:mb-8 xl:mb-10 2xl:mb-12 leading-snug sm:leading-tight">
                                    Transit Hubs &<br />High-Traffic Zones
                                </h3>
                                <div ref={col2TextRef} className="space-y-2 xl:space-y-3 text-text-muted text-sm sm:text-base xl:text-lg 2xl:text-xl leading-relaxed mb-8 sm:mb-12 xl:mb-14 2xl:mb-16">
                                    <p>Rugged cashless vending networks designed for long-lasting public reliability...</p>
                                </div>
                            </div>
                            <div className="w-full flex-1 min-h-[200px] sm:min-h-[250px] lg:min-h-[300px] xl:min-h-[350px] 2xl:min-h-[400px] relative overflow-hidden">
                                <Image src="/Professional.avif" alt="Professional" fill className="service-image object-cover translate-x-0 opacity-100 lg:translate-x-full lg:opacity-0 transition-all duration-300 ease-in-out lg:group-hover:translate-x-0 lg:group-hover:opacity-100" />
                            </div>
                        </div>

                        {/* Column 3 */}
                        <div className="service-col-3 col-span-12 lg:col-span-4 flex flex-col h-full group cursor-pointer">
                            <div className="px-4 sm:px-6 lg:px-12 xl:px-14 2xl:px-16 py-8 sm:py-12 xl:py-14 2xl:py-16 flex-grow">
                                <span className="service-number text-primary text-4xl sm:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-light">03</span>
                                <h3 ref={col3HeadingRef} className="text-2xl sm:text-3xl xl:text-4xl 2xl:text-5xl font-semibold text-text mb-6 sm:mb-8 xl:mb-10 2xl:mb-12 leading-snug sm:leading-tight">
                                    Colleges &<br />Campus Kiosks
                                </h3>
                                <div ref={col3TextRef} className="space-y-2 xl:space-y-3 text-text-muted text-sm sm:text-base xl:text-lg 2xl:text-xl leading-relaxed mb-8 sm:mb-12 xl:mb-14 2xl:mb-16">
                                    <p>Subsidized snack plans and touchless automated hydration points for campus life...</p>
                                </div>
                            </div>
                            <div className="w-full flex-1 min-h-[200px] sm:min-h-[250px] lg:min-h-[300px] xl:min-h-[350px] 2xl:min-h-[400px] relative overflow-hidden">
                                <Image src="/Wellness.avif" alt="Hospitality" fill className="service-image object-cover translate-x-0 opacity-100 lg:translate-x-full lg:opacity-0 transition-all duration-300 ease-in-out lg:group-hover:translate-x-0 lg:group-hover:opacity-100" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Services Badge */}
                <div ref={servicesBadgeRef} className="relative flex items-center gap-3 xl:gap-4 2xl:gap-5 px-4 sm:px-6 lg:px-12 xl:px-16 2xl:px-20 py-4 sm:py-6 xl:py-8 2xl:py-10">
                    <div className="w-3 h-3 xl:w-4 xl:h-4 2xl:w-5 2xl:h-5 rounded-full bg-primary" />
                    <span className="text-base sm:text-lg xl:text-xl 2xl:text-2xl text-text font-bold">Services</span>
                    <div className="flex-1 h-px bg-border ml-6 xl:ml-8 2xl:ml-10 max-w-[1000px] hidden sm:block"></div>
                </div>
            </section>
        </>
    );
}