"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTransitionContext } from "../TransitionProvider";
import SplitTextReveal from "../SplitTextReveal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/* ──────────────────────────────────────────────────────────────────────
 * Previous hero: full-bleed photo slideshow background with three
 * staggered diagonal text bands ("Smart Vending" / "kiosks & markets" /
 * "for modern spaces"). Kept here for reference — not rendered.
 *
 * function OldHeroSection() {
 *   const { isTransitionComplete } = useTransitionContext();
 *
 *   const currentBgRef = useRef<HTMLDivElement>(null);
 *   const nextBgRef = useRef<HTMLDivElement>(null);
 *
 *   const [currentImageIndex, setCurrentImageIndex] = useState(0);
 *   const [nextImageIndex, setNextImageIndex] = useState(1);
 *   const images = ["/hero-bg.avif", "/hero_2.avif", "/hero_3.avif"];
 *
 *   // Background slideshow animation with crossfade
 *   useEffect(() => {
 *     if (!isTransitionComplete || !currentBgRef.current || !nextBgRef.current)
 *       return;
 *
 *     const interval = setInterval(() => {
 *       if (currentBgRef.current && nextBgRef.current) {
 *         const nextIndex = (currentImageIndex + 1) % images.length;
 *         setNextImageIndex(nextIndex);
 *
 *         const tl = gsap.timeline();
 *
 *         tl.to(
 *           currentBgRef.current,
 *           { scale: 0.95, opacity: 0, duration: 1.5, ease: "power2.inOut" },
 *           0,
 *         );
 *
 *         tl.fromTo(
 *           nextBgRef.current,
 *           { scale: 1.05, opacity: 0, zIndex: 1 },
 *           {
 *             scale: 1,
 *             opacity: 1,
 *             duration: 1.5,
 *             ease: "power2.inOut",
 *             onComplete: () => {
 *               setCurrentImageIndex(nextIndex);
 *               setNextImageIndex((nextIndex + 1) % images.length);
 *               if (currentBgRef.current) {
 *                 gsap.set(currentBgRef.current, { scale: 1, opacity: 1, zIndex: 1 });
 *               }
 *               if (nextBgRef.current) {
 *                 gsap.set(nextBgRef.current, { zIndex: 0, opacity: 0 });
 *               }
 *             },
 *           },
 *           0,
 *         );
 *       }
 *     }, 5000);
 *
 *     return () => clearInterval(interval);
 *   }, [isTransitionComplete, currentImageIndex, images.length]);
 *
 *   return (
 *     <section className="relative w-full overflow-hidden">
 *       <div className="absolute inset-0 -z-10">
 *         <div ref={currentBgRef} className="absolute inset-0" style={{ zIndex: 1 }}>
 *           <Image src={images[currentImageIndex]} alt="Smart vending machine installation" fill className="object-cover" priority />
 *         </div>
 *         <div ref={nextBgRef} className="absolute inset-0 opacity-0" style={{ zIndex: 0 }}>
 *           <Image src={images[nextImageIndex]} alt="Smart vending machine installation" fill className="object-cover" />
 *         </div>
 *       </div>
 *       <div className="absolute inset-0 z-30 pointer-events-none">
 *         {[25, 50, 75].map((percent, i) => (
 *           <div key={i} className="absolute left-0 w-full border-t border-white opacity-30" style={{ top: `${percent}%` }} />
 *         ))}
 *       </div>
 *       <div className="relative h-screen px-4 sm:px-6 md:px-8 lg:px-12 max-w-screen mx-auto text-white z-10">
 *         <div className="h-20 sm:h-24 lg:h-28 xl:h-32 2xl:h-36"></div>
 *         ... three absolutely-positioned text bands with SplitTextReveal ...
 *       </div>
 *     </section>
 *   );
 * }
 * ────────────────────────────────────────────────────────────────────── */

