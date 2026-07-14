"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useTransitionContext } from "../TransitionProvider";
import SplitTextReveal from "../SplitTextReveal";

export default function HeroSection() {
  const { isTransitionComplete } = useTransitionContext();
  const bandsRef = useRef<(HTMLDivElement | null)[]>([]);
  const lineRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bandsWrapperRef = useRef<HTMLDivElement>(null);
  const currentBgRef = useRef<HTMLDivElement>(null);
  const nextBgRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [nextImageIndex, setNextImageIndex] = useState(1);
  const images = ["/hero-bg.avif", "/hero_2.avif", "/hero_3.avif"];

  const setBandRef = (index: number) => (el: HTMLDivElement | null) => {
    bandsRef.current[index] = el;
  };

  const setLineRef = (index: number) => (el: HTMLDivElement | null) => {
    lineRefs.current[index] = el;
  };

  // Background slideshow animation with crossfade
  useEffect(() => {
    if (!isTransitionComplete || !currentBgRef.current || !nextBgRef.current)
      return;

    const interval = setInterval(() => {
      if (currentBgRef.current && nextBgRef.current) {
        // Set next image index
        const nextIndex = (currentImageIndex + 1) % images.length;
        setNextImageIndex(nextIndex);

        // Create timeline for crossfade
        const tl = gsap.timeline();

        // Animate current image (shrink and fade out)
        tl.to(
          currentBgRef.current,
          {
            scale: 0.95,
            opacity: 0,
            duration: 1.5,
            ease: "power2.inOut",
          },
          0,
        );

        // Animate next image (expand and fade in)
        tl.fromTo(
          nextBgRef.current,
          {
            scale: 1.05,
            opacity: 0,
            zIndex: 1,
          },
          {
            scale: 1,
            opacity: 1,
            duration: 1.5,
            ease: "power2.inOut",
            onComplete: () => {
              // Swap indices after animation completes
              setCurrentImageIndex(nextIndex);
              setNextImageIndex((nextIndex + 1) % images.length);

              // Reset current bg
              if (currentBgRef.current) {
                gsap.set(currentBgRef.current, {
                  scale: 1,
                  opacity: 1,
                  zIndex: 1,
                });
              }
              // Hide next bg
              if (nextBgRef.current) {
                gsap.set(nextBgRef.current, {
                  zIndex: 0,
                  opacity: 0,
                });
              }
            },
          },
          0,
        );
      }
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, [isTransitionComplete, currentImageIndex, images.length]);

  useEffect(() => {
    if (isTransitionComplete) {
      const entryDirs = ["-100%", "100%", "-100%", "100%"];
      const exitDirs = ["100%", "-100%", "100%", "-100%"];

      const tl = gsap.timeline({ defaults: { ease: "power4.inOut" } });
      const validBandRefs = bandsRef.current.filter(
        (ref): ref is HTMLDivElement => ref !== null,
      );
      const validLineRefs = lineRefs.current.filter(
        (ref): ref is HTMLDivElement => ref !== null,
      );

      if (validBandRefs.length > 0) {
        tl.fromTo(
          validBandRefs,
          { x: (i) => entryDirs[i] },
          { x: "0%", duration: 1 },
          0,
        );
      }

      if (validLineRefs.length > 0) {
        tl.fromTo(
          validLineRefs,
          {
            scaleX: 0,
            transformOrigin: (i) =>
              i % 2 === 0 ? "right center" : "left center",
          },
          { scaleX: 1, duration: 1, ease: "power3.out" },
          0,
        );
      }

      if (validBandRefs.length > 0) {
        tl.to(validBandRefs, { x: (i) => exitDirs[i], duration: 1 }, 1.5);
      }

      tl.set(bandsWrapperRef.current, { pointerEvents: "none" }).set(
        bandsWrapperRef.current,
        { display: "none" },
        "+=0.1",
      );
    }
  }, [isTransitionComplete]);

  const links = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/work", label: "Work" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <section className="relative w-full overflow-hidden">
      {/* PAGE BANDS */}
      <div
        ref={bandsWrapperRef}
        className="absolute inset-0 flex flex-col z-40 pointer-events-none"
      >
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            ref={setBandRef(i)}
            className="flex-1 bg-primary"
            style={{
              willChange: "transform",
              transform: `translateX(${["-100%", "100%", "-100%", "100%"][i]})`,
            }}
          />
        ))}
      </div>

      {/* Background with slideshow - Two layers for crossfade */}
      <div className="absolute inset-0 -z-10">
        {/* Current background image */}
        <div
          ref={currentBgRef}
          className="absolute inset-0"
          style={{ zIndex: 1 }}
        >
          <Image
            src={images[currentImageIndex]}
            alt="Luxury interior"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Next background image (hidden initially) */}
        <div
          ref={nextBgRef}
          className="absolute inset-0 opacity-0"
          style={{ zIndex: 0 }}
        >
          <Image
            src={images[nextImageIndex]}
            alt="Luxury interior"
            fill
            className="object-cover"
          />
        </div>
      </div>

      {/* Decorative Lines */}
      <div className="absolute inset-0 z-30 pointer-events-none">
        {[25, 50, 75].map((percent, i) => (
          <div
            key={i}
            ref={setLineRef(i)}
            className="absolute left-0 w-full border-t border-white opacity-30 scale-x-0"
            style={{ top: `${percent}%` }}
          />
        ))}
      </div>

      {/* Hero Content */}
      <div className="relative h-screen px-4 sm:px-6 md:px-8 lg:px-12 max-w-screen mx-auto text-white z-10">
        {/* Top spacer for header */}
        <div className="h-20 sm:h-24 lg:h-28 xl:h-32 2xl:h-36"></div>

        {/* Band 1 - Smart Vending (25% from top) */}
        <div
          className="absolute left-4 sm:left-6 md:left-8 lg:left-12 right-4 sm:right-6 md:right-8 lg:right-12 max-w-screen mx-auto"
          style={{ top: "37%", transform: "translateY(-50%)" }}
        >
          {/* Subtitle at the very top */}
          <div
            className="text-right"
            style={{ paddingLeft: "0px", paddingRight: "42vw" }}
          >
            {isTransitionComplete ? (
              <SplitTextReveal
                text="Corporate Snack & Coffee Solutions"
                className="text-md lg:text-[1.4vw] font-light block text-right"
                as="span"
                delay={0.8}
                stagger={0.01}
              />
            ) : (
              <span className="text-md lg:text-[1.4vw] font-light block opacity-0">Corporate Snack & Coffee Solutions</span>
            )}
          </div>

          {/* Heading below */}
          <div className="lg:text-left">
            {isTransitionComplete ? (
              <SplitTextReveal
                text="Smart Vending"
                className="text-[12vw] sm:text-[10vw] md:text-[8.5vw] lg:text-[7vw] xl:text-[6.5vw] font-bold leading-[0.9] tracking-tight font-sans"
                as="h2"
                delay={1.2}
                stagger={0.02}
              />
            ) : (
              <h2 className="text-[12vw] sm:text-[10vw] md:text-[8.5vw] lg:text-[7vw] xl:text-[6.5vw] font-bold leading-[0.9] tracking-tight font-sans opacity-0">Smart Vending</h2>
            )}
          </div>
        </div>

        {/* Band 2 - kiosks & markets (50% from top) */}
        <div
          className="absolute left-4 sm:left-6 md:left-8 lg:left-12 right-4 sm:right-6 md:right-8 lg:right-12 max-w-screen mx-auto"
          style={{ top: "63%", transform: "translateY(-50%)" }}
        >
          {/* Subtitle at the very top */}
          <div
            className="text-left"
            style={{ paddingLeft: "34vw", paddingRight: "0px" }}
          >
            {isTransitionComplete ? (
              <SplitTextReveal
                text="Custom Automated Retail Spaces"
                className="text-md lg:text-[1.4vw] font-light block text-left"
                as="span"
                delay={1}
                stagger={0.01}
              />
            ) : (
              <span className="text-md lg:text-[1.4vw] font-light block opacity-0">Custom Automated Retail Spaces</span>
            )}
          </div>

          {/* Heading below */}
          <div className="lg:text-right">
            {isTransitionComplete ? (
              <SplitTextReveal
                text="kiosks & markets"
                className="text-[11vw] sm:text-[9vw] md:text-[7.5vw] lg:text-[6.8vw] xl:text-[6vw] font-bold leading-[0.9] tracking-tight text-right lg:text-right"
                as="h2"
                delay={1.4}
                stagger={0.02}
              />
            ) : (
              <h2 className="text-[11vw] sm:text-[9vw] md:text-[7.5vw] lg:text-[6.8vw] xl:text-[6vw] font-bold leading-[0.9] tracking-tight opacity-0 text-right">kiosks & markets</h2>
            )}
          </div>
        </div>

        {/* Band 3 - for modern spaces (90% from top) */}
        <div
          className="absolute left-4 sm:left-6 md:left-8 lg:left-12 right-4 sm:right-6 md:right-8 lg:right-12 max-w-screen mx-auto"
          style={{ top: "85%", transform: "translateY(-50%)" }}
        >
          {/* Subtitle at the very top */}
          <div className=" lg:text-right">
            {isTransitionComplete ? (
              <SplitTextReveal
                text="Hospitality & Campus Kiosks"
                className="text-md lg:text-[1.4vw] font-light block text-right"
                as="span"
                delay={1.2}
                stagger={0.01}
              />
            ) : (
              <span className="text-md lg:text-[1.4vw] font-light block opacity-0">Hospitality & Campus Kiosks</span>
            )}
          </div>

          {/* Heading below */}
          <div className="lg:text-left">
            {isTransitionComplete ? (
              <SplitTextReveal
                text="for modern spaces"
                className="text-[10vw] sm:text-[8vw] md:text-[7vw] lg:text-[6.5vw] xl:text-[6vw] font-bold leading-[0.9] tracking-tight text-left lg:text-left"
                as="h2"
                delay={1.6}
                stagger={0.02}
              />
            ) : (
              <h2 className="text-[10vw] sm:text-[8vw] md:text-[7vw] lg:text-[6.5vw] xl:text-[6vw] font-bold leading-[0.9] tracking-tight opacity-0 text-left">for modern spaces</h2>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
