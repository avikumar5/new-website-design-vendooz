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
import { site, phoneHref, emailHref, mapsHref, clients } from '../../lib/site';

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

            // 0. "Trusted by" card
            tl.fromTo(
                ".footer-trusted",
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
                0
            );

            // 1. Animate vertical line (from top to bottom)
            if (verticalLineRef.current) {
                tl.fromTo(
                    verticalLineRef.current,
                    { scaleY: 0, transformOrigin: "top" },
                    {
                        scaleY: 1,
                        duration: 0.8,
                        ease: "power3.out",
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
                        ease: "power3.out",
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
                <div className="max-w-screen mx-auto px-8 2xl:px-12 3xl:px-16 py-16 text-center">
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
            {/* Trusted by: same two-column grid + centre rule as the section below */}
            {clients.length > 0 && (
                <div className="footer-trusted max-w-screen mx-auto px-8 2xl:px-12 3xl:px-16 border-b border-border relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 xl:gap-16 2xl:gap-20 py-10 md:py-12 xl:py-14 2xl:py-16">
                    <div className="px-8 xl:px-12 2xl:px-16 flex flex-col justify-center">
                        <p className="flex items-center gap-3 uppercase text-sm xl:text-base 2xl:text-lg text-text-muted">
                            <span className="w-2.5 h-2.5 xl:w-3 xl:h-3 bg-primary rounded-full inline-block" aria-hidden="true"></span>
                            Trusted by
                        </p>
                        <p className="mt-3 xl:mt-4 text-xl md:text-2xl xl:text-3xl 2xl:text-4xl text-text font-medium leading-snug">
                            Institutions we keep stocked
                        </p>
                    </div>

                    <div className="px-8 xl:px-12 2xl:px-16 flex flex-col items-center">
                        <ul className="w-full grid grid-cols-2 items-center">
                        {clients.map((client, i) => (
                            <li
                                key={client.id}
                                className={`group flex flex-col items-center text-center gap-3 xl:gap-4 px-4 md:px-6 ${i > 0 ? "border-l border-border" : ""}`}
                            >
                                <Image
                                    src={client.logo}
                                    alt={`${client.name} logo`}
                                    width={client.width}
                                    height={client.height}
                                    className="h-14 w-14 md:h-16 md:w-16 xl:h-20 xl:w-20 2xl:h-24 2xl:w-24 object-contain transition-[filter,opacity] duration-500 [@media(hover:hover)]:grayscale [@media(hover:hover)]:opacity-70 group-hover:grayscale-0 group-hover:opacity-100"
                                />
                                <span className="text-sm md:text-base xl:text-lg 2xl:text-xl text-text-muted group-hover:text-text transition-colors">
                                    {client.name}
                                </span>
                            </li>
                        ))}
                        </ul>
                        <p className="mt-6 xl:mt-8 text-xs md:text-sm xl:text-base text-text-subtle tracking-wide">
                            <span aria-hidden="true" className="text-primary mr-2">+</span>
                            and a growing list of hostels and workplaces across Gandhinagar
                        </p>
                    </div>

                    <div className="absolute top-0 bottom-0 left-1/2 w-px bg-border hidden md:block" aria-hidden="true"></div>
                </div>
            )}

            {/* Top Section */}
            <div className="max-w-screen mx-auto px-8 2xl:px-12 3xl:px-16 section-y grid grid-cols-1 md:grid-cols-2 gap-12 xl:gap-16 2xl:gap-20 border-b border-border relative">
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
            <div className="footer-bottom max-w-screen mx-auto px-8 2xl:px-12 3xl:px-16 py-6 flex flex-col md:flex-row items-center justify-between text-xs md:text-sm xl:text-base 2xl:text-lg text-text-muted gap-2 xl:gap-3">
                {/* Left Logo */}
                <Image src="/logo_trim.png" alt="Vendooz logo" width={1385} height={276} className="h-7 md:h-8 xl:h-9 2xl:h-10 w-auto" priority />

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