"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useTransitionContext } from "./TransitionProvider";

export default function Loader() {
  const [isClient, setIsClient] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
  const { setTransitionComplete } = useTransitionContext();
  const vRef = useRef<HTMLImageElement>(null);
  const vtRef = useRef<HTMLImageElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lineRefs = useRef<(HTMLDivElement | null)[]>([]);

  const setSectionRef = (index: number) => (el: HTMLDivElement | null) => {
    sectionRefs.current[index] = el;
  };

  const setLineRef = (index: number) => (el: HTMLDivElement | null) => {
    lineRefs.current[index] = el;
  };

  useEffect(() => {
    setIsClient(true);

    // 👉 check if loader has already played this session
    const hasPlayed = sessionStorage.getItem("loaderPlayed");
    if (hasPlayed) {
      setTransitionComplete(true);
      setShowLoader(false); // skip rendering loader
      return;
    }

    sessionStorage.setItem("loaderPlayed", "true"); // mark as played

    const tl = gsap.timeline({ defaults: { ease: "power1.out" } });

    // (1) Logo + text intro - Slide reveal animation (SplitText style)
    // /logo.png slides down from top (-100%) to center (0%)
    // /logo_text.png slides up from bottom (100%) to center (0%)
    tl.fromTo(
      vRef.current,
      { y: "-100%" },
      { y: "0%", duration: 0.5, delay: 0.1 }
    )
      .fromTo(
        vtRef.current,
        { y: "100%" },
        { y: "0%", duration: 0.5, delay: 0.1 },
        "<"
      );

    const validLineRefs = lineRefs.current.filter(
      (ref): ref is HTMLDivElement => ref !== null,
    );

    if (validLineRefs.length > 0) {
      tl.fromTo(
        validLineRefs,
        {
          scaleX: 0,
          transformOrigin: (i) =>
            i % 2 === 0 ? "right center" : "left center",
        },
        { scaleX: 1, duration: 0.5, stagger: 0.1 },
        "-=0.2",
      );
    }

    // Exit animation - Logo elements slide back into masks
    tl.to(vRef.current, { y: "-100%", duration: 0.4, ease: "power1.in" }, "+=0.05")
      .to(vtRef.current, { y: "100%", duration: 0.4, ease: "power1.in" }, "<");

    const validSectionRefs = sectionRefs.current.filter(
      (ref): ref is HTMLDivElement => ref !== null,
    );

    if (validSectionRefs.length > 0) {
      tl.to(validSectionRefs, {
        x: (i) => (i % 2 === 0 ? "100%" : "-100%"),
        duration: 1,
        ease: "power4.inOut",
        stagger: 0.1,
      })
        .call(() => setTransitionComplete(true), undefined, "<+=0.1")
        .to(loaderRef.current, {
          opacity: 0,
          duration: 0.1,
          pointerEvents: "none",
        })
        .set(loaderRef.current, { display: "none" });
    }
  }, [setTransitionComplete]);

  if (!showLoader) return null; // 👈 completely skip rendering after first load

  return (
    <div
      ref={loaderRef}
      className="loader fixed inset-0 bg-primary z-[100] py-4 sm:py-6 md:py-8 overflow-hidden"
    >
      {/* Loader Bands */}
      <div className="absolute inset-0 flex flex-col pointer-events-none">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            ref={setSectionRef(i)}
            className="flex-1 bg-primary"
            style={{
              willChange: "transform",
              transform: `translateX(0%)`,
            }}
          />
        ))}
      </div>

      {/* Lines */}
      <div className="absolute inset-0 z-10">
        {[0, 1, 2].map((_, i) => (
          <div
            key={i}
            ref={setLineRef(i)}
            className="absolute left-0 w-full border-t border-white opacity-30 scale-x-0"
            style={{ top: `${(i + 1) * 25}%` }}
          />
        ))}
      </div>

      {/* Logo + text - Fixed positioning */}
      <div
        className="flex flex-col items-center justify-center relative z-20"
        style={{
          marginTop: "25vh", // Fixed top margin - adjust this value as needed
        }}
      >
        {/* V and T logos container - overflow hidden mask */}
        <div className="overflow-hidden flex items-center justify-center p-1">
          <Image
            ref={vRef}
            src="/logo.png"
            alt="Logo Symbol"
            width={80}
            height={80}
            priority
            className="block"
            style={{
              height: "auto",
              width: "80px",
              transform: "translateY(-100%)", // Pre-hide outside the overflow mask on initial load
            }}
          />
        </div>

        {/* VT text logo - overflow hidden mask */}
        <div
          className="overflow-hidden flex items-center justify-center p-1"
          style={{
            marginTop: "-80px" // Move the text logo wrapper closer to the symbol (simulating vRef a bit down / vtRef a bit up without clipping)
          }}
        >
          <Image
            ref={vtRef}
            src="/logo_text.png"
            alt="Logo Text"
            width={160}
            height={40}
            priority
            className="block"
            style={{
              height: "auto",
              width: "160px",
              transform: "translateY(100%)", // Pre-hide outside the overflow mask on initial load
            }}
          />
        </div>
      </div>
    </div>
  );
}
