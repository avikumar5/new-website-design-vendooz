"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(SplitText, ScrollTrigger);
}

// Longest time the stagger may add to an animation, however many words there are
const MAX_STAGGER_TOTAL = 0.9;

interface SplitTextRevealProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span";
  delay?: number;
  duration?: number;
  stagger?: number;
  ease?: string;
  triggerOnScroll?: boolean;
  /** Which way each line travels in as it reveals: "up" (from below, default) or "down" (from above). */
  direction?: "up" | "down";
}

export default function SplitTextReveal({
  text,
  className = "",
  as = "h3",
  delay, // default: 1s on page load (waits for the page curtain), 0 when scroll-triggered
  duration = 0.8,
  stagger = 0.04, // seconds per word, capped below so long text never takes more than MAX_STAGGER_TOTAL
  ease = "power3.out",
  triggerOnScroll = false,
  direction = "up",
}: SplitTextRevealProps) {
  const textRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = textRef.current;
    if (!element) return;

    // autoSplit re-splits on resize / font load, so lines always match the current width
    const split = SplitText.create(element, {
      type: "lines, words",
      linesClass: "overflow-hidden",
      autoSplit: true,
      onSplit(self) {
        const animConfig: gsap.TweenVars = {
          y: direction === "down" ? "-100%" : "100%",
          opacity: 1,
          stagger: Math.min(stagger, MAX_STAGGER_TOTAL / Math.max(self.words.length - 1, 1)),
          duration: duration,
          ease: ease,
          delay: delay ?? (triggerOnScroll ? 0 : 1),
        };

        if (triggerOnScroll) {
          animConfig.scrollTrigger = {
            trigger: element,
            start: "top 85%",
            toggleActions: "play none none none",
          };
        }

        // returned tween is reverted/killed on re-split, with progress carried over
        return gsap.from(self.words, animConfig);
      },
    });

    // Cleanup on unmount
    return () => {
      split.revert();
    };
  }, [text, delay, duration, stagger, ease, triggerOnScroll, direction]);

  const Component = as;
  const displayClass = as === "span" ? "inline-block" : "";

  return (
    <Component ref={textRef as unknown as React.RefObject<HTMLHeadingElement>} className={`${displayClass} ${className}`.trim()}>
      {text}
    </Component>
  );
}
