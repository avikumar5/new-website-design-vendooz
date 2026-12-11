'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ConstructionCard {
  title: string;
  photos: Array<{
    photo: {
      url: string;
      alt?: string;
    };
  }>;
  description: string;
  bullet_points: Array<{ point: string }>;
}

interface ConstructionServiceProps {
  constructionCards: ConstructionCard[];
}

const ConstructionService: React.FC<ConstructionServiceProps> = ({ constructionCards }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [isLargeScreen, setIsLargeScreen] = useState(false);
  const [activeSlides, setActiveSlides] = useState<number[]>([0, 0, 0]);
  const [progress, setProgress] = useState<number[]>([0, 0, 0]);
  const intervalRefs = useRef<(NodeJS.Timeout | null)[]>([null, null, null]);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsLargeScreen(window.innerWidth >= 1024);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);

    return () => {
      window.removeEventListener('resize', checkScreenSize);
    };
  }, []);

  useEffect(() => {
    if (!isLargeScreen) return;

    const container = containerRef.current;
    const cardsContainer = cardsContainerRef.current;
    const cards = cardsRef.current.filter(Boolean);

    if (!container || !cardsContainer || cards.length === 0) return;

    const ctx = gsap.context(() => {
      cards.forEach((card, index) => {
        if (index > 0) {
          gsap.set(card, {
            yPercent: 100,
            scale: 1,
            borderRadius: "0px"
          });
        }
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: () => `+=${(cards.length - 1) * 500 + 200}vh`,
          pin: cardsContainer,
          scrub: true,
          anticipatePin: 1,
          refreshPriority: -1,
          invalidateOnRefresh: true,
        },
        defaults: { ease: "none" }
      });

      cards.forEach((card, index) => {
        if (index > 0) {
          tl.to({}, { duration: 200 }, `card${index - 1}-end`);
          tl.to(card, {
            yPercent: 0,
            duration: 300,
          }, `card${index}-start`);
        }
      });

      tl.to({}, { duration: 200 });

    }, container);

    return () => {
      ctx.revert();
    };
  }, [isLargeScreen, constructionCards]);

  // Automatic slideshow with progress animation
  useEffect(() => {
    const SLIDE_DURATION = 5000; // 5 seconds per slide
    const PROGRESS_INTERVAL = 50; // Update progress every 50ms

    constructionCards.forEach((card, cardIndex) => {
      const totalSlides = card.photos?.length || 0;
      if (totalSlides <= 1) return;

      // Clear existing interval
      if (intervalRefs.current[cardIndex]) {
        clearInterval(intervalRefs.current[cardIndex]!);
      }

      let currentProgress = 0;

      intervalRefs.current[cardIndex] = setInterval(() => {
        currentProgress += (PROGRESS_INTERVAL / SLIDE_DURATION) * 100;

        if (currentProgress >= 100) {
          currentProgress = 0;
          // Move to next slide
          setActiveSlides(prev => {
            const newSlides = [...prev];
            newSlides[cardIndex] = (newSlides[cardIndex] + 1) % totalSlides;
            return newSlides;
          });
        }

        setProgress(prev => {
          const newProgress = [...prev];
          newProgress[cardIndex] = currentProgress;
          return newProgress;
        });
      }, PROGRESS_INTERVAL);
    });

    const currentIntervals = intervalRefs.current;

    // Cleanup intervals
    return () => {
      currentIntervals.forEach(interval => {
        if (interval) clearInterval(interval);
      });
    };
  }, [constructionCards]);

  const handleLineClick = (cardIndex: number, slideIndex: number) => {
    // Change to the clicked slide
    setActiveSlides(prev => {
      const newSlides = [...prev];
      newSlides[cardIndex] = slideIndex;
      return newSlides;
    });

    // Reset progress for the card
    setProgress(prev => {
      const newProgress = [...prev];
      newProgress[cardIndex] = 0;
      return newProgress;
    });

    // Clear and restart the interval for this card
    if (intervalRefs.current[cardIndex]) {
      clearInterval(intervalRefs.current[cardIndex]!);
    }

    const SLIDE_DURATION = 5000;
    const PROGRESS_INTERVAL = 50;
    const totalSlides = constructionCards[cardIndex]?.photos?.length || 0;
    let currentProgress = 0;

    intervalRefs.current[cardIndex] = setInterval(() => {
      currentProgress += (PROGRESS_INTERVAL / SLIDE_DURATION) * 100;

      if (currentProgress >= 100) {
        currentProgress = 0;
        setActiveSlides(prev => {
          const newSlides = [...prev];
          newSlides[cardIndex] = (newSlides[cardIndex] + 1) % totalSlides;
          return newSlides;
        });
      }

      setProgress(prev => {
        const newProgress = [...prev];
        newProgress[cardIndex] = currentProgress;
        return newProgress;
      });
    }, PROGRESS_INTERVAL);
  };

  const renderServiceCard = (card: ConstructionCard, index: number) => {
    const currentSlide = activeSlides[index] || 0;
    const totalSlides = card.photos?.length || 0;
    const currentProgress = progress[index] || 0;

    return (
      <div
        key={index}
        ref={(el) => {
          if (el !== null) {
            cardsRef.current[index] = el;
          }
        }}
        className={`w-full h-full overflow-hidden ${isLargeScreen ? 'absolute inset-0' : 'relative'}`}
      >
        <div className="bg-surface text-secondary section-y px-6 2xl:px-10 3xl:px-14 flex items-center">
          <div className="max-w-screen mx-auto w-full">
            <div className="flex items-center mb-8 2xl:mb-10 3xl:mb-12">
              <div className="w-3 h-3 2xl:w-4 2xl:h-4 3xl:w-5 3xl:h-5 bg-primary rounded-full mr-4 2xl:mr-5 3xl:mr-6"></div>
              <p className="text-lg 2xl:text-xl 3xl:text-2xl font-medium text-secondary">Our construction zones</p>
            </div>

            <h2 className="text-xl md:text-3xl lg:text-4xl 2xl:text-5xl 3xl:text-6xl 4xl:text-7xl font-bold mb-8 2xl:mb-10 3xl:mb-14 leading-tight">
              {card.title}
            </h2>

            <div className="grid lg:grid-cols-2 gap-12 2xl:gap-16 3xl:gap-20 items-center">
              {/* Image Section */}
              <div className="relative">
                <div className="relative w-full h-64 md:h-80 lg:h-96 2xl:h-[28rem] 3xl:h-[36rem] overflow-hidden">
                  {card.photos && card.photos.length > 0 ? (
                    <Image
                      src={card.photos[currentSlide]?.photo?.url || '/placeholder.jpg'}
                      alt={card.photos[currentSlide]?.photo?.alt || card.title}
                      fill
                      className="object-cover transition-opacity duration-500"
                      key={currentSlide}
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-500 flex items-center justify-center">
                      <span className="text-gray-600 text-base 2xl:text-lg 3xl:text-xl">No image available</span>
                    </div>
                  )}
                </div>

                {/* Automatic Progress Lines */}
                {totalSlides > 1 && (
                  <div className="flex gap-2 2xl:gap-3 3xl:gap-4 mt-6 w-full">
                    {Array.from({ length: totalSlides }).map((_, i) => (
                      <button
                        key={i}
                        onClick={() => handleLineClick(index, i)}
                        className="flex-1 h-0.5 bg-gray-700 overflow-hidden relative cursor-pointer hover:bg-gray-600 transition-colors duration-200"
                        aria-label={`Go to slide ${i + 1}`}
                      >
                        <div
                          className="absolute inset-0 bg-white transition-all duration-100 ease-linear origin-left"
                          style={{
                            transform: `scaleX(${i === currentSlide ? currentProgress / 100 : i < currentSlide ? 1 : 0})`,
                          }}
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Content Section */}
              <div className="space-y-8 2xl:space-y-10 3xl:space-y-12">
                <p className="text-sm md:text-md 2xl:text-lg 3xl:text-xl 4xl:text-2xl leading-relaxed text-secondary">
                  {card.description}
                </p>

                {/* Services List */}
                {card.bullet_points && card.bullet_points.length > 0 && (
                  <div className="space-y-4 2xl:space-y-5 3xl:space-y-6">
                    {card.bullet_points.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-center">
                        <div className="w-2 h-2 2xl:w-3 2xl:h-3 3xl:w-4 3xl:h-4 bg-primary rounded-full mr-4 2xl:mr-5 3xl:mr-6"></div>
                        <span className="text-sm 2xl:text-base 3xl:text-lg 4xl:text-xl text-secondary">{item.point}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* CTA Button */}
                <div className="pt-2 2xl:pt-3 3xl:pt-4">
                  <Link
                    href="/work"
                    className="about-cta group relative inline-flex items-center gap-3 sm:gap-4 xl:gap-5 2xl:gap-6 px-5 sm:px-6 xl:px-7 2xl:px-9 py-2.5 sm:py-3 xl:py-3.5 2xl:py-4 rounded-full border border-gray-700 bg-surface-2 text-text text-sm sm:text-base xl:text-lg 2xl:text-xl font-medium transition-all duration-300 hover:bg-surface"
                  >
                    <span>See more projects</span>
                    <div className="relative flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 xl:w-12 xl:h-12 2xl:w-14 2xl:h-14 rounded-full bg-surface group-hover:bg-surface-2 transition-colors duration-300 overflow-hidden">
                      <svg
                        className="absolute left-1/2 -translate-x-1/2 opacity-100 group-hover:opacity-0 transition-all duration-300 w-5 h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7"
                        viewBox="0 0 24 24" fill="none"
                      >
                        <path d="M4 12H20M20 12L14 6M20 12L14 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <svg
                        className="absolute left-full opacity-0 group-hover:left-1/2 group-hover:opacity-100 -translate-x-1/2 transition-all duration-300 w-5 h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7"
                        viewBox="0 0 24 24" fill="none"
                      >
                        <path d="M4 12H20M20 12L14 6M20 12L14 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Show message if no cards available
  if (!constructionCards || constructionCards.length === 0) {
    return (
      <div className="w-full bg-slate-800 section-y text-center">
        <p className="text-gray-300 text-base 2xl:text-lg 3xl:text-xl">No construction zones available at the moment.</p>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="w-full">
      <div
        ref={cardsContainerRef}
        className={`w-full ${isLargeScreen
          ? 'relative h-screen overflow-hidden'
          : 'space-y-0'
          }`}
      >
        {constructionCards.map((card, index) => renderServiceCard(card, index))}
      </div>
    </div>
  );
};

export default ConstructionService;