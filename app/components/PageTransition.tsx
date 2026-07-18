"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { usePathname } from "next/navigation";

export default function PageTransition() {
    const overlayRef = useRef<HTMLDivElement>(null);
    const pathname = usePathname();
    const [firstLoad, setFirstLoad] = useState(true);

    useEffect(() => {
        if (firstLoad) {
            setFirstLoad(false);
            return; // skip on initial load
        }

        if (!overlayRef.current) return;

        // Check if the overlay is already covering the page (value is near 0)
        // gsap.getProperty returns number 0 or string like "0px" / "0%"
        const currentX = gsap.getProperty(overlayRef.current, "x");
        const isCovered = currentX === "0%" || currentX === 0 || currentX === "0px";

        const tl = gsap.timeline();

        if (isCovered) {
            // Already covering page (curtain was animated in by TransitionLink)
            // Just reveal the page by sliding the curtain out to the right
            tl.to(overlayRef.current, {
                x: "100%",
                duration: 0.6,
                ease: "power4.inOut",
                delay: 0.15,
            });
        } else {
            // Fallback for standard links or history navigation
            gsap.set(overlayRef.current, { x: "-100%" });
            tl.to(overlayRef.current, {
                x: "0%",
                duration: 0.3,
                ease: "power4.inOut",
            });
            tl.to(overlayRef.current, {
                x: "100%",
                duration: 0.6,
                ease: "power4.inOut",
                delay: 0.15,
            });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pathname]);

    return (
        <div
            id="page-transition-overlay"
            ref={overlayRef}
            className="fixed inset-0 bg-primary z-[9999] pointer-events-none"
            style={{ transform: "translateX(-100%)" }}
        />
    );
}
