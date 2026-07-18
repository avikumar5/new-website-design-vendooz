"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(SplitText, ScrollTrigger);
}

interface SplitTextRevealProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span";
  delay?: number;
  duration?: number;
  stagger?: number;
  ease?: string;
  triggerOnScroll?: boolean;
}

export default function SplitTextReveal({
  text,
  className = "",
  as = "h3",
  delay = 0.005,
  duration = 0.4,
  stagger = 0.6,
  ease = "power1.out",
  triggerOnScroll = false,
}: SplitTextRevealProps) {
  const textRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = textRef.current;
    if (!element) return;

    // Create SplitText instance splitting by lines, words, chars
    const split = new SplitText(element, {
      type: "lines, words, chars",
      linesClass: "overflow-hidden"
    });

    // Prepare animation configuration
    const animConfig: gsap.TweenVars = {
      y: "100%",
      opacity: 1,
      stagger: stagger,
      duration: duration,
      ease: ease,
      delay: delay,
    };

    if (triggerOnScroll) {
      animConfig.scrollTrigger = {
        trigger: element,
        start: "top 85%",
        toggleActions: "play none none none",
      };
    }

    // Run GSAP animation on the word spans
    const animation = gsap.from(split.words, animConfig);

    // Cleanup on unmount
    return () => {
      animation.kill();
      split.revert();
    };
  }, [text, delay, duration, stagger, ease, triggerOnScroll]);

  const Component = as;
  const displayClass = as === "span" ? "inline-block" : "";

  return (
    <Component ref={textRef as unknown as React.RefObject<HTMLHeadingElement>} className={`${displayClass} ${className}`.trim()}>
      {text}
    </Component>
  );
}
