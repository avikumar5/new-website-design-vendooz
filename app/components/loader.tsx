"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useTransitionContext } from "./TransitionProvider";

export default function Loader() {
  const [isClient, setIsClient] = useState(false);
  const [showLoader, setShowLoader] = useState(true); // NEW
  const { setTransitionComplete } = useTransitionContext();
  const vRef = useRef<HTMLImageElement>(null);
  const tRef = useRef<HTMLImageElement>(null);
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

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    // (1) Logo + text intro
    tl.fromTo(
      vRef.current,
      { x: -10, y: -20, opacity: 0 },
      { x: 20, y: 0, opacity: 1, duration: 1, delay: 0.1 },
    )
      .fromTo(
        tRef.current,
        { x: 10, y: -20, opacity: 0 },
        { x: -20, y: 0, opacity: 1, duration: 1, delay: 0.1 },
        "<",
      )
      .fromTo(
        vtRef.current,
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, delay: 0.2 },
        "<",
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
        { scaleX: 1, duration: 0.8, stagger: 0.15 },
        "+=0.1",
      );
    }

    tl.to(vRef.current, { y: -15, opacity: 0, duration: 0.2 })
      .to(tRef.current, { y: -15, opacity: 0, duration: 0.2 }, "<")
      .to(vtRef.current, { y: 15, opacity: 0, duration: 0.2 }, "<");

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
          marginTop: "30vh", // Fixed top margin - adjust this value as needed
        }}
      >
        {/* V and T logos container */}
        <div
          className="flex items-center justify-center z-10"
          style={{
            marginLeft: "0px", // Fixed spacing between V and T - adjust as needed
          }}
        >
          <Image
            ref={vRef}
            src="/V.png"
            alt="V"
            width={80}
            height={80}
            priority
            className="opacity-0"
            style={{
              willChange: "transform",
              filter: "brightness(10) contrast(200%)",
              height: "80px", // Fixed height - adjust as needed
              width: "auto",
            }}
          />
          <Image
            ref={tRef}
            src="/T.png"
            alt="T"
            width={80}
            height={80}
            priority
            className="opacity-0"
            style={{
              willChange: "transform",
              filter: "brightness(10) contrast(200%)",
              height: "80px", // Fixed height - adjust as needed
              width: "auto",
            }}
          />
        </div>

        {/* VT text logo */}
        <Image
          ref={vtRef}
          src="/VT.png"
          alt="VT text"
          width={160}
          height={160}
          priority
          className="z-10 opacity-0"
          style={{
            willChange: "transform",
            filter: "brightness(10) contrast(200%)",
            marginTop: "-140px", // Fixed negative margin - adjust as needed
            height: "160px", // Fixed height - adjust as needed
            width: "auto",
          }}
        />
      </div>
    </div>
  );
}
