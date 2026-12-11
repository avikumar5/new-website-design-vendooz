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
}

const Header2: React.FC<Header2Props> = ({
    logoSrc = "/logo_full.png",
    logoAlt = "Vendooz Logo",
    textColor = 'black',
    logoFilter,
    backgroundColor = 'transparent'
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
                delay: 0.3,
                ease: "power3.out"
            });
        }
    }, []);

    const textColorClass = textColor === 'white' ? 'text-white' : 'text-text';
    const isActiveColor = textColor === 'white' ? 'text-white' : 'text-text';
    const isInactiveColor = textColor === 'white' ? 'text-white/60' : 'text-text-muted';
    const isHoverColor = textColor === 'white' ? 'hover:text-white' : 'hover:text-primary';

    return (
        <header
            ref={headerRef}
            className={`hidden lg:flex bg-surface flex-row justify-between items-center py-4 gap-4 sm:gap-0 px-8 2xl:px-12 3xl:px-16 max-w-screen mx-auto ${textColorClass}`}
            style={{ backgroundColor }}
        >
            <div className="relative w-36 h-16 sm:w-48 sm:h-20 lg:w-60 lg:h-28 xl:w-72 xl:h-36 2xl:w-84 2xl:h-44">
                <TransitionLink href="/" className="relative w-36 h-16 sm:w-48 sm:h-20 lg:w-60 lg:h-28 xl:w-72 xl:h-36 2xl:w-84 2xl:h-44 block transition-opacity hover:opacity-80">
                    <Image
                        src={logoSrc}
                        alt={logoAlt}
                        fill
                        className="object-contain scale-[1.5]"
                        style={{
                            filter: logoFilter
                        }}
                        priority
                    />
                </TransitionLink>
            </div>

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