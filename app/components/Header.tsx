'use client'

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import TransitionLink from './TransitionLink';
import { VscClose } from 'react-icons/vsc';
import Image from 'next/image';
import { FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import gsap from 'gsap';
import { usePathname } from 'next/navigation';
import { site, phoneHref, emailHref, mapsHref } from '../lib/site';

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

export default function Header() {
    const pathname = usePathname();
    const menuLinks = [
        { href: "/", label: "Home" },
        { href: "/services", label: "Services" },
        { href: "/work", label: "Work" },
        { href: "/about", label: "About" },
        { href: "/contact", label: "Contact" },
    ];
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isHeaderVisible, setIsHeaderVisible] = useState(true);
    const [hasScrolled, setHasScrolled] = useState(false);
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
    const lastScrollY = useRef(0);

    const handleScroll = () => {
        // Don't hide header when menu is open
        if (isMenuOpen) return;

        const currentScrollY = window.scrollY;
        const isLg = window.innerWidth >= 1024;

        if (currentScrollY > 0 && !hasScrolled) {
            setHasScrolled(true);
        }

        if (currentScrollY < lastScrollY.current && currentScrollY > 100) {
            setIsHeaderVisible(true);
        } else if (currentScrollY > lastScrollY.current) {
            setIsHeaderVisible(false);
        } else if (currentScrollY <= 100) {
            setIsHeaderVisible(!isLg);
        }

        lastScrollY.current = currentScrollY;
    };

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isMenuOpen, hasScrolled]);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    // GSAP animations for menu content
    useEffect(() => {
        if (isMenuOpen) {
            const tl = gsap.timeline(
                { delay: 0.7 }
            );

            // Animate contact heading
            tl.fromTo(
                '.menu-contact-heading',
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, ease: 'power3.out' },
                0.2
            );

            // Animate contact info (phone and email)
            tl.fromTo(
                '.menu-contact-info',
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.1 },
                0.3
            );

            // Animate addresses
            tl.fromTo(
                '.menu-address',
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.15 },
                0.4
            );

            // Animate social icons
            tl.fromTo(
                '.menu-social',
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, ease: 'power3.out' },
                0.5
            );

            // Animate navigation links
            tl.fromTo(
                '.menu-nav-link',
                { y: 60, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.1 },
                0.3
            );
        }
    }, [isMenuOpen]);

    return (
        <>
            {/* Main Header */}
            <header
                className={`fixed top-0 left-0 right-0 z-50 flex items-center border-b border-border justify-between px-8 2xl:px-12 3xl:px-16 py-2 md:py-4 2xl:py-5 3xl:py-6 bg-surface text-secondary transition-transform duration-500 ease-in-out ${(isMenuOpen || isHeaderVisible) ? 'translate-y-0' : '-translate-y-full'
                    } ${!hasScrolled ? 'lg:-translate-y-full' : ''}`}
            >
                {/* Logo */}
                <TransitionLink href="/" className="flex flex-col items-start">
                    <div className="relative w-32 h-10 md:w-40 md:h-16 2xl:w-52 2xl:h-20 3xl:w-64 3xl:h-24">
                        <Image
                            src="/logo_full.png"
                            alt="Vendooz logo"
                            fill
                            className="object-contain scale-[2.5]"
                            priority
                        />
                    </div>
                </TransitionLink>

                {/* Menu Button with Slide Animation */}
                <button
                    onClick={toggleMenu}
                    aria-expanded={isMenuOpen}
                    aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                    className="relative flex items-center justify-center px-4 2xl:px-5 3xl:px-6 py-2 2xl:py-2.5 3xl:py-3 border border-border rounded-full transition-all duration-300 hover:bg-secondary hover:text-surface overflow-hidden"
                >
                    {/* Text Container with Slide */}
                    <div className="relative w-12 2xl:w-14 3xl:w-16 h-5 2xl:h-6 3xl:h-7 overflow-hidden">
                        <span
                            className={`absolute inset-0 flex items-center justify-center text-sm 2xl:text-base 3xl:text-lg transition-all duration-500 ease-in-out ${isMenuOpen
                                ? '-translate-y-full opacity-0'
                                : 'translate-y-0 opacity-100'
                                }`}
                        >
                            Menu
                        </span>
                        <span
                            className={`absolute inset-0 flex items-center justify-center text-sm 2xl:text-base 3xl:text-lg uppercase transition-all duration-500 ease-in-out ${isMenuOpen
                                ? 'translate-y-0 opacity-100'
                                : 'translate-y-full opacity-0'
                                }`}
                        >
                            Close
                        </span>
                    </div>

                    {/* Icon Container with Slide Transition */}
                    <div className="ml-2 2xl:ml-3 3xl:ml-4 relative w-4 2xl:w-5 3xl:w-6 h-4 2xl:h-5 3xl:h-6 flex items-center justify-center overflow-hidden">
                        {/* Hamburger Icon */}
                        <span
                            className={`absolute flex flex-col justify-between w-full h-2.5 2xl:h-3 3xl:h-3.5 transition-all duration-500 ease-in-out ${isMenuOpen
                                ? '-translate-y-full opacity-0'
                                : 'translate-y-0 opacity-100'
                                }`}
                        >
                            <span className="block w-full h-0.5 bg-current"></span>
                            <span className="block w-full h-0.5 bg-current"></span>
                        </span>

                        {/* Close Icon */}
                        <VscClose
                            className={`absolute text-xl 2xl:text-2xl 3xl:text-3xl transition-all duration-500 ease-in-out ${isMenuOpen
                                ? 'translate-y-0 opacity-100'
                                : 'translate-y-full opacity-0'
                                }`}
                        />
                    </div>
                </button>
            </header>

            {/* Full-Screen Menu Overlay */}
            <div
                className={`fixed top-0 left-0 right-0 z-40 transition-transform duration-700 ease-in-out bg-surface ${isMenuOpen ? 'overflow-y-auto' : 'overflow-hidden'}`}
                style={{
                    height: '100vh',
                    transform: isMenuOpen ? 'translateY(0)' : 'translateY(-100%)',
                    pointerEvents: isMenuOpen ? 'auto' : 'none'
                }}
            >
                {/* Close Button - Removed since it's now in the header */}

                {/* Overlay Content (Two Columns) */}
                <div className="grid grid-cols-1 md:grid-cols-2 h-full px-12 2xl:px-16 3xl:px-24 py-20 2xl:py-28 3xl:py-36 gap-12 2xl:gap-16 3xl:gap-20 relative">
                    {/* Vertical Divider Line */}
                    <div className="absolute top-0 bottom-0 left-1/2 w-px bg-border hidden md:block"></div>
                    {/* Left Side: Contact Info */}
                    <div className="hidden md:flex flex-col justify-start pt-10 text-text-muted">
                        {!loading && footerContent ? (
                            <>
                                <div>
                                    <h4 className="menu-contact-heading uppercase text-sm 2xl:text-base 3xl:text-lg mb-1 flex items-center gap-2 2xl:gap-3 3xl:gap-4 pt-10 pb-20">
                                        <span className="w-2 h-2 2xl:w-3 2xl:h-3 3xl:w-4 3xl:h-4 bg-primary rounded-full inline-block"></span>
                                        Contact us
                                    </h4>
                                    <a href={phoneHref} className="menu-contact-info block text-lg 2xl:text-xl 3xl:text-2xl font-medium text-text hover:text-primary transition-colors">{footerContent.phone_number}</a>
                                    <a href={emailHref} className="menu-contact-info block text-lg 2xl:text-xl 3xl:text-2xl font-medium text-text hover:text-primary transition-colors">{footerContent.email}</a>
                                </div>

                                <div className="pt-20 space-y-6 2xl:space-y-8 3xl:space-y-10">
                                    {footerContent.addresses.map((addr, index) => (
                                        <div key={addr.id || index} className="menu-address">
                                            {addr.label && (
                                                <h5 className="text-sm 2xl:text-base 3xl:text-lg text-text-subtle">{addr.label}</h5>
                                            )}
                                            <p className="whitespace-pre-line text-base 2xl:text-lg 3xl:text-xl text-text-muted"><a href={mapsHref} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">{addr.address}</a></p>
                                        </div>
                                    ))}
                                </div>

                                {/* Socials */}
                                {footerContent.social_links && (
                                    <div className="menu-social flex gap-4  pt-20">
                                        {footerContent.social_links.instagram && (
                                            <Link
                                                href={footerContent.social_links.instagram}
                                                className="text-text-muted hover:text-primary transition-colors"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                <FaInstagram size={20} className="2xl:w-6 2xl:h-6 3xl:w-8 3xl:h-8" />
                                            </Link>
                                        )}
                                        {footerContent.social_links.facebook && (
                                            <Link
                                                href={footerContent.social_links.facebook}
                                                className="text-text-muted hover:text-primary transition-colors"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                <FaFacebookF size={20} className="2xl:w-6 2xl:h-6 3xl:w-8 3xl:h-8" />
                                            </Link>
                                        )}
                                        {footerContent.social_links.linkedin && (
                                            <Link
                                                href={footerContent.social_links.linkedin}
                                                className="text-text-muted hover:text-primary transition-colors"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                <FaLinkedinIn size={20} className="2xl:w-6 2xl:h-6 3xl:w-8 3xl:h-8" />
                                            </Link>
                                        )}
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="flex items-center justify-center h-full">
                                <p className="text-text-muted text-base 2xl:text-lg 3xl:text-xl">Loading contact info...</p>
                            </div>
                        )}
                    </div>

                    {/* Right Side: Navigation */}
                    <div className="flex flex-col justify-center items-start md:justify-start pt-0 md:pt-10 space-y-8 text-5xl 2xl:text-6xl 3xl:text-7xl 4xl:text-8xl font-bold text-secondary h-full">
                        {menuLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <TransitionLink
                                    key={link.href}
                                    href={link.href}
                                    onClick={toggleMenu}
                                    className="menu-nav-link flex items-center gap-3 2xl:gap-4 3xl:gap-5"
                                >
                                    {isActive && (
                                        <span className="w-3 h-3 2xl:w-4 2xl:h-4 3xl:w-5 3xl:h-5 bg-primary rounded-full" />
                                    )}
                                    <span>{link.label}</span>
                                </TransitionLink>
                            );
                        })}
                    </div>
                </div>
            </div>
        </>
    );
}