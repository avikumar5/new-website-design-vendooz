"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Image from "next/image";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EmployeeType, getImageUrl, getPublishedEmployees } from '../../lib/static_data';

// Register ScrollTrigger (only on client)
if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

interface TeamSectionProps {
    teamDescription: string;
    employees: EmployeeType[];
}

export default function TeamSection({ teamDescription, employees }: TeamSectionProps) {
    const aboutSectionRef = useRef<HTMLDivElement>(null);
    const servicesSectionRef = useRef<HTMLDivElement>(null);
    const aboutHeadingRef = useRef<HTMLHeadingElement>(null);
    const aboutBadgeRef = useRef<HTMLDivElement>(null);
    const servicesBadgeRef = useRef<HTMLDivElement>(null);

    // State for managing popup
    const [selectedMember, setSelectedMember] = useState<number | null>(null);

    // Filter only published employees
    const teamMembers = getPublishedEmployees(employees).map((emp, index) => ({
        id: index,
        name: emp.name,
        designation: emp.designation,
        image: getImageUrl(emp.photo),
        description: emp.description
    }));

    // Function to recursively process text nodes and preserve HTML structure
    const wrapWordsInTextNodes = (element: Element) => {
        const walker = document.createTreeWalker(
            element,
            NodeFilter.SHOW_TEXT,
            null
        );

        const textNodes = [];
        let node: Node | null = walker.nextNode();
        while (node) {
            if (node.nodeValue && node.nodeValue.trim()) {
                textNodes.push(node);
            }
            node = walker.nextNode();
        }

        textNodes.forEach(textNode => {
            if (textNode.nodeValue !== null) {
                const words = textNode.nodeValue.split(/(\s+)/);
                const fragment = document.createDocumentFragment();

                words.forEach(word => {
                    if (word.trim()) {
                        // Create span for actual words
                        const span = document.createElement('span');
                        span.className = 'word-span';
                        span.style.display = 'inline';
                        span.style.transform = 'translateY(40px)';
                        span.style.opacity = '0';
                        span.textContent = word;
                        fragment.appendChild(span);
                    } else {
                        // Preserve spaces as text nodes
                        fragment.appendChild(document.createTextNode(word));
                    }
                });

                textNode.parentNode && textNode.parentNode.replaceChild(fragment, textNode);
            }
        });
    };

    const handleMemberClick = (memberId: number) => {
        setSelectedMember(memberId);
    };

    const closePopup = () => {
        setSelectedMember(null);
    };

    useEffect(() => {
        // Wrap words in all text elements
        const elementsToAnimate = [
            aboutHeadingRef.current,
            aboutBadgeRef.current?.querySelector('span'),
            servicesBadgeRef.current?.querySelector('span'),
        ].filter(Boolean);

        elementsToAnimate.forEach(element => {
            if (element) wrapWordsInTextNodes(element);
        });

        const ctx = gsap.context(() => {
            // About Section Animations
            if (aboutSectionRef.current) {
                // Animate badge
                gsap.from(aboutBadgeRef.current, {
                    y: 50,
                    opacity: 0,
                    duration: 0.8,
                    delay: 0.2,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: aboutSectionRef.current,
                        start: "top 80%",
                    },
                });

                // Animate badge text words
                if (aboutBadgeRef.current) {
                    gsap.to(aboutBadgeRef.current.querySelectorAll(".word-span"), {
                        y: 0,
                        opacity: 1,
                        duration: 0.6,
                        ease: "power2.out",
                        delay: 0.4,
                        stagger: {
                            amount: 0.8,
                            from: "start",
                        },
                        scrollTrigger: {
                            trigger: aboutSectionRef.current,
                            start: "top 80%",
                        },
                    });
                }
                // Animate main heading words
                if (aboutHeadingRef.current) {
                    gsap.to(aboutHeadingRef.current.querySelectorAll(".word-span"), {
                        y: 80,
                        scale: 0,
                        opacity: 1,
                        duration: 1,
                        ease: "power3.out",
                        delay: 0.6,
                        stagger: {
                            amount: 2,
                            from: "start",
                            ease: "power2.out"
                        },
                        scrollTrigger: {
                            trigger: aboutSectionRef.current,
                            start: "top 70%",
                        },
                    });
                }

                // Animate CTA button
                gsap.from(".about-cta", {
                    y: 80,
                    opacity: 0,
                    duration: 1,
                    ease: "power3.out",
                    delay: 1.5,
                    scrollTrigger: {
                        trigger: aboutSectionRef.current,
                        start: "top 70%",
                    },
                });
            }

            // Services Section Animations
            if (servicesSectionRef.current) {
                // Animate services badge
                gsap.from(servicesBadgeRef.current, {
                    y: 50,
                    opacity: 0,
                    duration: 0.8,
                    delay: 0.2,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: servicesSectionRef.current,
                        start: "top 80%",
                    },
                });
            }
        });

        return () => ctx.revert();
    }, []);

    return (
        <>
            {/* About Section */}
            <section
                ref={aboutSectionRef}
                className="relative w-full bg-surface flex items-center font-sans overflow-hidden"
            >
                <div className="relative z-10 max-w-screen mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20 py-12 sm:py-16 lg:py-24 xl:py-28 2xl:py-36 w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 2xl:gap-16 items-center">
                        {/* Left Content */}
                        <div className="lg:col-span-8">
                            {/* Badge */}
                            <div ref={aboutBadgeRef} className="relative flex items-center gap-3 xl:gap-4 2xl:gap-5 mb-8 sm:mb-12 xl:mb-14 2xl:mb-16">
                                <div className="w-3 h-3 xl:w-4 xl:h-4 2xl:w-5 2xl:h-5 rounded-full bg-primary" />
                                <span className="text-base sm:text-lg xl:text-xl 2xl:text-2xl text-secondary font-bold">
                                    The team
                                </span>
                                <div className="hidden sm:block absolute left-60 xl:left-72 2xl:left-80 top-1/2 -translate-y-1/2 w-screen h-px bg-gray-200/90 -z-10"></div>
                            </div>

                            {/* Heading - Dynamic from CMS */}
                            <h2
                                ref={aboutHeadingRef}
                                className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.5rem] xl:text-5xl 2xl:text-6xl font-semibold leading-snug sm:leading-tight text-secondary mb-6 sm:mb-8 xl:mb-10 2xl:mb-12"
                                dangerouslySetInnerHTML={{ __html: teamDescription }}
                            />
                        </div>
                        <div className="lg:col-span-4 flex justify-end mt-6 lg:mt-0">
                            <Link
                                href="/contact"
                                className="about-cta group relative flex items-center gap-3 sm:gap-4 xl:gap-5 2xl:gap-6 px-5 sm:px-6 xl:px-7 2xl:px-9 py-2.5 sm:py-3 xl:py-3.5 2xl:py-4 rounded-full border border-gray-300 bg-surface text-secondary text-sm sm:text-base xl:text-lg 2xl:text-xl font-medium transition-all duration-300 hover:bg-gray-100"
                            >
                                <span>Get in touch</span>
                                <div className="relative flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 xl:w-12 xl:h-12 2xl:w-14 2xl:h-14 rounded-full bg-secondary group-hover:bg-primary transition-colors duration-300 overflow-hidden">
                                    {/* Arrow Icons */}
                                    <svg
                                        className="absolute left-1/2 -translate-x-1/2 text-surface opacity-100 group-hover:opacity-0 transition-all duration-300 w-5 h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7"
                                        viewBox="0 0 24 24" fill="none"
                                    >
                                        <path d="M4 12H20M20 12L14 6M20 12L14 18"
                                            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <svg
                                        className="absolute left-full opacity-0 group-hover:left-1/2 group-hover:opacity-100 -translate-x-1/2 transition-all duration-300 w-5 h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7"
                                        viewBox="0 0 24 24" fill="none"
                                    >
                                        <path d="M4 12H20M20 12L14 6M20 12L14 18"
                                            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Members Section */}
            {teamMembers.length > 0 ? (
                <section className="flex flex-wrap w-full">
                    {teamMembers.map((member) => (
                        <div key={member.id} className="flex-1 min-w-0 group relative overflow-hidden">
                            <div
                                className="relative w-full h-auto aspect-[3/2] cursor-pointer"
                                onClick={() => handleMemberClick(member.id)}
                            >
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 sm:group-hover:scale-105"
                                />
                            </div>

                            {/* Desktop Hover Overlay */}
                            <div className="hidden sm:block absolute inset-x-0 bottom-0 p-4 xl:p-5 2xl:p-6 bg-white/90 text-center
                                            transform translate-y-full group-hover:translate-y-0
                                            transition-all duration-300 ease-out invisible group-hover:visible">
                                <h3 className="text-lg sm:text-xl xl:text-2xl 2xl:text-3xl font-medium text-gray-900">
                                    {member.name}
                                </h3>
                                <p className="text-sm sm:text-base xl:text-lg 2xl:text-xl text-gray-600">
                                    {member.designation}
                                </p>
                            </div>

                            {/* Desktop Static Info (shows when not hovering) */}
                            <div className="hidden sm:block p-4 xl:p-5 2xl:p-6 bg-white text-center group-hover:opacity-0 transition-opacity duration-300">
                                <h3 className="text-sm sm:text-base xl:text-lg 2xl:text-xl font-medium text-gray-900 flex items-center justify-center gap-2 xl:gap-3 2xl:gap-4">
                                    {member.name}
                                    <span className="w-1.5 h-1.5 xl:w-2 xl:h-2 2xl:w-2.5 2xl:h-2.5 rounded-full bg-yellow-400 inline-block"></span>
                                    <span className="text-gray-500">{member.designation}</span>
                                </h3>
                            </div>
                        </div>
                    ))}
                </section>
            ) : (
                <section className="w-full bg-white py-12 xl:py-16 2xl:py-20 text-center">
                    <p className="text-gray-500 text-base xl:text-lg 2xl:text-xl">No team members to display at the moment.</p>
                </section>
            )}

            {/* Mobile Popup */}
            {selectedMember !== null && (
                <div className="sm:hidden fixed inset-0 bg-white bg-opacity-20 z-50 flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-sm mx-auto relative">
                        {/* Close Button */}
                        <button
                            onClick={closePopup}
                            className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center"
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>

                        {/* Member Image */}
                        <div className="w-full aspect-[4/3]">
                            <img
                                src={teamMembers.find(m => m.id === selectedMember)?.image}
                                alt={teamMembers.find(m => m.id === selectedMember)?.name}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Member Info */}
                        <div className="p-6">
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                {teamMembers.find(m => m.id === selectedMember)?.name}
                            </h3>
                            <p className="text-base text-[#B13053] font-medium mb-4">
                                {teamMembers.find(m => m.id === selectedMember)?.designation}
                            </p>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                {teamMembers.find(m => m.id === selectedMember)?.description}
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}