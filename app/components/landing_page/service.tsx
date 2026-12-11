"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

const Services = () => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const sectionRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const gradientRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (typeof window !== "undefined") {
            const mediaQuery = window.matchMedia("(min-width: 1024px)");
            if (!mediaQuery.matches) return;
        }

        const video = videoRef.current;
        const section = sectionRef.current;
        if (!video || !section) return;

        video.pause();
        video.currentTime = 0;
        video.muted = true;

        const animationDuration = 4; // Use only first 4 seconds

        // scope triggers to this component instead of killing every ScrollTrigger on the page
        const ctx = gsap.context(() => {});

        const initAnimations = () => {
            const scrollDistance = animationDuration * 200; // pixels for 4 seconds

            // Video scrub - only first 4 seconds
            ScrollTrigger.create({
                trigger: section,
                start: "top top",
                end: `+=${scrollDistance}`,
                scrub: true,
                pin: true,
                onUpdate: (self) => {
                    const scrubTime = self.progress * animationDuration;
                    video.currentTime = Math.min(scrubTime, animationDuration);
                },
            });

            // Gradient fade
            if (gradientRef.current) {
                gsap.to(gradientRef.current, {
                    scrollTrigger: {
                        trigger: section,
                        start: "top top",
                        end: `+=${scrollDistance}`,
                        scrub: true,
                    },
                    opacity: 0,
                });
            }

            // Text animation
            if (textRef.current) {
                const part1 = textRef.current.querySelector(".part-1");
                const part2 = textRef.current.querySelector(".part-2 span:last-child");

                gsap.fromTo(
                    textRef.current,
                    { x: "100vw", y: "-10vh" },
                    {
                        scrollTrigger: {
                            trigger: section,
                            start: "top top",
                            end: `+=${scrollDistance}`,
                            scrub: true,
                        },
                        x: window.innerWidth > 768 ? "-80vw" : "-100vw",
                        y: "20vh",
                        ease: "none",
                    }
                );

                if (part1) {
                    gsap.to(part1, {
                        scrollTrigger: {
                            trigger: section,
                            start: "top top",
                            end: `+=${scrollDistance}`,
                            scrub: true,
                        },
                        color: "#ffffff",
                    });
                }

                if (part2) {
                    gsap.to(part2, {
                        scrollTrigger: {
                            trigger: section,
                            start: "top top",
                            end: `+=${scrollDistance}`,
                            scrub: true,
                        },
                        color: "#B13053",
                    });
                }
            }

            // Adjust section height
            section.style.height = `${scrollDistance}px`;
        };

        const handleLoadedMetadata = () => {
            ctx.add(initAnimations);
        };

        video.addEventListener("loadedmetadata", handleLoadedMetadata);
        if (video.readyState >= 1) {
            handleLoadedMetadata();
        } else {
            video.load();
        }

        return () => {
            ctx.revert();
            video.removeEventListener("loadedmetadata", handleLoadedMetadata);
        };
    }, []);

    return (
        <section ref={sectionRef} className="services-section relative w-full overflow-hidden hidden lg:block">
            {/* ✅ Top Heading Bar */}
            <div className="absolute top-0 left-0 w-full bg-surface z-20"></div>

            {/* Sticky video wrapper */}
            <div className="sticky top-0 w-full h-screen">
                <video
                    ref={videoRef}
                    className="h-full w-full object-cover"
                    muted
                    playsInline
                    preload="metadata"
                >
                    <source src="/output_house.mp4" type="video/mp4" />
                </video>

                {/* Gradient */}
                <div
                    ref={gradientRef}
                    className="absolute inset-0 bg-gradient-to-b from-bg to-transparent z-5"
                />

                {/* Overlay Text */}
                <div className="absolute top-20 md:top-32 left-0 w-full z-10 flex justify-center">
                    <div
                        ref={textRef}
                        className="video-text-animated flex items-center gap-4 text-[30vw] md:text-[15vw] font-bold whitespace-nowrap"
                    >
                        <span className="part-1 text-primary">From installation</span>
                        <div className="part-2 flex items-center gap-4">
                            <span className="text-primary">─────</span>
                            <span className="text-white">to stocking</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;