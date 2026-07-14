'use client'
import React from 'react';
import { useEffect, useRef } from "react";
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WorkPageData, getImageUrl, getPublishedWorkCards } from '../../lib/work_payload';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(SplitText, ScrollTrigger);
}

interface HeroWorkSectionProps {
  data: WorkPageData;
}

export default function HeroWorkSection({ data }: HeroWorkSectionProps) {
  const pathname = usePathname();

  const titleRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLHeadingElement>(null);
  const stat1Ref = useRef<HTMLDivElement>(null);
  const stat2Ref = useRef<HTMLDivElement>(null);
  const galleryRefs = useRef<(HTMLDivElement | null)[]>([]);
  const ctaRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  // Filter published work cards and prepare image URLs
  const publishedCards = getPublishedWorkCards(data.workCards).map(card => ({
    ...card,
    imageUrl: getImageUrl(card.photo),
    alt: typeof card.photo === 'object' ? card.photo.alt : card.name
  }));

  // GSAP Animations
  useEffect(() => {
    if (!titleRef.current || !descriptionRef.current) return;

    const splitTitle = new SplitText(titleRef.current, { type: "chars, words" });
    const splitDescription = new SplitText(descriptionRef.current, { type: "words" });

    const tl = gsap.timeline();

    tl.from(splitTitle.words, {
      y: 100,
      opacity: 0,
      stagger: 0.05,
      ease: "power2.out",
      duration: 1.2
    });

    tl.from(splitDescription.words, {
      y: 50,
      opacity: 0,
      stagger: 0.02,
      ease: "power1.out",
      duration: 1,
    }, "-=0.8");

    if (stat1Ref.current && stat2Ref.current) {
      tl.from([stat1Ref.current, stat2Ref.current], {
        y: 50,
        opacity: 0,
        stagger: 0.2,
        ease: "power1.out",
        duration: 0.8,
      }, "-=0.5");
    }

    gsap.set(ctaRefs.current, { y: -20, opacity: 0 });

    const setupScrollTriggers = () => {
      galleryRefs.current.forEach((el) => {
        if (el) {
          gsap.fromTo(el,
            { y: 80, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1.2,
              ease: "power2.out",
              scrollTrigger: {
                trigger: el,
                start: "top 85%",
                end: "bottom 20%",
                toggleActions: "play none none none",
                refreshPriority: -1,
              }
            }
          );
        }
      });
      ScrollTrigger.refresh();
    };

    const timeoutId = setTimeout(setupScrollTriggers, 100);

    return () => {
      clearTimeout(timeoutId);
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleMouseEnter = (index: number) => {
    gsap.to(ctaRefs.current[index], { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" });
  };

  const handleMouseLeave = (index: number) => {
    gsap.to(ctaRefs.current[index], { y: -20, opacity: 0, duration: 0.4, ease: "power2.out" });
  };

  const links = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/work", label: "Work" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <section className="bg-surface text-text flex flex-col relative">
      {/* Vertical Lines - Only in this section */}
      <div className="absolute inset-0 hidden lg:block pointer-events-none">
        <div className="h-full w-full relative">
          <div className="absolute left-1/3 w-px bg-border h-full" />
          <div className="absolute left-2/3 w-px bg-border h-full" />
        </div>
      </div>
      {/* Hero Content */}
      <div className="relative z-10 container max-w-screen mx-auto px-8 2xl:px-12 3xl:px-16 flex-grow flex flex-col justify-center py-10">
        {/* Main Title */}
        <h1
          ref={titleRef}
          className="text-[7vw] font-bold leading-none mb-20 2xl:mb-28 3xl:mb-36">
          {data.h1}
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 2xl:gap-28 3xl:gap-36 items-start">
          {/* Left Column - Stats */}
          <div className="flex space-x-12 2xl:space-x-16 3xl:space-x-20">
            <div className="flex items-start" ref={stat1Ref}>
              <span className="text-accent text-xl 2xl:text-2xl 3xl:text-3xl font-bold mr-3 ">+</span>
              <div>
                <p className="text-xl 2xl:text-xl 3xl:text-xl font-regular">{data.perks.perk1}</p>
              </div>
            </div>
            <div className="flex items-start" ref={stat2Ref}>
              <span className="text-accent text-xl 2xl:text-2xl 3xl:text-3xl font-bold mr-3 ">+</span>
              <div>
                <p className="text-xl 2xl:text-xl 3xl:text-xl font-regular">{data.perks.perk2}</p>
              </div>
            </div>
          </div>

          {/* Right Column - Description */}
          <div>
            <h2
              ref={descriptionRef}
              className="text-xl sm:text-2xl md:text-3xl lg:text-4xl 2xl:text-5xl 3xl:text-6xl font-medium leading-snug text-text-muted mb-6 sm:mb-8 2xl:mb-10 3xl:mb-12"
            >
              {data.description}
            </h2>
          </div>
        </div>

        {/* Portfolio Gallery */}
        {publishedCards.length > 0 ? (
          <div className="mt-32 2xl:mt-40 3xl:mt-52 mb-20 2xl:mb-28 3xl:mb-36">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 2xl:gap-x-20 3xl:gap-x-28 gap-y-20 2xl:gap-y-28 3xl:gap-y-36">
              {publishedCards.map((card, index) => (
                <div
                  key={card.id}
                  className={`group relative ${index % 2 === 0 ? 'lg:-mt-20 2xl:-mt-24 3xl:-mt-32' : 'lg:mt-20 2xl:mt-24 3xl:mt-32'
                    }`}
                  ref={el => {
                    galleryRefs.current[index] = el;
                  }}
                  onMouseEnter={() => handleMouseEnter(index)}
                  onMouseLeave={() => handleMouseLeave(index)}
                >
                  <div className="relative aspect-[16/9] bg-surface rounded-lg overflow-hidden">
                    <Image
                      src={card.imageUrl}
                      alt={card.alt || card.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-4 2xl:mt-6 3xl:mt-8 flex justify-between items-center">
                    <div>
                      <h3 className="text-text text-sm 2xl:text-base 3xl:text-lg font-medium">
                        {String(index + 1).padStart(3, '0')}.{card.type.toUpperCase()} <span className="text-accent">•</span> {card.name}
                      </h3>
                    </div>
                    <Link
                      href={`/projects/${card.id}`}
                      ref={el => { ctaRefs.current[index] = el; }}
                      className="group relative flex items-center gap-3 2xl:gap-4 3xl:gap-5 px-5 2xl:px-6 3xl:px-8 py-2.5 2xl:py-3 3xl:py-4 text-sm 2xl:text-base 3xl:text-lg font-medium"
                    >
                      <span>See more</span>
                      <div className="relative flex items-center justify-center w-8 h-8 2xl:w-10 2xl:h-10 3xl:w-12 3xl:h-12 rounded-full border border-border bg-transparent group-hover:bg-transparent transition-colors duration-300 overflow-hidden">
                        <svg
                          className="absolute left-1/2 -translate-x-1/2 opacity-100 group-hover:opacity-0 transition-all duration-300"
                          width="16" height="16" viewBox="0 0 24 24" fill="none"
                        >
                          <path d="M4 12H20M20 12L14 6M20 12L14 18"
                            stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <svg
                          className="absolute left-full opacity-0 group-hover:left-1/2 group-hover:opacity-100 -translate-x-1/2 transition-all duration-300"
                          width="16" height="16" viewBox="0 0 24 24" fill="none"
                        >
                          <path d="M4 12H20M20 12L14 6M20 12L14 18"
                            stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-32 2xl:mt-40 3xl:mt-52 mb-20 2xl:mb-28 3xl:mb-36 text-center">
            <p className="text-text-subtle text-base 2xl:text-lg 3xl:text-xl">No published work available at the moment.</p>
          </div>
        )}
      </div>
    </section>
  );
}