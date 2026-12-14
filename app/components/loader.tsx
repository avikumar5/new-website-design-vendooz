"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useTransitionContext } from "./TransitionProvider";

const greetings = [
  "Hello", // English
  "नमस्ते", // Hindi
  "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ", // Punjabi  
  "નમસ્તે", // Gujarati
];

export default function Loader() {
  const [showLoader, setShowLoader] = useState(true);
  const { setTransitionComplete } = useTransitionContext();
  const loaderRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    // Lock body scroll
    const body = document.body;
    const html = document.documentElement;
    body.style.overflow = "hidden";
    html.style.overflow = "hidden"; // html has its own overflow, so body alone leaves the scrollbar visible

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
              // Greetings finished - slide up preloader
              window.dispatchEvent(new Event("preloader-complete"));
              setTransitionComplete(true);

              gsap.to(preloader, {
                yPercent: -100,
                duration: 0.8,
                ease: "power4.inOut",
                onComplete: () => {
                  body.style.overflow = "";
                  html.style.overflow = "";
                  setShowLoader(false);
                },
              });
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
      html.style.overflow = "";
    };
  }, [setTransitionComplete]);

  if (!showLoader) return null;

  return (
    <div
      ref={loaderRef}
      id="preloader"
      className="fixed inset-0 z-[999] flex items-center justify-center bg-white"
    >
      <div className="flex flex-col items-center justify-center relative w-full h-full">
        {/* Greeting Text Container */}
        <div className="absolute inset-0 flex items-center justify-center">
          <h2
            ref={textRef}
            id="preloader-text"
            className="text-4xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tighter text-primary opacity-0"
          >
            Hello
          </h2>
        </div>
      </div>
    </div>
  );
}
