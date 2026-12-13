"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitTextReveal from "../SplitTextReveal";
import Link from "next/link";
import { getImageUrl, getPublishedWorkCards, staticWorkData } from "../../lib/static_data";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

const cards = getPublishedWorkCards(staticWorkData.workCards);

const Projects = () => {
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const ctx = gsap.context(() => {
            gsap.utils.toArray<HTMLElement>(".project-card").forEach((card, i) => {
                gsap.fromTo(
                    card,
                    { opacity: 0, y: 60 },
                    {
                        opacity: 1,
                        y: 0,
                        ease: "power3.out",
                        duration: 1,
                        delay: i * 0.1,
                        scrollTrigger: { trigger: card, start: "top 85%" },
                    }
                );
            });
        }, section);
        return () => ctx.revert();
    }, []);

    return (
        <div
            ref={sectionRef}
            className="bg-surface section-y px-4 sm:px-6 lg:px-12 xl:px-16 2xl:px-20 text-white"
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

            <p className="max-w-3xl text-text-muted text-base sm:text-lg xl:text-xl 2xl:text-2xl mb-10 xl:mb-12">
                Vendooz machines are installed across IIT Gandhinagar, from the library to the Hiqom, Ijokha and Jurqia hostels, along with the Awaas hostel at EDII and the Jeet Royal hostel outside the campus.
            </p>

            {/* Projects */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 xl:gap-12 2xl:gap-16 max-w-screen mx-auto">
                {cards.map((card, i) => (
                    <Link key={card.id} href={`/work/${card.id}`} className="project-card group block">
                        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg">
                            <Image
                                src={getImageUrl(card.photo)}
                                alt={card.alt || card.name}
                                fill
                                sizes="(min-width: 768px) 33vw, 100vw"
                                className="object-contain transition-transform duration-500 group-hover:scale-105"
                            />
                        </div>
                        <div className="mt-5 space-y-1 xl:space-y-2">
                            <p className="text-sm xl:text-base uppercase tracking-wide text-text-muted">
                                {String(i + 1).padStart(3, "0")} <span aria-hidden="true" className="text-primary">•</span> {card.type}
                            </p>
                            <h3 className="text-lg sm:text-xl xl:text-2xl 2xl:text-3xl text-text font-bold group-hover:text-primary transition-colors">
                                {card.name}
                            </h3>
                            {card.location && (
                                <p className="text-text-muted text-sm sm:text-base xl:text-lg">{card.location}</p>
                            )}
                        </div>
                    </Link>
                ))}
            </div>

            {/* See All Projects Button */}
            <div className="pt-10 xl:pt-14 flex justify-start">
                <Link
                    href="/work"
                    className="about-cta group relative flex items-center gap-3 sm:gap-4 xl:gap-5 2xl:gap-6 px-5 sm:px-6 xl:px-7 2xl:px-9 py-2.5 sm:py-3 xl:py-3.5 2xl:py-4 rounded-full border border-gray-700 bg-surface-2 text-text text-sm sm:text-base xl:text-lg 2xl:text-xl font-medium transition-all duration-300 hover:bg-surface"
                >
                    <span>See all projects</span>
                    <div className="relative flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 xl:w-12 xl:h-12 2xl:w-14 2xl:h-14 rounded-full bg-surface group-hover:bg-surface-2 transition-colors duration-300 overflow-hidden">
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
    );
};

export default Projects;
