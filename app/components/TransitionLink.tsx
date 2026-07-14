// components/TransitionLink.tsx
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { useRef } from "react";

export default function TransitionLink({
    href,
    children,
    className,
}: {
    href: string;
    children: React.ReactNode;
    className?: string;
}) {
    const router = useRouter();
    const overlayRef = document.getElementById("page-transition-overlay");

    const handleClick = (e: React.MouseEvent) => {
        e.preventDefault();
        if (!overlayRef) {
            router.push(href);
            return;
        }

        const tl = gsap.timeline({
            onComplete: () => {
                router.push(href);
            },
        });

        // Animate curtain in before navigation
        tl.to(overlayRef, {
            x: "0%",
            duration: 0.5,
            ease: "power4.inOut",
        });
    };

    return (
        <a href={href} onClick={handleClick} className={className}>
            {children}
        </a>
    );
}
