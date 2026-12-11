'use client'
import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { AboutPageData, getImageUrl } from '../../lib/static_data';
import SplitTextReveal from '../SplitTextReveal';
import { useTransitionContext } from '../TransitionProvider';

interface HeroAboutSectionProps {
    data: AboutPageData;
}

export default function HeroAboutSection({ data }: HeroAboutSectionProps) {
    const { isTransitionComplete } = useTransitionContext();
    const ctaRefs = useRef<(HTMLLinkElement | null)[]>([]);
    const imgRef = useRef<HTMLImageElement>(null);

    useEffect(() => {
        if (!isTransitionComplete) return;

        // Animate image scaling from center on page load
        if (imgRef.current) {
            gsap.fromTo(imgRef.current,
                { scale: 0, opacity: 0 },
                {
                    scale: 1,
                    opacity: 1,
                    ease: "power2.out",
                    duration: 1.2,
                    delay: 0.5,
                    transformOrigin: "center center"
                }
            );
        }

        gsap.set(ctaRefs.current, { y: -20, opacity: 0 });
    }, [isTransitionComplete]);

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
                    {isTransitionComplete ? (
<SplitTextReveal
                            text={data.hero_h1}
                            className="text-[8vw] font-bold leading-none mb-8 lg:mb-12"
                            as="h1"
                            delay={1}
                            duration={0.8}
                            stagger={0.02}
                            ease="power3.out"
                        />
) : (
<h1 className="text-[8vw] font-bold leading-none mb-8 lg:mb-12 opacity-0">{data.hero_h1}</h1>
)}
                </div>

                <div className="w-full relative overflow-hidden">
                    <Image
                        ref={imgRef}
                        src={getImageUrl(data.hero_photo)}
                        priority
                        width={1920}
                        height={1080}
                        sizes="(max-width: 2500px) 100vw, 2500px"
                        alt="Hero"
                        className="img_full w-full h-auto object-contain"
                        style={{ opacity: 0 }}
                    />
                </div>
            </div>
        </section>
    );
}