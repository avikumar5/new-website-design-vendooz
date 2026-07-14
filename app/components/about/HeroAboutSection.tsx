'use client'
import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AboutPageData, getImageUrl } from '../../lib/about_payload';

// Register GSAP plugins
if (typeof window !== 'undefined') {
    gsap.registerPlugin(SplitText, ScrollTrigger);
}

interface HeroAboutSectionProps {
    data: AboutPageData;
}

export default function HeroAboutSection({ data }: HeroAboutSectionProps) {
    const pathname = usePathname();
    const titleRef = useRef<HTMLHeadingElement>(null);
    const ctaRefs = useRef<(HTMLLinkElement | null)[]>([]);
    const imgRef = useRef<HTMLImageElement>(null);

    useEffect(() => {
        if (!titleRef.current) return;

        const splitTitle = new SplitText(titleRef.current, { type: "chars, words" });

        // Animate hero text coming up from bottom on page load
        gsap.from(splitTitle.chars, {
            y: 100,
            opacity: 0,
            stagger: 0.02,
            ease: "power3.out",
            duration: 0.8,
            delay: 0.2
        });

        // Animate image scaling from center on page load
        if (imgRef.current) {
            gsap.from(imgRef.current, {
                scale: 0,
                opacity: 0,
                ease: "power2.out",
                duration: 1.2,
                delay: 0.5,
                transformOrigin: "center center"
            });
        }

        gsap.set(ctaRefs.current, { y: -20, opacity: 0 });

        // Cleanup function
        return () => {
            splitTitle.revert();
        };
    }, []);

    const links = [
        { href: "/", label: "Home" },
        { href: "/services", label: "Services" },
        { href: "/work", label: "Work" },
        { href: "/about", label: "About" },
        { href: "/contact", label: "Contact" },
    ];

    return (
        <section className="bg-surface text-text flex flex-col relative">
            {/* Vertical Lines */}
            <div className="absolute inset-0 hidden lg:block -z-10">
                <div className="h-full w-full relative">
                    <div className="absolute left-1/3 w-px bg-border h-full" />
                    <div className="absolute left-2/3 w-px bg-border h-full" />
                </div>
            </div>
            {/* Hero Content */}
            <div className="relative z-10 flex flex-col">
                <div className="px-14 max-w-screen mx-auto w-full overflow-hidden">
                    <h1
                        ref={titleRef}
                        className="text-[8vw] font-bold leading-none mb-8 lg:mb-12">
                        {data.hero_h1}
                    </h1>
                </div>

                <div className="w-full relative overflow-hidden">
                    <img
                        ref={imgRef}
                        src={getImageUrl(data.hero_photo)}
                        loading="eager"
                        sizes="(max-width: 2500px) 100vw, 2500px"
                        alt="Hero"
                        className="img_full w-full h-auto object-contain"
                    />
                </div>
            </div>
        </section>
    );
}