// Three installation photos used in the tilted hero stack (left thumbnail, big centre shot, right thumbnail).
// Each "slot" is positioned with plain CSS (top/left/right) so GSAP is free to own the card's own
// transform (rotation, scale, float, pointer tilt) without the two ever fighting over inline transform.
const STACK_PHOTOS = [
  {
    src: "/work/edii-awaas-hostel.webp",
    alt: "Vendooz vending machine installed at EDII Awaas hostel",
    slotClass: "left-0 top-[4%] w-[32vw] h-[21vw] sm:w-[14vw] sm:h-[9.5vw] max-w-[210px] max-h-[140px]",
    rotation: -8,
    z: 1,
  },
  {
    src: "/work/iitgn-campus.webp",
    alt: "Vendooz vending machine installed on the IIT Gandhinagar campus",
    slotClass:
      "left-1/2 -translate-x-1/2 top-0 w-[54vw] h-[36vw] sm:w-[31vw] sm:h-[20vw] max-w-[380px] max-h-[250px]",
    rotation: 0,
    z: 2,
  },
  {
    src: "/work/jeet-royal-hostel.webp",
    alt: "Vendooz vending machine installed at Jeet Royal hostel",
    slotClass: "right-0 top-[8%] w-[32vw] h-[21vw] sm:w-[14vw] sm:h-[9.5vw] max-w-[210px] max-h-[140px]",
    rotation: 7,
    z: 1,
  },
];

// How far each card flies outward/up as the user scrolls through the pinned hero
const EXIT_OFFSETS = [
  { x: "-14vw", y: "-26vw" },
  { x: "0vw", y: "-32vw" },
  { x: "14vw", y: "-26vw" },
];

