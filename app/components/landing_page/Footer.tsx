"use client";
import Link from "next/link";
import TransitionLink from "../TransitionLink";
import SplitTextReveal from "../SplitTextReveal";
import { usePathname } from "next/navigation";
import { FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { site, phoneHref, emailHref, mapsHref } from '../../lib/site';

gsap.registerPlugin(ScrollTrigger);

interface Address {
    address: string;
    label?: string;
    id?: string;
}

interface SocialLinks {
    instagram?: string;
    facebook?: string;
    linkedin?: string;
}

interface FooterContent {
    phone_number: string;
    email: string;
    addresses: Address[];
    social_links: SocialLinks;
    isActive: boolean;
}

export default function Footer() {
    const pathname = usePathname();
    const footerRef = useRef<HTMLDivElement>(null);
    const verticalLineRef = useRef<HTMLDivElement>(null);
    const horizontalLineRef = useRef<HTMLDivElement>(null);
    const [footerContent] = useState<FooterContent | null>({
        phone_number: site.phone,
        email: site.email,
        addresses: [
            { label: "Corporate Office", address: `${site.address.line}, ${site.address.city}-${site.address.postalCode}` }
        ],
        social_links: site.social,
        isActive: true
    });
    const [loading] = useState(false);

    const navLinks = [
        { label: "Home", href: "/" },
        { label: "Services", href: "/services" },
        { label: "Work", href: "/work" },
        { label: "About", href: "/about" },
        { label: "Contact", href: "/contact" },
    ];

    // GSAP animations
    useEffect(() => {
        if (!footerRef.current || loading) return;

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: footerRef.current,
                    start: "top 85%",
                },
            });

            // 1. Animate vertical line (from top to bottom)
            if (verticalLineRef.current) {
                tl.fromTo(
                    verticalLineRef.current,
                    { scaleY: 0, transformOrigin: "top" },
                    {
                        scaleY: 1,
                        duration: 0.8,
                        ease: "power2.out",
                    },
                    0
                );
            }

            // 2. Animate left nav links one by one
            tl.fromTo(
                ".footer-left li",
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.6,
                    ease: "power3.out",
                    stagger: 0.15,
                },
                "-=0.4"
            );

            // 3. Animate right section
            tl.fromTo(
                ".footer-right",
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
                "-=0.4"
            );

            // 4. Animate horizontal line (from left to right)
            if (horizontalLineRef.current) {
                tl.fromTo(
                    horizontalLineRef.current,
                    { scaleX: 0, transformOrigin: "left" },
                    {
                        scaleX: 1,
                        duration: 0.8,
                        ease: "power2.out",
                    },
                    "-=0.3"
                );
            }

            // 5. Animate bottom section
            tl.fromTo(
                ".footer-bottom",
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
                "-=0.4"
            );
        }, footerRef);

        return () => ctx.revert();
    }, [loading]);

    if (loading) {
        return (
            <footer className="bg-surface text-text-muted">
                <div className="max-w-screen mx-auto px-6 py-16 text-center">
                    <p className="text-base md:text-lg xl:text-xl 2xl:text-2xl">Loading...</p>
                </div>
            </footer>
        );
    }

    return (
        <footer
            ref={footerRef}
            className="bg-surface text-text-muted overflow-hidden"
        >
            {/* Top Section */}
            <div className="max-w-screen mx-auto px-6 md:px-8 xl:px-12 2xl:px-16 py-12 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-12 xl:gap-16 2xl:gap-20 border-b border-border relative">
                {/* Left: Navigation */}
                <div className="footer-left">
                    <ul className="space-y-2 md:space-y-3 xl:space-y-4 text-xl md:text-2xl xl:text-3xl 2xl:text-4xl px-8 xl:px-12 2xl:px-16">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <li key={link.href}>
                                    <TransitionLink
                                        href={link.href}
                                        className="flex items-center gap-2 xl:gap-3 2xl:gap-4 hover:text-text transition"
                                    >
                                        {isActive && (
                                            <span className="w-2 h-2 xl:w-3 xl:h-3 2xl:w-4 2xl:h-4 rounded-full bg-primary" />
                                        )}
                                        <SplitTextReveal
                                            text={link.label}
                                            className={isActive ? "text-text font-semibold" : ""}
                                            as="span"
                                        />
                                    </TransitionLink>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                {/* Right: Contact Info + Address */}
                <div className="footer-right space-y-6 xl:space-y-8 2xl:space-y-10 px-8 xl:px-12 2xl:px-16">
                    {/* Contact Info */}
                    {footerContent && (
                        <div>
                            <a href={phoneHref} className="block text-base md:text-lg xl:text-xl 2xl:text-2xl text-text font-medium hover:text-primary transition-colors">
                                {footerContent.phone_number}
                            </a>
                            <a href={emailHref} className="block text-base md:text-lg xl:text-xl 2xl:text-2xl mt-1 xl:mt-2 text-text font-medium hover:text-primary transition-colors">
                                {footerContent.email}
                            </a>
                        </div>
                    )}

                    {/* Addresses - Dynamic grid based on number of addresses */}
                    {footerContent && footerContent.addresses.length > 0 && (
                        <div className={`grid grid-cols-1 ${footerContent.addresses.length > 1 ? 'md:grid-cols-2' : ''} gap-6 xl:gap-8 2xl:gap-10`}>
                            {footerContent.addresses.map((addr, index) => (
                                <div key={addr.id || index}>
                                    {addr.label && (
                                        <h4 className="text-text-subtle text-xs md:text-sm xl:text-base 2xl:text-lg">{addr.label}</h4>
                                    )}
                                    <p className="mt-2 text-xs md:text-sm xl:text-base 2xl:text-lg whitespace-pre-line">
                                        <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                                            {addr.address}
                                        </a>
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Socials */}
                    {footerContent && footerContent.social_links && (
                        <div className="flex gap-4 xl:gap-5 2xl:gap-6 pt-2">
                            {footerContent.social_links.instagram && (
                                <Link
                                    href={footerContent.social_links.instagram}
                                    className="hover:text-text transition-colors"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <FaInstagram className="w-5 h-5 xl:w-6 xl:h-6 2xl:w-8 2xl:h-8" />
                                </Link>
                            )}
                            {footerContent.social_links.facebook && (
                                <Link
                                    href={footerContent.social_links.facebook}
                                    className="hover:text-text transition-colors"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <FaFacebookF className="w-5 h-5 xl:w-6 xl:h-6 2xl:w-8 2xl:h-8" />
                                </Link>
                            )}
                            {footerContent.social_links.linkedin && (
                                <Link
                                    href={footerContent.social_links.linkedin}
                                    className="hover:text-text transition-colors"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <FaLinkedinIn className="w-5 h-5 xl:w-6 xl:h-6 2xl:w-8 2xl:h-8" />
                                </Link>
                            )}
                        </div>
                    )}
                </div>

                {/* Vertical Divider Line - Animated */}
                <div
                    ref={verticalLineRef}
                    className="absolute top-0 bottom-0 left-1/2 w-px bg-border hidden md:block"
                ></div>
            </div>

            {/* Horizontal Divider Line - Animated (replacing border-b) */}
            <div
                ref={horizontalLineRef}
                className="h-px bg-border w-full"
            ></div>

            {/* Bottom Section */}
            <div className="footer-bottom max-w-screen mx-auto px-12 md:px-20 xl:px-24 2xl:px-32 py-6 flex flex-col md:flex-row items-center justify-between text-xs md:text-sm xl:text-base 2xl:text-lg text-text-muted gap-2 xl:gap-3">
                {/* Left Logo */}
                <div className="relative w-32 h-12 md:w-40 md:h-16 xl:w-48 xl:h-20 2xl:w-56 2xl:h-24">
                    <Image
                        src="/logo_full.png"
                        alt="Company Logo"
                        fill
                        className="object-contain scale-[2.5]"
                        style={{
                            willChange: "transform",
                        }}
                        priority
                    />
                </div>

                {/* Center Copyright */}
                <div className="flex items-center gap-2">
                    <a
                        href="http://kshitizkumar.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-primary transition-colors"
                    >
                        By Kshitiz Kumar
                    </a>
                </div>

                {/* Policies */}
                <div className="flex gap-4 xl:gap-6 2xl:gap-8">
                    <a href="#" className="hover:text-text transition-colors">
                        <SplitTextReveal text="Privacy Policy" as="span" />
                    </a>
                    <a href="#" className="hover:text-text transition-colors">
                        <SplitTextReveal text="Cookie Policy" as="span" />
                    </a>
                </div>
            </div>
        </footer>
    );
}