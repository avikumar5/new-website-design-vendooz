"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") {
  gsap.registerPlugin(SplitText);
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
  delay = 0,
  duration = 1,
  stagger = 0.01,
  ease = "back.out(1.7)",
  triggerOnScroll = false,
}: SplitTextRevealProps) {
  const textRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = textRef.current;
    if (!element) return;

    // Create SplitText instance splitting by chars
    const split = new SplitText(element, { type: "chars, words" });

    // Prepare animation configuration
    const animConfig: gsap.TweenVars = {
      y: 50,
      opacity: 0,
      stagger: stagger,
      duration: duration,
      ease: ease,
      delay: delay,
    };

    if (triggerOnScroll) {
      const { ScrollTrigger } = require("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      animConfig.scrollTrigger = {
        trigger: element,
        start: "top 85%",
        toggleActions: "play none none none",
      };
    }

    // Run GSAP animation
    const animation = gsap.from(split.chars, animConfig);

    // Cleanup on unmount
    return () => {
      animation.kill();
      split.revert();
    };
  }, [text, delay, duration, stagger, ease, triggerOnScroll]);

  const Component = as;

  return (
    <Component ref={textRef as any} className={className}>
      {text}
    </Component>
  );
}