export default function HeroSection() {
  const { isTransitionComplete } = useTransitionContext();
  const sectionRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const exitRefs = useRef<(HTMLDivElement | null)[]>([]);
  const footerRef = useRef<HTMLDivElement>(null);

  // Settle the stack into its resting position once the page curtain is gone, then let it idle-float
  useEffect(() => {
    if (!isTransitionComplete) return;
    const cards = cardRefs.current.filter((c): c is HTMLDivElement => Boolean(c));
    if (cards.length === 0) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    cards.forEach((card, i) => {
      gsap.set(card, {
        rotation: STACK_PHOTOS[i].rotation,
        transformPerspective: 1600,
        scale: 0.85,
        opacity: 0,
        y: 80, // below its resting spot — the stack rises into place (bottom to top)
      });
    });

    const tl = gsap.timeline({ delay: 0.75 });
    tl.to(cards, {
      scale: 1,
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power3.out",
      stagger: 0.12,
    });

    if (!prefersReducedMotion) {
      cards.forEach((card, i) => {
        tl.to(
          card,
          {
            y: `+=${i === 1 ? -12 : 12}`,
            duration: 2.6 + i * 0.3,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          },
          "+=0",
        );
      });
    }

    return () => {
      tl.kill();
    };
  }, [isTransitionComplete]);

  // Entrance order: headline (top to bottom), then photo stack (bottom to top), then —
  // once those have settled — the bottom tagline/location row, with the nav (Header2,
  // timed from HomePageClient) revealing last of all.
  useEffect(() => {
    if (!isTransitionComplete) return;
    const footer = footerRef.current;
    if (!footer) return;

    gsap.set(footer, { opacity: 0, y: 20 });
    const tween = gsap.to(footer, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      delay: 1.9,
      ease: "power3.out",
    });

    return () => {
      tween.kill();
    };
  }, [isTransitionComplete]);

  // No pin, no scroll-jacking: the hero scrolls away completely normally and the next
  // section (solid bg, higher z-index) naturally slides up and covers it, exactly like
  // the reference site. The only scroll-tied behaviour is the photos themselves flying
  // outward/up as the hero scrolls past — scrubbed to the natural scroll distance of
  // exactly one hero-height (top of hero at viewport top → bottom of hero at viewport
  // top), on a dedicated wrapper per card (exitRefs) so it never fights the
  // entrance/idle-float tween (above) over the same x/y — they own two different DOM
  // nodes.
  useEffect(() => {
    if (!isTransitionComplete) return;
    const section = sectionRef.current;
    const wrappers = exitRefs.current.filter((c): c is HTMLDivElement => Boolean(c));
    if (!section || wrappers.length === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const exitTl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: 0.6,
      },
    });

    wrappers.forEach((wrapper, i) => {
      exitTl.to(
        wrapper,
        {
          x: EXIT_OFFSETS[i].x,
          y: EXIT_OFFSETS[i].y,
          ease: "none",
        },
        0,
      );
    });

    return () => {
      exitTl.scrollTrigger?.kill();
      exitTl.kill();
    };
  }, [isTransitionComplete]);

  // Subtle pointer-driven 3D tilt on the photo stack (desktop/mouse only)
  useEffect(() => {
    const stack = stackRef.current;
    if (!stack || !isTransitionComplete) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cards = cardRefs.current.filter((c): c is HTMLDivElement => Boolean(c));
    const setters = cards.map((card, i) => ({
      rotY: gsap.quickTo(card, "rotationY", { duration: 0.6, ease: "power3.out" }),
      rotX: gsap.quickTo(card, "rotationX", { duration: 0.6, ease: "power3.out" }),
      depth: 6 + i * 3,
    }));

    const handleMove = (e: MouseEvent) => {
      const rect = stack.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      setters.forEach((s) => {
        s.rotY(px * s.depth);
        s.rotX(-py * s.depth);
      });
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [isTransitionComplete]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full sm:min-h-[100svh] bg-surface overflow-hidden flex flex-col"
    >
      {/* Top spacer for header */}
      <div className="h-20 sm:h-24 lg:h-28 xl:h-32 2xl:h-36 shrink-0" />

      {/* Giant kinetic wordmark + tilted photo stack */}
      <div className="relative sm:flex-1 flex flex-col items-center px-4 pt-[4vw] sm:pt-[2vw] min-h-[80vw] sm:min-h-0">
        {isTransitionComplete ? (
          <SplitTextReveal
            text="Smart Vending"
            className="font-sans font-bold text-text text-center leading-[1.05] tracking-[-0.02em] sm:tracking-[-0.03em] sm:whitespace-nowrap text-[13vw] sm:text-[11vw]"
            as="h1"
            direction="down"
            delay={0.6}
          />
        ) : (
          <h1 className="font-sans font-bold text-text text-center leading-[1.05] tracking-[-0.02em] sm:tracking-[-0.03em] sm:whitespace-nowrap text-[13vw] sm:text-[11vw] opacity-0">
            Smart Vending
          </h1>
        )}

        <div
          ref={stackRef}
          className="absolute left-1/2 -translate-x-1/2 top-[30vw] sm:top-[13vw] lg:top-[11vw] w-full max-w-4xl h-[42vw] sm:h-[20vw] max-h-[260px] [perspective:1600px]"
        >
          {STACK_PHOTOS.map((photo, i) => (
            <div
              key={photo.src}
              className={`absolute ${photo.slotClass}`}
              style={{ zIndex: photo.z }}
            >
              <div
                ref={(el) => {
                  exitRefs.current[i] = el;
                }}
                className="w-full h-full will-change-transform"
              >
                <div
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  className="w-full h-full rounded-lg overflow-hidden shadow-2xl will-change-transform [transform-style:preserve-3d]"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 640px) 34vw, 62vw"
                    className="object-cover pointer-events-none"
                    priority={i === 1}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer row: service summary + location, like the source tagline row */}
      <div
        ref={footerRef}
        className="relative sm:absolute sm:bottom-6 lg:bottom-10 sm:left-0 sm:right-0 z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-3 px-4 sm:px-6 md:px-8 lg:px-12 pb-6 sm:pb-0 text-text opacity-0"
      >
        <p className="max-w-sm text-sm sm:text-base lg:text-lg font-light">
          Smart vending machines, kiosks &amp; micro-markets for offices, campuses
          and gyms in Ahmedabad &amp; Gandhinagar.
        </p>
        <p className="text-sm sm:text-base lg:text-lg font-light flex items-center gap-2">
          <span>Based in Gandhinagar, India</span>
          <span className="opacity-40">|</span>
          <span>Scroll to explore ↓</span>
        </p>
      </div>
    </section>
  );
}
