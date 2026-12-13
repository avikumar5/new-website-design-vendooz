"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitTextReveal from "../SplitTextReveal";
import { useTransitionContext } from "../TransitionProvider";
import type { Client } from "../../lib/site";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

interface Props {
  name: string;
  type: string;
  description: string;
  image: string;
  imageAlt?: string;
  number: string;
  location?: string;
  client?: Client;
  highlights?: string[];
  sections?: Array<{ heading: string; body: string }>;
  next?: { id: string; name: string };
}

export default function ProjectDetail({ name, type, description, image, imageAlt, number, location, client, highlights, sections, next }: Props) {
  const { isTransitionComplete } = useTransitionContext();
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isTransitionComplete) return;
    // scoped context so StrictMode's double run and unmount revert cleanly
    const ctx = gsap.context(() => {
      gsap.from(".pd-meta", { y: 20, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.1, delay: 0.8 });
      gsap.from(".pd-image", {
        y: 80, opacity: 0, duration: 1.2, ease: "power3.out", delay: 1.2,
      });
      gsap.from(".pd-next", {
        y: 40, opacity: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: ".pd-next", start: "top 90%", toggleActions: "play none none none" },
      });
    }, root);
    return () => ctx.revert();
  }, [isTransitionComplete]);

  return (
    <main ref={root} className="container max-w-screen mx-auto px-8 2xl:px-12 3xl:px-16 pt-0 lg:pt-2 pb-16 lg:pb-24">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        {/* Left: stays in view while the right column scrolls */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
          <Link href="/work" className="pd-meta inline-block text-sm 2xl:text-base text-text-muted hover:text-text transition-colors">
            ← All projects
          </Link>

          <p className="pd-meta mt-6 text-sm 2xl:text-base uppercase tracking-wide text-text-muted">
            {type} <span aria-hidden="true" className="text-primary">•</span> Project {number}
          </p>

          {client && (
            <div className="pd-meta mt-4 inline-flex items-center gap-3 rounded-full border border-border bg-surface-2 py-1.5 pl-1.5 pr-4">
              <span className="relative block h-9 w-9 2xl:h-11 2xl:w-11 overflow-hidden rounded-full bg-surface">
                <Image src={client.logo} alt={`${client.name} logo`} fill sizes="44px" className="object-contain p-0.5" />
              </span>
              <span className="text-sm 2xl:text-base font-medium">For {client.name}</span>
            </div>
          )}

          {isTransitionComplete ? (
            <SplitTextReveal
              text={name}
              as="h1"
              className="mt-3 font-bold leading-[1.05] tracking-tight text-[clamp(1.75rem,3vw,4rem)]"
            />
          ) : (
            <h1 className="mt-3 font-bold leading-[1.05] tracking-tight text-[clamp(1.75rem,3vw,4rem)] opacity-0">{name}</h1>
          )}

          <div className="pd-image relative mt-6 aspect-[4/5] w-full max-h-[60vh] overflow-hidden rounded-lg">
            <Image src={image} alt={imageAlt || name} fill priority className="object-contain" />
          </div>
        </div>

        {/* Right: scrolling content */}
        <div className="lg:col-span-7 space-y-10">
          <div>
            <p className="text-sm 2xl:text-base uppercase tracking-wide text-text-muted">Overview</p>
            <div className="mt-4">
              {isTransitionComplete && (
                <SplitTextReveal
                  text={description}
                  as="p"
                  triggerOnScroll
                  className="text-xl sm:text-2xl 2xl:text-3xl font-medium leading-snug text-text-muted"
                />
              )}
            </div>
          </div>

          {client && (
            <div className="border-t border-border pt-8">
              <p className="text-sm 2xl:text-base uppercase tracking-wide text-text-muted">Client</p>
              <div className="mt-3 flex items-center gap-4">
                <Image
                  src={client.logo}
                  alt={`${client.name} logo`}
                  width={client.width}
                  height={client.height}
                  className="h-14 w-14 2xl:h-20 2xl:w-20 object-contain"
                />
                <p className="text-lg 2xl:text-2xl font-medium">{client.name}</p>
              </div>
            </div>
          )}

          {location && (
            <div className="border-t border-border pt-8">
              <p className="text-sm 2xl:text-base uppercase tracking-wide text-text-muted">Location</p>
              <p className="mt-3 text-lg 2xl:text-2xl font-medium">{location}</p>
            </div>
          )}

          {highlights && highlights.length > 0 && (
            <div className="border-t border-border pt-8">
              <p className="text-sm 2xl:text-base uppercase tracking-wide text-text-muted">At a glance</p>
              <ul className="mt-4 space-y-3">
                {highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-lg 2xl:text-2xl">
                    <span aria-hidden="true" className="text-primary">+</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {sections?.map((s) => (
            <section key={s.heading} className="border-t border-border pt-8">
              <h2 className="text-sm 2xl:text-base uppercase tracking-wide text-text-muted">{s.heading}</h2>
              <p className="mt-3 text-base sm:text-lg 2xl:text-2xl leading-relaxed text-text-muted">{s.body}</p>
            </section>
          ))}
        </div>
      </div>

      {next && (
        <div className="pd-next mt-12 border-t border-border pt-8 flex justify-between items-center">
          <span className="text-sm text-text-muted">Next project</span>
          <Link href={`/work/${next.id}`} className="text-lg 2xl:text-2xl font-medium hover:text-primary transition-colors">
            {next.name} →
          </Link>
        </div>
      )}
    </main>
  );
}
