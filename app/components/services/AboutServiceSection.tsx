// components/services/AboutServiceSection.tsx
"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface AboutServiceSectionProps {
  mainParagraph: string;
}

export default function AboutServiceSection({
  mainParagraph,
}: AboutServiceSectionProps) {
  const aboutSectionRef = useRef<HTMLDivElement>(null);
  const aboutHeadingRef = useRef<HTMLHeadingElement>(null);
  const aboutBadgeRef = useRef<HTMLDivElement>(null);

  const wrapWordsInTextNodes = (element: Element) => {
    const walker = document.createTreeWalker(
      element,
      NodeFilter.SHOW_TEXT,
      null,
    );

    const textNodes = [];
    let node: Node | null = walker.nextNode();
    while (node) {
      if (node.nodeValue && node.nodeValue.trim()) {
        textNodes.push(node);
      }
      node = walker.nextNode();
    }

    textNodes.forEach((textNode) => {
      if (textNode.nodeValue !== null) {
        const words = textNode.nodeValue.split(/(\s+)/);
        const fragment = document.createDocumentFragment();

        words.forEach((word) => {
          if (word.trim()) {
            const span = document.createElement("span");
            span.className = "word-span";
            span.style.display = "inline";
            span.style.transform = "translateY(40px)";
            span.style.opacity = "0";
            span.textContent = word;
            fragment.appendChild(span);
          } else {
            fragment.appendChild(document.createTextNode(word));
          }
        });

        if (textNode.parentNode) {
          textNode.parentNode.replaceChild(fragment, textNode);
        }
      }
    });
  };

  useEffect(() => {
    const elementsToAnimate = [
      aboutHeadingRef.current,
      aboutBadgeRef.current?.querySelector("span"),
    ].filter(Boolean);

    elementsToAnimate.forEach((element) => {
      if (element) wrapWordsInTextNodes(element);
    });

    const ctx = gsap.context(() => {
      if (aboutSectionRef.current) {
        gsap.from(aboutBadgeRef.current, {
          y: 50,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: aboutSectionRef.current,
            start: "top 80%",
          },
        });

        if (aboutBadgeRef.current) {
          gsap.to(aboutBadgeRef.current.querySelectorAll(".word-span"), {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power2.out",
            stagger: {
              amount: 0.8,
              from: "start",
            },
            scrollTrigger: {
              trigger: aboutSectionRef.current,
              start: "top 80%",
            },
          });
        }

        if (aboutHeadingRef.current) {
          gsap.to(aboutHeadingRef.current.querySelectorAll(".word-span"), {
            y: 80,
            scale: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            stagger: {
              amount: 2,
              from: "start",
              ease: "power2.out",
            },
            scrollTrigger: {
              trigger: aboutSectionRef.current,
              start: "top 70%",
            },
          });
        }

        gsap.from(".about-cta", {
          y: 80,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: aboutSectionRef.current,
            start: "top 70%",
          },
        });
      }
    });

    return () => ctx.revert();
  }, [mainParagraph]);

  return (
    <section
      ref={aboutSectionRef}
      className="relative w-full bg-surface flex items-center font-sans overflow-hidden"
    >
      <div className="relative z-10 max-w-screen mx-auto px-4 sm:px-6 md:px-8 lg:px-12 2xl:px-16 3xl:px-20 py-12 sm:py-16 lg:py-24 2xl:py-32 3xl:py-40 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 2xl:gap-12 3xl:gap-16 items-center">
          <div className="lg:col-span-8">
            <h2
              ref={aboutHeadingRef}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.5rem] 2xl:text-5xl 3xl:text-6xl 4xl:text-7xl font-semibold leading-snug sm:leading-tight text-secondary mb-6 sm:mb-8 2xl:mb-10 3xl:mb-12"
            >
              {mainParagraph}
            </h2>
          </div>

          <div className="lg:col-span-4 flex justify-start lg:justify-end mt-6 lg:mt-0">
            <Link
              href="/contact"
              className="about-cta group relative flex items-center gap-3 sm:gap-4 2xl:gap-5 3xl:gap-6 px-5 sm:px-6 2xl:px-8 3xl:px-10 py-2.5 sm:py-3 2xl:py-4 3xl:py-5 rounded-full border border-gray-300 bg-secondary text-primary text-sm sm:text-base 2xl:text-lg 3xl:text-xl font-medium transition-all duration-300 hover:bg-gray-100"
            >
              <span>Start Now</span>
              <div className="relative flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 2xl:w-12 2xl:h-12 3xl:w-14 3xl:h-14 rounded-full bg-gray-200 group-hover:bg-secondary transition-colors duration-300 overflow-hidden">
                <svg
                  className="absolute left-1/2 -translate-x-1/2 opacity-100 group-hover:opacity-0 transition-all duration-300"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M4 12H20M20 12L14 6M20 12L14 18"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <svg
                  className="absolute left-full opacity-0 group-hover:left-1/2 group-hover:opacity-100 -translate-x-1/2 transition-all duration-300"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M4 12H20M20 12L14 6M20 12L14 18"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
