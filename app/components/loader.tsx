"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useTransitionContext } from "./TransitionProvider";

const greetings = [
  "Hello", // English
  "नमस्ते", // Hindi
  "નમસ્તે", // Gujarati
];

export default function Loader() {
  const [showLoader, setShowLoader] = useState(true);
  const { setTransitionComplete } = useTransitionContext();
  const loaderRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const logoContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Lock body scroll
    const body = document.body;
    body.style.overflow = "hidden";

    let currentIndex = 0;
    const textEl = textRef.current;
    const preloader = loaderRef.current;

    // Custom SplitText implementation for words
    function splitWords(element: HTMLElement) {
      const text = element.textContent?.trim() || "";
      element.textContent = "";

      const words = text.split(" ").map((word) => {
        const span = document.createElement("span");
        span.textContent = word + "\u00A0"; // Preserve spacing
        span.style.display = "inline-block";
        element.appendChild(span);
        return span;
      });
      return words;
    }

    function showLogoTransition() {
      if (!preloader || !logoContainerRef.current) return;

      // Animate the logo container in smoothly with scale
      gsap.fromTo(
        logoContainerRef.current,
        { opacity: 0, scale: 0.95 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          ease: "power2.out",
          onComplete: () => {
            // Hold the logo on screen for a moment
            setTimeout(() => {
              // Dispatch completion event at the start of the slide-up
              window.dispatchEvent(new Event("preloader-complete"));
              setTransitionComplete(true);

              // Final slide-up transition of the preloader screen
              gsap.to(preloader, {
                yPercent: -100,
                duration: 0.8,
                ease: "power4.inOut",
                onComplete: () => {
                  body.style.overflow = "";
                  setShowLoader(false);
                },
              });
            }, 900);
          },
        }
      );
    }

    function runAnimationCycle() {
      if (!textEl || !preloader) return;

      // Set greeting content
      textEl.textContent = greetings[currentIndex];
      // Make text visible
      textEl.classList.remove("opacity-0");

      // Split text into words
      const words = splitWords(textEl);

      // GSAP Staggered Fade In using fromTo to prevent layout flash
      gsap.fromTo(
        words,
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.06,
          duration: 0.5,
          ease: "power2.out",
        }
      );

      // Hold, then animate out and transition to the next greeting
      setTimeout(() => {
        gsap.to(words, {
          opacity: 0,
          y: -15,
          stagger: 0.04,
          duration: 0.3,
          ease: "power2.in",
          onComplete: () => {
            currentIndex++;
            if (currentIndex < greetings.length) {
              runAnimationCycle();
            } else {
              // Cycle finished - transition to the brand logo!
              showLogoTransition();
            }
          },
        });
      }, 700); // Reading delay duration before starting out animation
    }

    // Wait for custom fonts to load completely before running the animation to prevent FOUC / resizing flash
    if (typeof document !== "undefined" && document.fonts) {
      document.fonts.ready.then(() => {
        runAnimationCycle();
      });
    } else {
      runAnimationCycle();
    }

    return () => {
      body.style.overflow = "";
    };
  }, [setTransitionComplete]);

  if (!showLoader) return null;

  return (
    <div
      ref={loaderRef}
      id="preloader"
      className="fixed inset-0 z-[999] flex items-center justify-center bg-primary"
    >
      <div className="flex flex-col items-center justify-center relative w-full h-full">
        {/* Greeting Text Container */}
        <div className="absolute inset-0 flex items-center justify-center">
          <h2
            ref={textRef}
            id="preloader-text"
            className="text-4xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tighter text-white opacity-0"
          >
            Hello
          </h2>
        </div>

        {/* Logo Container */}
        <div
          ref={logoContainerRef}
          className="absolute inset-0 flex items-center justify-center opacity-0 pointer-events-none"
        >
          <div className="flex flex-col items-center justify-center">
            <span className="text-xl sm:text-2xl font-bold text-white uppercase tracking-widest text-white/80 select-none">
              Let&apos;s
            </span>
            <img
              src="/logo_full1.png"
              alt="Vendooz Logo"
              className="w-[75vw] max-w-[340px] sm:max-w-[440px] md:max-w-[540px] lg:max-w-[600px] object-contain select-none -mt-20 sm:-mt-28 md:-mt-36"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
