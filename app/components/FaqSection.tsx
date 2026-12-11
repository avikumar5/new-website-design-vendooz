"use client";
import { useEffect, useId, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitTextReveal from "./SplitTextReveal";
import type { Faq } from "../lib/faqs";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export default function FaqSection({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const uid = useId();
  const listRef = useRef<HTMLDivElement>(null);

  // items fade up one after another as the list scrolls into view
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".faq-item", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: listRef.current, start: "top 85%", toggleActions: "play none none none" },
      });
    }, listRef);
    return () => ctx.revert();
  }, []);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <section className="bg-surface section-y px-8 2xl:px-12 3xl:px-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="max-w-screen mx-auto">
        <div className="flex items-center gap-3 xl:gap-4 2xl:gap-5 mb-8 xl:mb-10 2xl:mb-12">
          <div className="w-3 h-3 xl:w-4 xl:h-4 2xl:w-5 2xl:h-5 rounded-full bg-primary" />
          <SplitTextReveal
            text="FAQ"
            as="span"
            triggerOnScroll
            className="text-base sm:text-lg xl:text-xl 2xl:text-2xl text-text font-bold"
          />
          <div className="flex-1 h-px bg-border ml-4 sm:ml-6 xl:ml-8 2xl:ml-10" />
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <SplitTextReveal
            text="Frequently asked questions"
            as="h2"
            triggerOnScroll
            className="lg:col-span-4 text-3xl sm:text-4xl xl:text-5xl 2xl:text-6xl font-bold leading-tight text-text"
          />

          <div ref={listRef} className="lg:col-span-8 border-t border-border">
            {items.map((item, i) => {
              const isOpen = open === i;
              const btnId = `${uid}-q${i}`;
              const panelId = `${uid}-a${i}`;
              return (
                <div key={item.q} className="faq-item border-b border-border">
                  <h3>
                    <button
                      type="button"
                      id={btnId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-6 py-5 xl:py-6 2xl:py-8 text-left text-lg sm:text-xl xl:text-2xl 2xl:text-3xl font-medium text-text hover:text-primary transition-colors"
                    >
                      <span>{item.q}</span>
                      <span
                        aria-hidden="true"
                        className={`relative shrink-0 w-6 h-6 xl:w-7 xl:h-7 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                      >
                        <span className="absolute left-0 right-0 top-1/2 h-0.5 -translate-y-1/2 bg-current" />
                        <span className="absolute top-0 bottom-0 left-1/2 w-0.5 -translate-x-1/2 bg-current" />
                      </span>
                    </button>
                  </h3>
                  {/* grid-rows 0fr -> 1fr animates height without measuring; visibility keeps closed text out of the tab/reading order */}
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className={`grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100 visible" : "grid-rows-[0fr] opacity-0 invisible"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 xl:pb-6 2xl:pb-8 pr-10 text-base xl:text-lg 2xl:text-xl leading-relaxed text-text-muted">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
