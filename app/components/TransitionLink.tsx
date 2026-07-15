// components/TransitionLink.tsx
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import gsap from "gsap";

export default function TransitionLink({
    href,
    children,
    className,
    onClick,
}: {
    href: string;
    children: React.ReactNode;
    className?: string;
    onClick?: (e: React.MouseEvent) => void;
}) {
    const router = useRouter();

    const handleClick = (e: React.MouseEvent) => {
        e.preventDefault();

        if (onClick) {
            onClick(e);
        }

        const overlay = document.getElementById("page-transition-overlay");
        if (!overlay) {
            router.push(href);
            return;
        }

        const tl = gsap.timeline({
            onComplete: () => {
                router.push(href);
            },
        });

        // Animate curtain in before navigation
        tl.to(overlay, {
            x: "0%",
            duration: 0.5,
            ease: "power4.inOut",
        });
    };

    return (
        <Link href={href} onClick={handleClick} className={className}>
            {children}
        </Link>
    );
}
