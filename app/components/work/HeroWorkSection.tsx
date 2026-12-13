'use client'
import React from 'react';
import { useEffect, useRef } from "react";
import Link from 'next/link';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WorkPageData, getImageUrl, getPublishedWorkCards } from '../../lib/static_data';
import SplitTextReveal from '../SplitTextReveal';
import { useTransitionContext } from '../TransitionProvider';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Title + "See more" reveal on hover only where hovering exists (large screens with a mouse).
// On phones/tablets they stay visible all the time.
const HOVER_REVEAL_MQ = "(min-width: 1024px) and (hover: hover)";

interface HeroWorkSectionProps {
  data: WorkPageData;
}

export default function HeroWorkSection({ data }: HeroWorkSectionProps) {
  const { isTransitionComplete } = useTransitionContext();

  const stat1Ref = useRef<HTMLDivElement>(null);
  const stat2Ref = useRef<HTMLDivElement>(null);
  const galleryRefs = useRef<(HTMLDivElement | null)[]>([]);
  const ctaRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const titleRefs = useRef<(HTMLHeadingElement | null)[]>([]);

  // Filter published work cards and prepare image URLs
  const publishedCards = getPublishedWorkCards(data.workCards).map(card => ({
    ...card,
    imageUrl: getImageUrl(card.photo),
    alt: typeof card.photo === 'object' ? card.photo.alt : card.alt ?? card.name
  }));

  // GSAP Animations
  useEffect(() => {
    if (!isTransitionComplete) return;

    // scope everything to this component: a global ScrollTrigger.getAll().kill() here
    // used to destroy the triggers of sibling sections (e.g. the CTA buttons below)
    const ctx = gsap.context(() => {});

    ctx.add(() => {
    const tl = gsap.timeline();

    if (stat1Ref.current && stat2Ref.current) {
      tl.fromTo([stat1Ref.current, stat2Ref.current],
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.2,
          ease: "power3.out",
          duration: 0.8,
          delay: 0.5,
        }
      );
    }
    });

    // Hide title + CTA until hover, only on hover-capable large screens.
    // When the query stops matching (e.g. resize to mobile) they are made visible again.
    const mm = gsap.matchMedia();
    mm.add(HOVER_REVEAL_MQ, () => {
      const ctas = ctaRefs.current.filter(Boolean);
      const titles = titleRefs.current.filter(Boolean);
      gsap.set(ctas, { y: -20, opacity: 0 });
      gsap.set(titles, { y: 20, opacity: 0 });
      return () => {
        gsap.killTweensOf([...ctas, ...titles]);
        gsap.set([...ctas, ...titles], { clearProps: "transform,opacity" });
      };
    });

    const setupScrollTriggers = () => ctx.add(() => {
      galleryRefs.current.forEach((el) => {
        if (el) {
          gsap.fromTo(el,
            { y: 80, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1.2,
              ease: "power3.out",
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
    });

    const timeoutId = setTimeout(setupScrollTriggers, 100);

    return () => {
      clearTimeout(timeoutId);
      mm.revert();
      ctx.revert();
    };
  }, [isTransitionComplete]);

  useEffect(() => {
    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const canHoverReveal = () => window.matchMedia(HOVER_REVEAL_MQ).matches;

  const handleMouseEnter = (index: number) => {
    if (!canHoverReveal()) return;
    gsap.to(ctaRefs.current[index], { y: 0, opacity: 1, duration: 0.4, ease: "power3.out" });
    gsap.to(titleRefs.current[index], { y: 0, opacity: 1, duration: 0.4, ease: "power3.out" });
  };

  const handleMouseLeave = (index: number) => {
    if (!canHoverReveal()) return;
    gsap.to(ctaRefs.current[index], { y: -20, opacity: 0, duration: 0.4, ease: "power3.out" });
    gsap.to(titleRefs.current[index], { y: 20, opacity: 0, duration: 0.4, ease: "power3.out" });
  };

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
      <div className="relative z-10 container max-w-screen mx-auto px-8 2xl:px-12 3xl:px-16 flex-grow flex flex-col justify-center pb-12 md:pb-20">
        {/* Main Title */}
        {isTransitionComplete ? (
<SplitTextReveal
            text={data.h1}
            className="hero-title mb-10"
            as="h1"
          />
) : (
<h1 className="hero-title mb-10 opacity-0">{data.h1}</h1>
)}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 2xl:gap-28 3xl:gap-36 items-start">
          {/* Left Column - Stats */}
          <div className="flex space-x-12 2xl:space-x-16 3xl:space-x-20">
            <div className="flex items-start" ref={stat1Ref} style={{ opacity: 0 }}>
              <span aria-hidden="true" className="text-primary text-xl 2xl:text-2xl 3xl:text-3xl font-bold mr-3 ">+</span>
              <div>
                <p className="text-xl 2xl:text-xl 3xl:text-xl font-regular">{data.perks.perk1}</p>
              </div>
            </div>
            <div className="flex items-start" ref={stat2Ref} style={{ opacity: 0 }}>
              <span aria-hidden="true" className="text-primary text-xl 2xl:text-2xl 3xl:text-3xl font-bold mr-3 ">+</span>
              <div>
                <p className="text-xl 2xl:text-xl 3xl:text-xl font-regular">{data.perks.perk2}</p>
              </div>
            </div>
          </div>

          {/* Right Column - Description */}
          <div>
            {isTransitionComplete && (
              <SplitTextReveal
                text={data.description}
                className="text-xl sm:text-2xl md:text-3xl lg:text-4xl 2xl:text-5xl 3xl:text-6xl font-medium leading-snug text-text-muted mb-6 sm:mb-8 2xl:mb-10 3xl:mb-12"
                as="h2"
              />
            )}
          </div>
        </div>

        {/* Portfolio Gallery */}
        {publishedCards.length > 0 ? (
          <div className="section-y">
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
                  <div className="relative aspect-[16/9] rounded-lg overflow-hidden">
                    <Image
                      src={card.imageUrl}
                      alt={card.alt || card.name}
                      fill
                      className="object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-4 flex justify-between items-center">
                    <div>
                      <h3
                        ref={el => { titleRefs.current[index] = el; }}
                        className="text-text text-sm 2xl:text-base 3xl:text-lg font-medium"
                      >
                        {String(index + 1).padStart(3, '0')}.{card.type.toUpperCase()} <span aria-hidden="true" className="text-primary">•</span> {card.name}
                      </h3>
                    </div>
                    <Link
                      href={`/work/${card.id}`}
                      // ::after stretches over the whole card (the nearest `relative` ancestor), so image + title are clickable too.
                      // The Link itself must never get a transform (that would shrink the ::after to the button),
                      // so the hover slide animates the inner span instead.
                      aria-label={`See more about ${card.name}`}
                      className="group block after:absolute after:inset-0 after:z-10 after:content-[''] px-5 2xl:px-6 3xl:px-8 py-2.5 2xl:py-3 3xl:py-4 text-sm 2xl:text-base 3xl:text-lg font-medium"
                    >
                      <span
                        ref={el => { ctaRefs.current[index] = el; }}
                        className="flex items-center gap-3 2xl:gap-4 3xl:gap-5"
                      >
                      <span>See more</span>
                      <span className="relative flex items-center justify-center w-8 h-8 2xl:w-10 2xl:h-10 3xl:w-12 3xl:h-12 rounded-full border border-border bg-transparent group-hover:bg-transparent transition-colors duration-300 overflow-hidden">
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
                      </span>
                      </span>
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