// components/services/HeroServiceSection.tsx
"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTransitionContext } from "../TransitionProvider";
import SplitTextReveal from "../SplitTextReveal";
import React from "react";

gsap.registerPlugin(ScrollTrigger);

interface HeroServiceSectionProps {
  heroHeadings: Array<{ text: string }>;
  sideTexts: Array<{ text: string }>;
  cardData: Array<{
    title: string;
    description: string;
  }>;
}

const STEP_LABELS = ["Envision it", "Design it", "Build it"];

export default function HeroServiceSection({
  heroHeadings,
  sideTexts,
  cardData,
}: HeroServiceSectionProps) {
  // Map CMS data to service data format
  const serviceData = cardData.map((card, index) => ({
    title: card.title,
    description: card.description,
    bgColor: ["#e3ecf0", "#FAFAE4", "#202a30"][index],
    textColor: ["#1f4a5f", "#1f4a5f", "#c7d7e3"][index],
    label: STEP_LABELS[index],
  }));

  const { isTransitionComplete } = useTransitionContext();
  const lineRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);
  const blockRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  const labelWrapperRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelTextRef = useRef<HTMLSpanElement>(null);

  const setBlockRef = (index: number) => (el: HTMLDivElement | null) => {
    blockRefs.current[index] = el;
  };

  const setLineRef = (index: number) => (el: HTMLDivElement | null) => {
    lineRefs.current[index] = el;
  };

  // Check screen size
  useEffect(() => {
    const checkScreenSize = () => {
      setIsSmallScreen(window.innerWidth < 1024);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  // Desktop: one pinned, scrubbed timeline. Block positions are pure CSS (25% rows),
  // so nothing is measured in JS and a resize can't leave stale pixel values.
  useEffect(() => {
    if (!isTransitionComplete || isSmallScreen) return;

    const labels = STEP_LABELS;

    const ctx = gsap.context(() => {
      const stepStart: number[] = []; // timeline time at which each step's block slides in
      const changeLabel = (tl: gsap.core.Timeline) => {
        // derive the label from the playhead, so scrolling back up restores the previous label
        const t = tl.time();
        let step = 0;
        stepStart.forEach((start, i) => {
          if (t >= start) step = i;
        });
        const el = labelTextRef.current;
        if (el && el.textContent !== labels[step]) el.textContent = labels[step];
      };

      const tl: gsap.core.Timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=500%",
          pin: true, // pin and scrub on the same trigger, so they can't drift apart
          scrub: 1.5,
          invalidateOnRefresh: true,
        },
        onUpdate: () => changeLabel(tl),
      });

      tl.to(".hero-bg img", { opacity: 0 }, 0)
        .to(lineRefs.current, { opacity: 0.8, stagger: 0.2 }, 0)
        .to([".h2-left", ".h2-right"], { color: "#000000" }, 0)
        .to(".side-text", { opacity: 0 }, 0.1)
        .to([labelWrapperRef.current], { opacity: 1 }, 0.2);

      const gap = 0.5;
      const slideIn = (i: number, position: string | number, extra?: () => void) => {
        tl.to(blockRefs.current[i], { x: "0%" }, position);
        stepStart[i] = (tl.recent() as gsap.core.Tween).startTime(); // tl.to() returns the timeline; recent() is the tween just added
        tl.to(labelWrapperRef.current, { x: `${25 * (i + 1)}vw`, duration: 0.8 }, "<");
        extra?.();
      };

      slideIn(0, 0.5, () => {
        tl.to(".h2-left", { x: "-100vw" }, "<");
        tl.to(".h2-right", { x: "100vw" }, "<");
      });
      slideIn(1, `+=${gap}`);
      slideIn(2, `+=${gap}`, () => {
        tl.to(".h2-left", { x: "-200vw" }, "<");
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isTransitionComplete, isSmallScreen]);

  const getLabelsForSlide = (slideIndex: number) => {
    return serviceData.slice(slideIndex).map((s) => s.label);
  };

  const handleSlideChange = (direction: "next" | "prev") => {
    if (direction === "next" && currentSlide < 2) {
      setCurrentSlide(currentSlide + 1);
    } else if (direction === "prev" && currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      handleSlideChange("next");
    } else if (isRightSwipe) {
      handleSlideChange("prev");
    }
  };

  return (
    <>
      <section ref={sectionRef} className="relative w-full overflow-hidden">
        <div className="absolute inset-0 z-0 hero-bg bg-white">
          <Image
            src="/hero-bg.avif"
            alt="Smart vending machine installation"
            fill
            className="object-cover"
            priority
          />
        </div>

        {!isSmallScreen && (
          <>
            <div className="absolute inset-0 z-20 pointer-events-none">
              {serviceData.map((data, i) => (
                <div
                  key={i}
                  ref={setBlockRef(i)}
                  className="absolute left-0 w-full opacity-100"
                  style={{
                    top: `${25 * (i + 1)}%`,
                    height: "25%",
                    backgroundColor: data.bgColor,
                    color: data.textColor,
                    transform: "translateX(100%)",
                    transformOrigin: "left top",
                  }}
                >
                  <div className="h-full w-full flex items-start py-14 px-8 lg:px-16 2xl:px-20 3xl:px-28">
                    <div className="w-full max-w-screen mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 2xl:gap-16 3xl:gap-20">
                      <div className="lg:col-span-1">
                        <h3 className="text-2xl lg:text-4xl 2xl:text-5xl 3xl:text-6xl 4xl:text-7xl font-bold leading-tight">
                          {data.title}
                        </h3>
                      </div>
                      <div className="lg:col-span-2 flex items-start gap-3">
                        <div
                          className="w-2 h-2 rounded-full flex-shrink-0 mt-2"
                          style={{ backgroundColor: data.textColor }}
                        />
                        <p className="text-base lg:text-md 2xl:text-lg 3xl:text-xl 4xl:text-2xl leading-relaxed font-light">
                          {data.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="absolute inset-0 z-30 pointer-events-none">
              {[25, 50, 75].map((percent, i) => (
                <div
                  key={i}
                  ref={setLineRef(i)}
                  className="absolute left-0 w-full border-t border-grey-2000 opacity-30"
                  style={{ top: `${percent}%` }}
                />
              ))}
            </div>

            <div className="absolute inset-0 z-15 pointer-events-none">
              <div
                className="max-w-screen mx-auto relative h-full"
                style={{ zIndex: 1 }}
              >
                <div
                  ref={labelWrapperRef}
                  className="flex items-center gap-2 mt-10 absolute"
                  style={{
                    top: "10%",
                    transform: "translateY(-50%) translateX(-100%)",
                    left: "0px",
                    opacity: 0,
                  }}
                >
                  <div
                    ref={lineRef}
                    className="absolute w-0.5 bg-gray-300"
                    style={{
                      left: "0.2rem",
                      height: "200vh",
                      top: "-100vh",
                      zIndex: -1,
                    }}
                  />
                  <div
                    ref={dotRef}
                    className="w-2 h-2 rounded-full bg-yellow-400 relative z-10"
                  />
                  <span
                    ref={labelTextRef}
                    className="text-gray-700 font-bold relative z-10 text-lg 2xl:text-xl 3xl:text-2xl whitespace-nowrap"
                  >
                    {serviceData[0].label}
                  </span>
                </div>
              </div>
            </div>
          </>
        )}

        <div className="flex flex-col h-screen px-4 sm:px-6 md:px-8 lg:px-12 2xl:px-16 3xl:px-20 max-w-screen mx-auto text-white relative z-10">
          {/* Band 1 - Services */}
          <div
            className="absolute left-4 sm:left-6 md:left-8 lg:left-12 right-4 sm:right-6 md:right-8 lg:right-12 max-w-screen mx-auto"
            style={{ top: "35%", transform: "translateY(-50%)" }}
          >
            {/* Subtitle at the very top */}
            <div className="lg:text-right">
              {isTransitionComplete && (
                <SplitTextReveal
                  text={sideTexts[0]?.text || ""}
                  className="side-text text-lg xl:text-xl 2xl:text-2xl 3xl:text-3xl font-light block"
                  as="span"
                />
              )}
            </div>

            {/* Heading below */}
            <div className="lg:text-left">
              {isTransitionComplete ? (
<SplitTextReveal
                  text={heroHeadings[0]?.text || "Services"}
                  className="h2-left hero-title"
                  as="h1"
                />
) : (
<h1 className="h2-left hero-title opacity-0">{heroHeadings[0]?.text || "Services"}</h1>
)}
            </div>
          </div>

          {/* Band 2 - from concept */}
          <div
            className="absolute left-4 sm:left-6 md:left-8 lg:left-12 right-4 sm:right-6 md:right-8 lg:right-12 max-w-screen mx-auto"
            style={{ top: "60%", transform: "translateY(-50%)" }}
          >
            {/* Subtitle at the very top */}
            <div className="lg:text-left">
              {isTransitionComplete && (
                <SplitTextReveal
                  text={sideTexts[1]?.text || ""}
                  className="side-text text-lg xl:text-xl 2xl:text-2xl 3xl:text-3xl font-light block"
                  as="span"
                />
              )}
            </div>

            {/* Heading below */}
            <div className="lg:text-right">
              {isTransitionComplete && (
                <SplitTextReveal
                  text={heroHeadings[1]?.text || "from concept"}
                  className="h2-right hero-title"
                  as="h2"
                />
              )}
            </div>
          </div>

          {/* Band 3 - to completion */}
          <div
            className="absolute left-4 sm:left-6 md:left-8 lg:left-12 right-4 sm:right-6 md:right-8 lg:right-12 max-w-screen mx-auto"
            style={{ top: "85%", transform: "translateY(-50%)" }}
          >
            {/* Subtitle at the very top */}
            <div className="lg:text-right">
              {isTransitionComplete && (
                <SplitTextReveal
                  text={sideTexts[2]?.text || ""}
                  className="side-text text-lg xl:text-xl 2xl:text-2xl 3xl:text-3xl font-light block"
                  as="span"
                />
              )}
            </div>

            {/* Heading below */}
            <div className="lg:text-left">
              {isTransitionComplete && (
                <SplitTextReveal
                  text={heroHeadings[2]?.text || "to completion"}
                  className="h2-left hero-title"
                  as="h2"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {isSmallScreen && (
        <section className="bg-gray-100 relative overflow-hidden">
          <div
            className="h-screen flex transition-transform duration-300 ease-out"
            style={{
              transform: `translateX(-${(currentSlide * 100) / 3}%)`, // track is 300% wide, so one slide = 1/3
              width: "300%",
            }}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            {serviceData.map((data, index) => (
              <div
                key={index}
                className="w-1/3 h-full flex-shrink-0 flex flex-col justify-between px-8 py-12"
                style={{
                  backgroundColor: data.bgColor,
                  color: data.textColor,
                }}
              >
                <div className="flex items-center gap-8 mb-8">
                  {getLabelsForSlide(index).map((label, labelIndex) => (
                    <div key={label} className="flex items-center gap-2">
                      <div
                        className={`w-3 h-3 rounded-full ${labelIndex === 0 ? "bg-yellow-400" : "bg-gray-400"}`}
                      />
                      <span className="text-base font-medium opacity-80">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col space-y-2 px-2">
                  <h3 className="text-3xl font-bold leading-tight tracking-tight">
                    {data.title}
                  </h3>
                  <p className="text-base leading-relaxed font-light opacity-90">
                    {data.description}
                  </p>
                </div>

                <div className="flex items-center gap-4 mt-1">
                  {[0, 2].map((slideIndex, idx) => (
                    <div key={slideIndex} className="flex items-center">
                      <button
                        onClick={() => setCurrentSlide(slideIndex)}
                        aria-label={`Go to slide ${slideIndex + 1}`}
                        aria-current={currentSlide === slideIndex}
                        className={`text-lg font-mono transition-opacity ${currentSlide === slideIndex
                          ? "font-bold opacity-100"
                          : "font-light opacity-60"
                          }`}
                      >
                        0{slideIndex + 1}
                      </button>
                      {idx === 0 && (
                        <div
                          className={`w-8 h-px ml-4 transition-opacity ${currentSlide === 2
                            ? "bg-current opacity-100"
                            : "bg-current opacity-20"
                            }`}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
