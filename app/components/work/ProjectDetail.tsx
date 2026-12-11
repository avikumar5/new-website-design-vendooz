"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitTextReveal from "../SplitTextReveal";
import { useTransitionContext } from "../TransitionProvider";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

interface Props {
  name: string;
  type: string;
  description: string;
  image: string;
  number: string;
  next?: { id: string; name: string };
}

export default function ProjectDetail({ name, type, description, image, number, next }: Props) {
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
      <Link href="/work" className="pd-meta inline-block text-sm 2xl:text-base text-text-muted hover:text-text transition-colors">
        ← All projects
      </Link>

      <p className="pd-meta mt-6 text-sm 2xl:text-base uppercase tracking-wide text-text-muted">
        {type} <span aria-hidden="true" className="text-accent">•</span> Project {number}
      </p>

      {isTransitionComplete ? (
        <SplitTextReveal
          text={name}
          as="h1"
          className="mt-3 max-w-[18ch] font-bold leading-[1.05] tracking-tight text-[clamp(2.25rem,5vw,9rem)]"
        />
      ) : (
        <h1 className="mt-3 max-w-[18ch] font-bold leading-[1.05] tracking-tight text-[clamp(2.25rem,5vw,9rem)] opacity-0">{name}</h1>
      )}

      <div className="pd-image relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-lg bg-surface">
        <Image src={image} alt={name} fill priority className="object-cover" />
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <p className="lg:col-span-4 text-sm 2xl:text-base uppercase tracking-wide text-text-muted">Overview</p>
        <div className="lg:col-span-8">
          {isTransitionComplete && (
            <SplitTextReveal
              text={description}
              as="p"
              triggerOnScroll
              className="text-xl sm:text-2xl lg:text-3xl 2xl:text-4xl font-medium leading-snug text-text-muted"
            />
          )}
        </div>
      </div>

      {next && (
        <div className="pd-next mt-12 border-t border-border pt-8 flex justify-between items-center">
          <span className="text-sm text-text-muted">Next project</span>
          <Link href={`/work/${next.id}`} className="text-lg 2xl:text-2xl font-medium hover:text-accent transition-colors">
            {next.name} →
          </Link>
        </div>
      )}
    </main>
  );
}
