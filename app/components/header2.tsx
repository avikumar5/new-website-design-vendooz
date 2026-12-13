"use client";
import React, { useRef, useEffect } from 'react';
import Image from "next/image";
import TransitionLink from "./TransitionLink";
import SplitTextReveal from "./SplitTextReveal";
import { usePathname } from "next/navigation";
import { gsap } from 'gsap';

interface Header2Props {
    logoSrc?: string;
    logoAlt?: string;
    textColor?: 'black' | 'white';
    logoFilter?: string;
    backgroundColor?: string;
    /** Seconds before the reveal starts — lets a page time it against its own hero sequence. */
    delay?: number;
}

const Header2: React.FC<Header2Props> = ({
    logoSrc = "/logo_trim.png",
    logoAlt = "Vendooz Logo",
    textColor = 'black',
    logoFilter,
    backgroundColor = 'transparent',
    delay = 0.3,
}) => {
    const headerRef = useRef<HTMLElement>(null);
    const pathname = usePathname();

    const links = [
        { href: "/", label: "Home" },
        { href: "/services", label: "Services" },
        { href: "/work", label: "Work" },
        { href: "/about", label: "About" },
        { href: "/contact", label: "Contact" },
    ];

    useEffect(() => {
        if (headerRef.current) {
            gsap.set(headerRef.current, { y: -100, opacity: 0 });
            gsap.to(headerRef.current, {
                y: 0,
                opacity: 1,
                duration: 0.8,
                delay,
                ease: "power3.out"
            });
        }
    }, [delay]);

    const textColorClass = textColor === 'white' ? 'text-white' : 'text-text';
    const isActiveColor = textColor === 'white' ? 'text-white' : 'text-text';
    const isInactiveColor = textColor === 'white' ? 'text-white/60' : 'text-text-muted';
    const isHoverColor = textColor === 'white' ? 'hover:text-white' : 'hover:text-primary';

    return (
        <header
            ref={headerRef}
            className={`hidden lg:flex bg-surface flex-row justify-between items-center py-6 2xl:py-8 3xl:py-10 gap-4 sm:gap-0 px-8 2xl:px-12 3xl:px-16 max-w-screen mx-auto ${textColorClass}`}
            style={{ backgroundColor }}
        >
            <TransitionLink href="/" className="block transition-opacity hover:opacity-80">
                <Image
                    src={logoSrc}
                    alt={logoAlt}
                    width={1385}
                    height={276}
                    className="h-8 xl:h-9 2xl:h-10 3xl:h-12 w-auto"
                    style={{ filter: logoFilter }}
                    priority
                />
            </TransitionLink>

            <nav className="flex flex-wrap justify-center sm:justify-end items-center gap-3 sm:gap-6 lg:gap-10 xl:gap-12 2xl:gap-16">
                {links.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                        <TransitionLink
                            key={link.href}
                            href={link.href}
                            className={`flex items-center gap-2 xl:gap-3 text-sm sm:text-base lg:text-lg xl:text-xl 2xl:text-2xl transition-all duration-300 ${isHoverColor} ${
                                isActive ? isActiveColor : isInactiveColor
                            }`}
                        >
                            {isActive && <span className="w-2 h-2 xl:w-2.5 xl:h-2.5 2xl:w-3 2xl:h-3 rounded-full bg-primary" />}
                            <SplitTextReveal
                                text={link.label}
                                className={isActive ? "font-semibold" : "font-light"}
                                as="span"
                            />
                        </TransitionLink>
                    );
                })}
            </nav>
        </header>
    );
};

export default Header2;