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

        // Reset overlay instantly before animation (so it covers page immediately)
        gsap.set(overlayRef.current, { x: "-100%" });

        const tl = gsap.timeline();

        // 👇 bring it in instantly to cover new page
        tl.to(overlayRef.current, {
            x: "0%",
            duration: 0.3,
            ease: "power4.inOut",
        });

        // 👇 wipe it out to the right to reveal page
        tl.to(overlayRef.current, {
            x: "100%",
            duration: 0.6,
            ease: "power4.inOut",
            delay: 0.15,
        });
    }, [pathname]);

    return (
        <div
            ref={overlayRef}
            className="fixed inset-0 bg-primary z-[9999] pointer-events-none"
            style={{ transform: "translateX(-100%)" }}
        />
    );
}
