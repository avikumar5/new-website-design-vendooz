"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger (only on client)
if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export default function TeamSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const headingRef = useRef<HTMLHeadingElement>(null);
    const imageRef = useRef<HTMLImageElement>(null);

    useEffect(() => {
        if (!sectionRef.current || !headingRef.current) return;

        // Function to recursively process text nodes and preserve HTML structure
        const wrapWordsInTextNodes = (element: Element) => {
            const walker = document.createTreeWalker(
                element,
                NodeFilter.SHOW_TEXT,
                null
            );

            const textNodes = [];
            let node;
            while (node = walker.nextNode()) {
                if (node.nodeValue && node.nodeValue.trim()) {
                    textNodes.push(node);
                }
            }

            textNodes.forEach(textNode => {
                const words = textNode.nodeValue ? textNode.nodeValue.split(/(\s+)/) : [];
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

                textNode?.parentNode?.replaceChild(fragment, textNode);
            });
        };

        // Wrap words while preserving HTML structure
        wrapWordsInTextNodes(headingRef.current);

        const ctx = gsap.context(() => {
            // Animate left content
            gsap.from(".team-left", {
                x: -80,
                opacity: 0,
                duration: 1,
                delay: 0.2,
                stagger: 0.4,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                },
            });

            // Animate right content (CTA)
            gsap.from(".team-right", {
                x: 80,
                opacity: 0,
                duration: 1,
                ease: "power3.out",
                delay: 0.3,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                },
            });

            // Animate each word of heading with smoother stagger
            if (headingRef.current) {
                gsap.to(headingRef.current.querySelectorAll(".word-span"), {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: "power2.out",
                    delay: 0.5,
                    stagger: {
                        amount: 1.5, // Total time to stagger all words
                        from: "start",
                        ease: "power2.out"
                    },
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 70%",
                    },
                });
            }

            // Animate image shrinking from larger size
            if (imageRef.current) {
                gsap.from(imageRef.current, {
                    scale: 2,        // Start at 130% size
                    opacity: 0,        // Fade in
                    duration: 1.2,
                    delay: 0.5,          // 1 second delay
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: imageRef.current,
                        start: "top 80%",
                        toggleActions: "play none none none",
                    },
                });
            }

        }, sectionRef);

        return () => ctx.revert(); // cleanup
    }, []);

    return (
        <>
            {/* Team Section */}
            <section
                ref={sectionRef}
                className="relative w-full bg-surface flex items-center font-sans overflow-hidden"
            >
                {/* Two vertical background lines - hidden on mobile */}
                <div className="absolute inset-0 z-0 hidden lg:block">
                    <div className="h-full w-full relative">
                        <div
                            className="absolute left-1/3 w-px bg-border"
                            style={{ top: "calc(50% - 10rem)", height: "calc(50% + 30rem)" }}
                        ></div>
                        <div
                            className="absolute left-2/3 w-px bg-border"
                            style={{ top: "calc(50% - 10rem)", height: "calc(50% + 30rem)" }}
                        ></div>
                    </div>
                </div>

                <div className="relative z-10 max-w-screen mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 py-16 w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-12 2xl:gap-16 items-center">
                        {/* Left Content */}
                        <div className="lg:col-span-8 team-left">
                            <div className="relative flex items-center gap-3 xl:gap-4 2xl:gap-5 mb-8 sm:mb-10 lg:mb-12 xl:mb-14 2xl:mb-16">
                                <div className="w-3 h-3 xl:w-4 xl:h-4 2xl:w-5 2xl:h-5 rounded-full bg-primary"></div>
                                <span className="text-base sm:text-lg xl:text-xl 2xl:text-2xl text-text font-bold">Our Team</span>
                                <div className="absolute left-32 sm:left-40 lg:left-60 xl:left-72 2xl:left-80 top-1/2 -translate-y-1/2 w-screen h-px bg-border -z-10"></div>
                            </div>

                            <h2
                                ref={headingRef}
                                className="team-heading text-2xl sm:text-3xl lg:text-[2.5rem] xl:text-5xl 2xl:text-6xl font-semibold leading-tight text-text mb-8 xl:mb-10 2xl:mb-12"
                            >
                                <span className="inline-block">
                                    Since 2016, VIHANTECHNO has brought together a dynamic team of<span className="text-primary"> young and ambitious architects and engineers</span>  who approach projects from a unique perspective.
                                </span>
                            </h2>
                        </div>

                        {/* Right Content - CTA */}
                        <div className="lg:col-span-4 flex justify-start lg:justify-end team-right">
                            <Link
                                href="/contact"
                                className="group relative flex items-center gap-3 sm:gap-4 xl:gap-5 2xl:gap-6 px-5 sm:px-6 xl:px-7 2xl:px-9 py-2.5 sm:py-3 xl:py-3.5 2xl:py-4 rounded-full border border-gray-700 bg-surface-2 text-text font-medium transition-all duration-300 hover:bg-surface"
                            >
                                <span className="button-text text-sm sm:text-base xl:text-lg 2xl:text-xl whitespace-nowrap">Get to know us</span>
                                <div className="relative flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 xl:w-12 xl:h-12 2xl:w-14 2xl:h-14 rounded-full bg-surface group-hover:bg-surface-2 transition-colors duration-300 overflow-hidden">
                                    <div className="flex items-center">
                                        <svg
                                            className="absolute left-1/2 -translate-x-1/2 opacity-100 group-hover:opacity-0 transition-all duration-300 w-5 h-5 sm:w-6 sm:h-6 xl:w-7 xl:h-7 2xl:w-8 2xl:h-8"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M4 12H20M20 12L14 6M20 12L14 18"
                                                stroke="currentColor"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                        <svg
                                            className="absolute left-full opacity-0 group-hover:left-1/2 group-hover:opacity-100 -translate-x-1/2 transition-all duration-300 w-5 h-5 sm:w-6 sm:h-6 xl:w-7 xl:h-7 2xl:w-8 2xl:h-8"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M4 12H20M20 12L14 6M20 12L14 18"
                                                stroke="currentColor"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Image Section */}
            <div className="relative bg-surface overflow-hidden">
                <div className="max-w-screen mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16 py-8">
                    <Image
                        ref={imageRef}
                        src="/Group.avif"
                        alt="The VIHAN TECHNO team"
                        width={1200}
                        height={800}
                        className="w-full h-auto"
                        loading="lazy"
                    />
                </div>
            </div>
        </>
    );
}