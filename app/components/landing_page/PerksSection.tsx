"use client";
import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTransitionContext } from "../TransitionProvider";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

// Utility to split text into spans
const splitText = (element: HTMLElement) => {
    if (!element) return;
    const words = element.innerText.split(" ");
    element.innerHTML = words
        .map(
            (word) =>
                `<span class="inline-block opacity-0 translate-y-6">${word}&nbsp;</span>`
        )
        .join("");
};

const perks = [
    {
        title: "Smart Site Survey",
        label: "Survey it",
        text: `We carefully assess your space layout, foot-traffic channels, and power plug proximity to select the optimal automated kiosk setup.`,
    },
    {
        title: "Live Telemetry",
        label: "Plan it",
        text: `Our digital stocking systems monitor product inventory levels in real-time, forecasting delivery schedules for maximum availability.`,
    },
    {
        title: "Cashless Systems",
        label: "Pay it",
        text: `Enjoy super fast touchless payments including Apple Pay, Google Pay, and campus card integrations for grab-and-go convenience.`,
    },
    {
        title: "Worry-free Support",
        label: "Rest easy",
        text: `Our operations team provides proactive repairs, hygiene upkeep, and prompt response times to keep machines running perfectly 24/7.`,
    },
];

export default function PerksSection() {
    const { isTransitionComplete } = useTransitionContext();
    const sectionRef = useRef<HTMLDivElement>(null);
    const headingRef = useRef<HTMLHeadingElement>(null);
    const descRef = useRef<HTMLParagraphElement>(null);
    const videosRef = useRef<HTMLDivElement>(null);
    const dotRef = useRef<HTMLDivElement>(null);
    const lineRef = useRef<HTMLDivElement>(null);
    const labelTextRef = useRef<HTMLSpanElement>(null);
    const labelWrapperRef = useRef<HTMLDivElement>(null);

    const [activeMobileIndex, setActiveMobileIndex] = useState(0);

    const handleMobileScroll = (e: React.UIEvent<HTMLDivElement>) => {
        const container = e.currentTarget;
        const scrollLeft = container.scrollLeft;
        const scrollWidth = container.scrollWidth;
        const clientWidth = container.clientWidth;
        
        const maxScroll = scrollWidth - clientWidth;
        if (maxScroll <= 0) return;
        
        const percentage = scrollLeft / maxScroll;
        const index = Math.min(
            Math.round(percentage * (perks.length - 1)),
            perks.length - 1
        );
        setActiveMobileIndex(index);
    };

    useEffect(() => {
        if (!isTransitionComplete) return;

        if (
            !sectionRef.current ||
            !headingRef.current ||
            !descRef.current ||
            !videosRef.current ||
            !dotRef.current ||
            !lineRef.current ||
            !labelTextRef.current ||
            !labelWrapperRef.current
        )
            return;

        let currentIndex = 0;

        const ctx = gsap.context(() => {
            let mm = gsap.matchMedia();

            mm.add("(min-width: 768px)", () => {
                // Split initial text into spans for desktop animations
                if (headingRef.current) splitText(headingRef.current);
                if (descRef.current) splitText(descRef.current);

                // Animate intro text
                gsap.fromTo(
                    [headingRef.current?.querySelectorAll("span"), descRef.current?.querySelectorAll("span")],
                    { y: 20, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        stagger: 0.01,
                        duration: 0.6,
                        ease: "power2.out"
                    }
                );

                // Synchronized function to animate label and text changes
                const transitionToPerk = (index: number) => {
                    if (index === currentIndex) return;

                    currentIndex = index;
                    const perk = perks[index];

                    // Kill running tweens on these elements to avoid overlap conflicts
                    gsap.killTweensOf([headingRef.current, descRef.current, labelTextRef.current]);
                    if (headingRef.current) gsap.killTweensOf(headingRef.current.querySelectorAll("span"));
                    if (descRef.current) gsap.killTweensOf(descRef.current.querySelectorAll("span"));

                    // 1. Label fade-out and fade-in
                    if (labelTextRef.current) {
                        gsap.to(labelTextRef.current, {
                            opacity: 0,
                            x: -10,
                            duration: 0.2,
                            ease: "power2.in",
                            onComplete: () => {
                                if (labelTextRef.current && currentIndex === index) {
                                    labelTextRef.current.innerText = perk.label;
                                    gsap.fromTo(labelTextRef.current, {
                                        opacity: 0,
                                        x: 10
                                    }, {
                                        opacity: 1,
                                        x: 0,
                                        duration: 0.25,
                                        ease: "power2.out"
                                    });
                                }
                            }
                        });
                    }

                    // 2. Title & Description fade-out and fade-in
                    const headingSpans = headingRef.current?.querySelectorAll("span");
                    const descSpans = descRef.current?.querySelectorAll("span");
                    const targets = [];
                    if (headingSpans) targets.push(...Array.from(headingSpans));
                    if (descSpans) targets.push(...Array.from(descSpans));

                    if (targets.length > 0) {
                        gsap.to(targets, {
                            y: -15,
                            opacity: 0,
                            stagger: 0.006,
                            duration: 0.2,
                            ease: "power2.in",
                            onComplete: () => {
                                if (headingRef.current && descRef.current && currentIndex === index) {
                                    headingRef.current.innerText = perk.title;
                                    descRef.current.innerText = perk.text;
                                    splitText(headingRef.current);
                                    splitText(descRef.current);

                                    const newHeadingSpans = headingRef.current.querySelectorAll("span");
                                    const newDescSpans = descRef.current.querySelectorAll("span");
                                    const newTargets = [...Array.from(newHeadingSpans), ...Array.from(newDescSpans)];

                                    gsap.fromTo(
                                        newTargets,
                                        { y: 15, opacity: 0 },
                                        {
                                            y: 0,
                                            opacity: 1,
                                            stagger: 0.01,
                                            duration: 0.4,
                                            ease: "power2.out"
                                        }
                                    );
                                }
                            }
                        });
                    } else {
                        if (headingRef.current && descRef.current) {
                            headingRef.current.innerText = perk.title;
                            descRef.current.innerText = perk.text;
                            splitText(headingRef.current);
                            splitText(descRef.current);
                        }
                    }
                };

                const setupAnimations = () => {
                    const container = sectionRef.current;
                    const wrapper = labelWrapperRef.current;
                    const videosElement = videosRef.current;
                    if (!container || !wrapper || !videosElement) return;

                    const containerInnerWidth = container.querySelector('.max-w-screen')?.clientWidth || container.clientWidth;
                    const wrapperWidth = wrapper.offsetWidth;
                    const maxMovement = containerInnerWidth - wrapperWidth;
                    const videosScrollMax = -(videosElement.scrollWidth - window.innerWidth);

                    const tl = gsap.timeline({
                        scrollTrigger: {
                            trigger: container,
                            start: "top top",
                            end: "+=2400", // Pinned scroll range
                            pin: true,
                            scrub: 0.4,
                            onUpdate: (self) => {
                                const progress = self.progress;
                                const targetIndex = Math.min(
                                    Math.floor(progress * perks.length),
                                    perks.length - 1
                                );

                                if (targetIndex !== currentIndex) {
                                    transitionToPerk(targetIndex);
                                }
                            }
                        },
                    });

                    // Attach horizontal scroll animations to the main pinned timeline
                    tl.fromTo(wrapper,
                        { x: 0 },
                        { x: maxMovement, ease: "none" },
                        0
                    );

                    tl.fromTo(videosElement,
                        { x: 0 },
                        { x: videosScrollMax, ease: "none" },
                        0
                    );
                };

                let timeoutId: NodeJS.Timeout;

                timeoutId = setTimeout(() => {
                    setupAnimations();
                    ScrollTrigger.refresh();
                }, 100);

                return () => {
                    clearTimeout(timeoutId);
                };
            });
        }, sectionRef);

        return () => {
            ctx.revert();
        };
    }, [isTransitionComplete]);

    const videos = [
        "/Capture it-transcode.mp4",
        "/Embrace it-transcode.mp4",
        "/Experience it-transcode.mp4",
        "/Plan it-transcode.mp4",
    ];

    return (
        <section
            ref={sectionRef}
            className="w-full md:h-screen bg-surface py-12 md:py-20 px-6 md:px-12 lg:px-20 relative flex flex-col overflow-hidden"
        >
            {/* Desktop Layout */}
            <div className="hidden md:flex max-w-screen mx-auto relative flex-1 flex flex-col w-full" style={{ zIndex: 1 }}>
                {/* Label wrapper (dot + line + label move together) */}
                <div
                    ref={labelWrapperRef}
                    className="flex items-center gap-2 mb-4 relative mt-8 md:mt-12 lg:mt-16 w-fit"
                >
                    {/* Line behind the dot */}
                    <div
                        ref={lineRef}
                        className="absolute w-0.5 bg-border"
                        style={{
                            left: "0.2rem",
                            height: "1000px",   // 👈 increase as needed
                            top: "-140px",      // 👈 shift upwards if you want it longer above the dot
                            zIndex: 0,
                        }}
                    />
                    {/* Dot */}
                    <div
                        ref={dotRef}
                        className="w-2 h-2 rounded-full bg-primary relative z-10"
                    />
                    {/* Label */}
                    <span
                        ref={labelTextRef}
                        className="text-text font-bold relative z-10"
                    >
                        Survey it
                    </span>
                </div>

                {/* Title & Description */}
                <div className="grid md:grid-cols-2 gap-8 m-12 flex-1">
                    <h2
                        ref={headingRef}
                        className="text-[3vw] font-bold text-text leading-tight"
                    >
                        Smart Site Survey
                    </h2>
                    <p
                        ref={descRef}
                        className="text-text-muted text-[1vw] leading-relaxed"
                    >
                        {"We carefully assess your space layout, foot-traffic channels, and power plug proximity to select the optimal automated kiosk setup."}
                    </p>
                </div>

                {/* Videos Row - positioned at bottom */}
                <div className="relative w-full overflow-hidden mt-auto pb-6">
                    <div ref={videosRef} className="flex gap-6">
                        {videos.map((src, index) => (
                            <video
                                key={index}
                                src={src}
                                muted
                                loop
                                autoPlay
                                playsInline
                                className="w-[800px] h-[300px] object-cover"
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Mobile Layout */}
            <div className="block md:hidden w-full relative z-10" style={{ zIndex: 1 }}>
                {/* Header with dot and horizontal line */}
                <div className="flex items-center gap-2 mb-6 w-full">
                    <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                    <span className="text-text font-bold uppercase tracking-wider text-xs">Our perks</span>
                    <div className="flex-1 h-[1px] bg-border/40 ml-2" />
                </div>
                
                {/* Horizontal scroll container for cards */}
                <div 
                    onScroll={handleMobileScroll}
                    className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 -mx-6 px-6 no-scrollbar"
                >
                    {perks.map((perk, index) => (
                        <div 
                            key={index} 
                            className="w-[82vw] shrink-0 snap-start flex flex-col px-1"
                        >
                            {/* Video */}
                            <div className="w-full aspect-[16/10] rounded-xl overflow-hidden bg-black/10">
                                <video
                                    src={videos[index]}
                                    muted
                                    loop
                                    autoPlay
                                    playsInline
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            {/* Text content */}
                            <h3 className="text-3xl font-semibold text-text mt-4 tracking-tight">
                                {perk.title}
                            </h3>
                            <p className="text-text-muted text-base leading-relaxed mt-2 pr-4">
                                {perk.text}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Slider progress indicator on bottom right */}
                <div className="flex flex-col items-end gap-1.5 mt-4 pr-2">
                    <div className="flex items-center justify-between w-20 text-xs font-semibold">
                        <span className="text-text">0{activeMobileIndex + 1}</span>
                        <span className="text-text-muted/40">0{perks.length}</span>
                    </div>
                    <div className="w-20 h-[2px] bg-border/40 relative">
                        <div 
                            className="absolute top-0 bottom-0 left-0 bg-primary transition-all duration-300"
                            style={{
                                width: `${((activeMobileIndex + 1) / perks.length) * 100}%`
                            }}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}