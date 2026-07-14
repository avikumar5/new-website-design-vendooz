"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ProjectType } from "../../lib/about_payload";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

interface YearsSectionProps {
    projects: ProjectType[];
}

export default function YearsSection({ projects }: YearsSectionProps) {
    const headerRef = useRef<HTMLDivElement | null>(null);
    const badgeRef = useRef<HTMLDivElement | null>(null);
    const leftTextRef = useRef<HTMLDivElement | null>(null);
    const headingRef = useRef<HTMLHeadingElement | null>(null);
    const timelineRef = useRef<HTMLDivElement | null>(null);
    const timelineContainerRef = useRef<HTMLDivElement | null>(null);

    const [currentIndex, setCurrentIndex] = useState(0);

    // Use projects from CMS, or fallback to empty array
    const timelineData = projects.length > 0 ? projects : [];

    const wrapWordsInTextNodes = (element?: Element | null) => {
        if (!element) return;
        const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, null);
        const textNodes: Node[] = [];
        let node: Node | null = walker.nextNode();
        while (node) {
            if (node.nodeValue && node.nodeValue.trim()) textNodes.push(node);
            node = walker.nextNode();
        }

        textNodes.forEach((textNode) => {
            if (textNode.nodeValue !== null) {
                const words = textNode.nodeValue.split(/(\s+)/);
                const fragment = document.createDocumentFragment();
                words.forEach((word) => {
                    if (word.trim()) {
                        const span = document.createElement("span");
                        span.className = "word-span";
                        span.style.display = "inline-block";
                        span.style.transform = "translateY(40px)";
                        span.style.opacity = "0";
                        span.textContent = word;
                        fragment.appendChild(span);
                    } else {
                        fragment.appendChild(document.createTextNode(word));
                    }
                });
                textNode.parentNode?.replaceChild(fragment, textNode);
            }
        });
    };

    const goToPrevious = () => {
        setCurrentIndex((prev) => (prev === 0 ? timelineData.length - 1 : prev - 1));
    };

    const goToNext = () => {
        setCurrentIndex((prev) => (prev === timelineData.length - 1 ? 0 : prev + 1));
    };

    useEffect(() => {
        [badgeRef.current?.querySelector("span"), leftTextRef.current, headingRef.current]
            .filter(Boolean)
            .forEach((el) => wrapWordsInTextNodes(el as Element));

        const ctx = gsap.context(() => {
            if (headerRef.current) {
                gsap.from(badgeRef.current, {
                    y: 40,
                    opacity: 0,
                    duration: 0.8,
                    ease: "power3.out",
                    scrollTrigger: { trigger: headerRef.current, start: "top 80%" },
                });

                if (badgeRef.current) {
                    gsap.to(badgeRef.current.querySelectorAll(".word-span"), {
                        y: 0,
                        opacity: 1,
                        duration: 0.6,
                        ease: "power2.out",
                        delay: 0.2,
                        stagger: { amount: 0.6 },
                        scrollTrigger: { trigger: headerRef.current, start: "top 80%" },
                    });
                }

                if (leftTextRef.current) {
                    gsap.to(leftTextRef.current.querySelectorAll(".word-span"), {
                        y: 0,
                        opacity: 1,
                        duration: 0.8,
                        ease: "power2.out",
                        stagger: { amount: 0.8 },
                        scrollTrigger: { trigger: headerRef.current, start: "top 80%" },
                    });
                }

                if (headingRef.current) {
                    gsap.to(headingRef.current.querySelectorAll(".word-span"), {
                        y: 0,
                        opacity: 1,
                        duration: 1,
                        ease: "power3.out",
                        stagger: { amount: 1.2 },
                        scrollTrigger: { trigger: headerRef.current, start: "top 70%" },
                    });
                }
            }

            if (timelineRef.current) {
                gsap.from(timelineRef.current.querySelectorAll(".desktop-timeline-item"), {
                    y: 40,
                    opacity: 0,
                    duration: 0.9,
                    stagger: 0.18,
                    ease: "power3.out",
                    scrollTrigger: { trigger: timelineRef.current, start: "top 85%" },
                });

                gsap.from(timelineRef.current.querySelectorAll(".mobile-timeline-item"), {
                    y: 40,
                    opacity: 0,
                    duration: 0.9,
                    ease: "power3.out",
                    scrollTrigger: { trigger: timelineRef.current, start: "top 85%" },
                });
            }
        });

        return () => ctx.revert();
    }, []);

    useEffect(() => {
        if (timelineContainerRef.current) {
            const activeItem = timelineContainerRef.current.querySelector('.mobile-timeline-item');
            if (activeItem) {
                gsap.fromTo(activeItem,
                    { y: 20, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" }
                );
            }
        }
    }, [currentIndex]);

    // If no projects, show a placeholder message
    if (timelineData.length === 0) {
        return (
            <section className="w-full bg-surface py-16 sm:py-20 xl:py-24 2xl:py-28 font-sans">
                <div className="max-w-screen mx-auto px-6 lg:px-12 xl:px-16 2xl:px-20">
                    <p className="text-text-subtle text-center text-base sm:text-lg xl:text-xl 2xl:text-2xl">No projects available at the moment.</p>
                </div>
            </section>
        );
    }

    return (
        <>
            {/* Header */}
            <section
                ref={headerRef}
                className="w-full bg-surface flex items-start font-sans overflow-hidden"
            >
                <div className="relative z-10 max-w-screen mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20 py-12 sm:py-16 xl:py-20 2xl:py-24 w-full">
                    <div className="relative mb-8 sm:mb-10 xl:mb-12 2xl:mb-14">
                        <div className="absolute left-0 top-1/2 w-full h-px bg-border transform -translate-y-1/2"></div>

                        <div
                            ref={badgeRef}
                            className="flex items-center gap-3 xl:gap-4 2xl:gap-5 w-full justify-start relative z-20"
                        >
                            <div className="w-3 h-3 xl:w-4 xl:h-4 2xl:w-5 2xl:h-5 rounded-full bg-accent" />
                            <span className="text-base sm:text-lg xl:text-xl 2xl:text-2xl text-text font-bold bg-surface px-2 xl:px-3 2xl:px-4">
                                Since 2016
                            </span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-10 2xl:gap-12 items-start">
                        <div
                            ref={leftTextRef}
                            className="lg:col-span-4 text-text-muted text-sm sm:text-base xl:text-lg 2xl:text-xl leading-relaxed"
                        >
                            <p>We design dreams, deliver solutions, build projects.</p>
                        </div>

                        <div className="lg:col-span-8">
                            <h2
                                ref={headingRef}
                                className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl 2xl:text-5xl font-semibold leading-snug text-text"
                            >
                                <span className="text-accent font-semibold">
                                    Great projects begin with great relationships
                                </span>{" "}
                                —both within our team and with our clients. What sets us apart is a
                                company culture that thrives on collaboration and mutual respect,
                                fostering connections that go beyond client–seller dynamics to create
                                lasting bonds that enhance our work.
                            </h2>
                        </div>
                    </div>
                </div>
            </section>

            {/* Timeline Section */}
            <section
                ref={timelineRef}
                className="relative w-full bg-surface py-16 sm:py-20 xl:py-24 2xl:py-28 font-sans overflow-hidden"
                aria-label="timeline"
            >
                <div className="max-w-screen mx-auto px-6 lg:px-12 xl:px-16 2xl:px-20 relative">
                    {/* Desktop Timeline */}
                    <div className="hidden md:grid md:grid-cols-3 gap-10 xl:gap-12 2xl:gap-16 relative">
                        {timelineData.map((item, i) => (
                            <div key={item.id || i} className="desktop-timeline-item relative text-left">
                                <div className="relative mb-6 xl:mb-8 2xl:mb-10">
                                    <div className="absolute top-1/2 left-0 w-full h-px bg-border transform -translate-y-1/2"></div>

                                    <div className="flex items-center relative z-10 bg-surface pr-4 xl:pr-5 2xl:pr-6 w-fit">
                                        <div className="w-3 h-3 xl:w-4 xl:h-4 2xl:w-5 2xl:h-5 rounded-full bg-accent mr-3 xl:mr-4 2xl:mr-5" />
                                        <span className="text-base xl:text-lg 2xl:text-xl text-text font-semibold bg-surface pr-2">{item.year}</span>
                                    </div>
                                </div>

                                <h3 className="text-lg xl:text-xl 2xl:text-2xl font-bold text-text mb-3 xl:mb-4 2xl:mb-5">{item.title}</h3>
                                <p className="text-sm xl:text-base 2xl:text-lg text-text-muted leading-relaxed">{item.description}</p>
                            </div>
                        ))}
                    </div>

                    {/* Mobile Timeline */}
                    <div ref={timelineContainerRef} className="md:hidden relative">
                        <div className="mobile-timeline-item relative text-left">
                            <div className="relative mb-6 xl:mb-8 2xl:mb-10">
                                <div className="absolute top-1/2 left-0 w-full h-px bg-border transform -translate-y-1/2"></div>

                                <div className="flex items-center relative z-10 bg-surface pr-4 w-fit">
                                    <div className="w-3 h-3 rounded-full bg-accent mr-3" />
                                    <span className="text-base text-text font-semibold bg-surface pr-2">
                                        {timelineData[currentIndex].year}
                                    </span>
                                </div>
                            </div>

                            <h3 className="text-lg font-bold text-text mb-3">
                                {timelineData[currentIndex].title}
                            </h3>

                            <p className="text-sm text-text-muted leading-relaxed">
                                {timelineData[currentIndex].description}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Navigation Arrows */}
                <div className="flex justify-end mt-10 sm:mt-12 xl:mt-14 2xl:mt-16 gap-6 xl:gap-8 2xl:gap-10 px-6 lg:px-12 xl:px-16 2xl:px-20">
                    <button
                        onClick={goToPrevious}
                        aria-label="previous"
                        className="text-text-muted hover:text-text transition text-2xl xl:text-3xl 2xl:text-4xl md:cursor-default md:pointer-events-none"
                    >
                        ←
                    </button>
                    <button
                        onClick={goToNext}
                        aria-label="next"
                        className="text-text-muted hover:text-text transition text-2xl xl:text-3xl 2xl:text-4xl md:cursor-default md:pointer-events-none"
                    >
                        →
                    </button>
                </div>
            </section>
        </>
    );
}