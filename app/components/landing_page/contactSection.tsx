"use client";
import Link from "next/link";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitTextReveal from "../SplitTextReveal";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

// Helper to split text into words wrapped in spans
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

export default function ContactSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const overlayRef = useRef<HTMLDivElement>(null);
    const circleFillRef = useRef<HTMLDivElement>(null);

    const fillTl = useRef<gsap.core.Tween | null>(null);
    const circleTl = useRef<gsap.core.Tween | null>(null);

    // background overlay
    useEffect(() => {
        if (!overlayRef.current) return;
        gsap.set(overlayRef.current, { width: "0%" });

        fillTl.current = gsap.to(overlayRef.current, {
            width: "100%",
            duration: 2,
            ease: "linear",
            paused: true,
        });
    }, []);

    // dot animation
    useEffect(() => {
        if (!circleFillRef.current) return;

        // initial state = hidden
        gsap.set(circleFillRef.current, { scale: 0, transformOrigin: "center center" });

        // timeline for hold-grow
        circleTl.current = gsap.to(circleFillRef.current, {
            scale: 1.2, // slightly bigger than container, so it fully covers
            duration: 2,
            ease: "linear",
            paused: true,
            onComplete: () => {
                console.log("✅ Full hold completed!");
                // Example: router.push("/contact")
            },
        });
    }, []);

    // split heading + animate on scroll
    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const heading = section.querySelector("h2");
        if (heading) splitText(heading as HTMLElement);

        gsap.utils.toArray<HTMLElement>("h2 .inline-block").forEach((word, i) => {
            gsap.to(word, {
                scrollTrigger: {
                    trigger: section,
                    start: "top 90%",
                },
                y: 0,
                opacity: 1,
                ease: "power3.out",
                duration: 0.4,
                delay: i * 0.01,
            });
        });
    }, []);

    // handlers
    const handleMouseEnter = () => {
        gsap.to(overlayRef.current, {
            width: "20%",
            duration: 0.8,
            ease: "power3.out",
        });

        // show small dot when hover
        gsap.to(circleFillRef.current, { scale: 0.2, duration: 0.3, ease: "power3.out" });
    };

    const handleMouseLeave = () => {
        gsap.to(overlayRef.current, {
            width: "0%",
            duration: 0.8,
            ease: "power3.inOut",
        });
        fillTl.current?.pause(0);

        // hide dot back to 0
        gsap.to(circleFillRef.current, { scale: 0, duration: 0.3 });
        circleTl.current?.pause(0);
    };

    const handleMouseDown = () => {
        fillTl.current?.restart();
        fillTl.current?.play();

        circleTl.current?.restart();
        circleTl.current?.play();
    };

    const handleMouseUp = () => {
        fillTl.current?.pause();
        gsap.to(overlayRef.current, { width: "0%", duration: 0.5 });

        // reset back to small dot instead of disappearing
        circleTl.current?.pause(0);
        gsap.to(circleFillRef.current, { scale: 0.2, duration: 0.3 });
    };

    return (
        <section
            ref={sectionRef}
            className="relative w-full bg-secondary py-16 md:py-20 overflow-hidden"
        >
            {/* Background overlay */}
            <div
                ref={overlayRef}
                className="absolute inset-0 bg-primary z-0"
                style={{ width: "0%" }}
            ></div>

            {/* Content */}
            <div className="relative z-10 max-w-screen mx-auto px-6 md:px-8 xl:px-12 2xl:px-16 flex flex-col md:flex-row items-center justify-between gap-8 xl:gap-12 2xl:gap-16">
                {/* Left heading */}
                <h2 className="text-bg text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-semibold leading-tight max-w-2xl xl:max-w-3xl 2xl:max-w-4xl">
                    <SplitTextReveal
                        text="Ready to elevate your"
                        className="inline"
                        as="span"
                        triggerOnScroll={true}
                        delay={1}
                        duration={0.8}
                        stagger={0.02}
                        ease="power3.out"
                    />
                    <br />
                    <SplitTextReveal
                        text="space with smart vending?"
                        className="inline"
                        as="span"
                        triggerOnScroll={true}
                        delay={1}
                        duration={0.8}
                        stagger={0.02}
                        ease="power3.out"
                    />
                </h2>

                {/* Middle line */}
                <div className="hidden md:block flex-grow h-px bg-white/40 mx-6 xl:mx-8 2xl:mx-12"></div>

                {/* Right button */}
                <div className="col-span-4 flex justify-end">
                    <Link
                        href="/contact"
                        className="cta-link group relative flex items-center gap-3 xl:gap-4 2xl:gap-6 px-5 py-2.5 xl:px-6 xl:py-3 2xl:px-8 2xl:py-4 rounded-full border border-gray-700 bg-surface-2 text-text text-sm md:text-base xl:text-lg 2xl:text-xl font-medium transition-all duration-300 hover:bg-surface select-none"
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                        onMouseDown={handleMouseDown}
                        onMouseUp={handleMouseUp}
                    >
                        {/* Swapping text */}
                        <span className="relative h-5 md:h-6 xl:h-7 2xl:h-8 overflow-hidden">
                            <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                                Get to know us
                            </span>
                            <span className="block absolute top-full left-0 transition-transform duration-300 group-hover:-translate-y-full">
                                Click & hold
                            </span>
                        </span>

                        {/* Circle with growing dot */}
                        <div className="relative flex items-center justify-center w-8 h-8 md:w-10 md:h-10 xl:w-12 xl:h-12 2xl:w-16 2xl:h-16 rounded-full bg-primary overflow-hidden">
                            {/* Golden dot (starts hidden, appears on hover, grows on hold) */}
                            <div
                                ref={circleFillRef}
                                className="absolute inset-0 bg-primary rounded-full scale-0"
                            ></div>

                            {/* Arrow on top */}
                            <svg
                                className="absolute left-1/2 -translate-x-1/2 opacity-100 group-hover:opacity-0 transition-all duration-300 z-10 w-5 h-5 md:w-6 md:h-6 xl:w-7 xl:h-7 2xl:w-9 2xl:h-9"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M4 12H20M20 12L14 6M20 12L14 18"
                                    stroke="white"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </div>
                    </Link>
                </div>
            </div>
        </section>
    );
}