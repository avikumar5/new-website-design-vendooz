"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitTextReveal from "../SplitTextReveal";
import Link from "next/link";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}



const Projects = () => {
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;



        const img = section.querySelector(".project-image");
        if (img) {
            gsap.fromTo(
                img,
                { opacity: 0, y: 60 },
                {
                    opacity: 1,
                    y: 0,
                    ease: "power3.out",
                    duration: 1,
                    scrollTrigger: {
                        trigger: img,
                        start: "top 85%",
                    },
                }
            );
        }
    }, []);

    return (
        <div
            ref={sectionRef}
            className="bg-surface py-12 md:py-20 px-4 sm:px-6 lg:px-12 xl:px-16 2xl:px-20 text-white"
        >
            {/* Header Section */}
            <div className="relative flex items-center gap-3 xl:gap-4 2xl:gap-5 mb-10 xl:mb-12 2xl:mb-16">
                <div className="w-3 h-3 xl:w-4 xl:h-4 2xl:w-5 2xl:h-5 rounded-full bg-primary"></div>
                <SplitTextReveal
                    text="Our Projects"
                    className="text-base sm:text-lg xl:text-xl 2xl:text-2xl text-text font-bold"
                    as="span"
                    triggerOnScroll={true}
                />
                <div className="flex-1 h-px bg-border ml-4 sm:ml-6 xl:ml-8 2xl:ml-10 max-w-full"></div>
            </div>

            {/* Main Project Display */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-8 xl:gap-12 2xl:gap-16 max-w-screen mx-auto items-center">
                {/* Project Image */}
                <div className="lg:col-span-2">
                    <div className="relative overflow-hidden">
                        <Image
                            src="/Professional.avif"
                            alt="Cashless Smart Vending machines installation"
                            className="project-image object-cover w-full h-auto"
                            width={1200}
                            height={600}
                            priority
                        />
                    </div>
                </div>

                {/* Project Details */}
                <div className="space-y-6 xl:space-y-8 2xl:space-y-10">
                    <div>
                        <h2 className="text-lg sm:text-xl xl:text-2xl 2xl:text-3xl mb-4 xl:mb-5 2xl:mb-6">
                            <SplitTextReveal
                                text="Metro Station Cashless Setup"
                                className="text-base sm:text-lg xl:text-xl 2xl:text-2xl text-text font-bold"
                                as="span"
                                triggerOnScroll={true}
                                delay={1}
                                duration={0.8}
                                stagger={0.02}
                                ease="power3.out"
                            />
                        </h2>
                        <div className="space-y-1 xl:space-y-2 text-text-muted text-sm sm:text-base xl:text-lg 2xl:text-xl">
                            <SplitTextReveal
                                text="Transportation Hub"
                                className="block"
                                as="p"
                                triggerOnScroll={true}
                                delay={1}
                                duration={0.8}
                                stagger={0.02}
                                ease="power3.out"
                            />
                            <SplitTextReveal
                                text="2024"
                                className="block"
                                as="p"
                                triggerOnScroll={true}
                                delay={1}
                                duration={0.8}
                                stagger={0.02}
                                ease="power3.out"
                            />
                            <SplitTextReveal
                                text="Central Hub"
                                className="block"
                                as="p"
                                triggerOnScroll={true}
                                delay={1}
                                duration={0.8}
                                stagger={0.02}
                                ease="power3.out"
                            />
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="flex gap-4 xl:gap-5 2xl:gap-6 pt-6 sm:pt-8 xl:pt-10 2xl:pt-12">
                        {/* Left arrow */}
                        <button className="hover:opacity-70 transition-opacity group relative overflow-hidden">
                            <svg
                                className="opacity-100 group-hover:opacity-0 transition-all duration-300 w-6 h-6 xl:w-7 xl:h-7 2xl:w-9 2xl:h-9"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M20 12H4M4 12L10 6M4 12L10 18"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                            <svg
                                className="absolute top-0 right-full opacity-0 group-hover:left-0 group-hover:opacity-100 transition-all duration-300 w-6 h-6 xl:w-7 xl:h-7 2xl:w-9 2xl:h-9"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M20 12H4M4 12L10 6M4 12L10 18"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </button>

                        {/* Right arrow */}
                        <button className="hover:opacity-70 transition-opacity group relative overflow-hidden">
                            <svg
                                className="opacity-100 w-6 h-6 xl:w-7 xl:h-7 2xl:w-9 2xl:h-9"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M4 12H20M20 12L14 6M20 12L14 18"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </button>
                    </div>

                    {/* See All Projects Button - Now below arrows */}
                    <div className="pt-30">
                        <div className="flex justify-start mt-6 lg:mt-0">
                            <Link
                                href="/projects"
                                className="about-cta group relative flex items-center gap-3 sm:gap-4 xl:gap-5 2xl:gap-6 px-5 sm:px-6 xl:px-7 2xl:px-9 py-2.5 sm:py-3 xl:py-3.5 2xl:py-4 rounded-full border border-gray-700 bg-surface-2 text-text text-sm sm:text-base xl:text-lg 2xl:text-xl font-medium transition-all duration-300 hover:bg-surface"
                            >
                                <span>See all projects</span>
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
            </div>
        </div>
    );
};

export default Projects;