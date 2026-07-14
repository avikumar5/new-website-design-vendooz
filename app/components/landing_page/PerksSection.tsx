"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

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

export default function PerksSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const headingRef = useRef<HTMLHeadingElement>(null);
    const descRef = useRef<HTMLParagraphElement>(null);
    const videosRef = useRef<HTMLDivElement>(null);
    const dotRef = useRef<HTMLDivElement>(null);
    const lineRef = useRef<HTMLDivElement>(null);
    const labelTextRef = useRef<HTMLSpanElement>(null);
    const labelWrapperRef = useRef<HTMLDivElement>(null);

    const perks = [
        {
            title: "Reality capture",
            label: "Picture it",
            text: `Using advanced tools like laser scanning and photogrammetry, we
      precisely capture your project's environment, laying the foundation
      for a design that seamlessly integrates with the real world.`,
        },
        {
            title: "Data driven",
            label: "Plan it",
            text: `Our cutting-edge dashboards transform captured data into actionable insights,
      empowering us to refine the model with precision and collaborate efficiently
      at every stage of your project.`,
        },
        {
            title: "Immersive visualisation",
            label: "Experience it",
            text: `Step into your project with immersive VR walkthroughs or use AR tools
      to feel the design on-site—ensuring you're always connected to the vision.`,
        },
        {
            title: "Built reality",
            label: "Embrace it",
            text: `Every step of our process leads to this moment—the realization of your project
      as a tangible space. Experience the seamless transformation from digital vision
      to a crafted environment.`,
        },
    ];

    useEffect(() => {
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

        // Split initial text into spans
        splitText(headingRef.current);
        splitText(descRef.current);

        let currentIndex = 0;
        let isAnimating = false;

        const ctx = gsap.context(() => {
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

            // Function to animate text changes
            const animateTextChange = (index: number) => {
                if (isAnimating || index === currentIndex) return;

                isAnimating = true;
                const perk = perks[index];

                gsap.to([
                    headingRef.current?.querySelectorAll("span"),
                    descRef.current?.querySelectorAll("span")
                ], {
                    y: -20,
                    opacity: 0,
                    stagger: 0.02,
                    duration: 0.4,
                    ease: "power2.in",
                    onComplete: () => {
                        if (headingRef.current && descRef.current) {
                            headingRef.current.innerText = perk.title;
                            descRef.current.innerText = perk.text;
                            splitText(headingRef.current);
                            splitText(descRef.current);

                            gsap.fromTo(
                                [headingRef.current.querySelectorAll("span"), descRef.current.querySelectorAll("span")],
                                { y: 20, opacity: 0 },
                                {
                                    y: 0,
                                    opacity: 1,
                                    stagger: 0.03,
                                    duration: 0.6,
                                    ease: "power2.out",
                                    onComplete: () => {
                                        isAnimating = false;
                                        currentIndex = index;
                                    }
                                }
                            );
                        }
                    }
                });
            };

            // FIXED: Use consistent scroll range for all animations
            const scrollEnd = "+=1000"; // Same end point for all animations

            // Main scroll-driven timeline
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: scrollEnd, // Use consistent scroll range
                    pin: true,
                    scrub: 0.4,
                },
            });

            perks.forEach((_, index) => {
                tl.to({}, { duration: 1 });
            });

            // FIXED: Horizontal videos scroll - use same scroll range
            if (videosRef.current) {
                gsap.fromTo(videosRef.current,
                    {
                        x: 0      // Start at the beginning (first video fully visible)
                    }, {
                    x: () => -(videosRef.current!.scrollWidth - window.innerWidth),
                    ease: "none",
                    duration: 0.3,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top top",
                        end: scrollEnd, // FIXED: Use same end point as other animations
                        scrub: 0.4,
                    },
                });
            }

            // Animate labelWrapper (dot + line + text) together
            if (labelWrapperRef.current && sectionRef.current) {
                gsap.delayedCall(0.1, () => {
                    const container = sectionRef.current!;
                    const wrapper = labelWrapperRef.current!;

                    const containerRect = container.getBoundingClientRect();
                    const containerInnerWidth = container.querySelector('.max-w-screen')?.clientWidth || containerRect.width;
                    const wrapperWidth = wrapper.offsetWidth;

                    const maxMovement = Math.max(containerInnerWidth - wrapperWidth + 500, 1000);

                    gsap.fromTo(labelWrapperRef.current, {
                        x: 0
                    }, {
                        x: maxMovement,
                        ease: "none",
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: "top top",
                            end: scrollEnd, // FIXED: Use same end point
                            scrub: 0.2,
                        },
                    });
                });

                // Label text changes
                ScrollTrigger.create({
                    trigger: sectionRef.current,
                    start: "top top",
                    end: scrollEnd, // FIXED: Use same end point
                    scrub: 0.4,
                    onUpdate: (self) => {
                        const progress = self.progress;
                        const sectionProgress = progress * (perks.length - 1);
                        const targetIndex = Math.min(Math.floor(sectionProgress + 0.15), perks.length - 1);

                        if (labelTextRef.current && labelTextRef.current.innerText !== perks[targetIndex].label) {
                            gsap.to(labelTextRef.current, {
                                opacity: 0,
                                x: -10,
                                duration: 0.3,
                                ease: "power2.in",
                                onComplete: () => {
                                    if (labelTextRef.current) {
                                        labelTextRef.current.innerText = perks[targetIndex].label;
                                        gsap.fromTo(labelTextRef.current, {
                                            opacity: 0,
                                            x: 10
                                        }, {
                                            opacity: 1,
                                            x: 0,
                                            duration: 0.4,
                                            ease: "power2.out"
                                        });
                                    }
                                }
                            });
                        }

                        const delayedIndex = Math.min(Math.floor(sectionProgress + 0.4), perks.length - 1);
                        if (delayedIndex !== currentIndex && !isAnimating) {
                            gsap.delayedCall(0.2, () => {
                                animateTextChange(delayedIndex);
                            });
                        }
                    }
                });
            }
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const videos = [
        "/Capture it-transcode.mp4",
        "/Embrace it-transcode.mp4",
        "/Experience it-transcode.mp4",
        "/Plan it-transcode.mp4",
    ];

    return (
        <section
            ref={sectionRef}
            className="w-full h-screen bg-surface py-20 px-6 md:px-12 lg:px-20 relative flex flex-col"
        >
            <div className="max-w-screen mx-auto relative flex-1 flex flex-col" style={{ zIndex: 1 }}>
                {/* Label wrapper (dot + line + label move together) */}
                <div
                    ref={labelWrapperRef}
                    className="flex items-center gap-2 mb-4 relative mt-8 md:mt-12 lg:mt-16"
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
                        className="w-2 h-2 rounded-full bg-accent relative z-10"
                    />
                    {/* Label */}
                    <span
                        ref={labelTextRef}
                        className="text-text font-bold relative z-10"
                    >
                        Picture it
                    </span>
                </div>

                {/* Title & Description */}
                <div className="grid md:grid-cols-2 gap-8 m-12 flex-1">
                    <h2
                        ref={headingRef}
                        className="text-[3vw] font-bold text-text leading-tight"
                    >
                        Reality capture
                    </h2>
                    <p
                        ref={descRef}
                        className="text-text-muted text-[1vw] leading-relaxed"
                    >
                        {"Using advanced tools like laser scanning and photogrammetry, we precisely capture your project's environment, laying the foundation for a design that seamlessly integrates with the real world."}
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
        </section>
    );
}