'use client';
import React from 'react';
import { useTransitionContext } from "../components/TransitionProvider";
import Header2 from '../components/header2';
import HeroServiceSection from "../components/services/HeroServiceSection";

interface ServicePageClientProps {
    heroHeadings: Array<{ text: string }>;
    sideTexts: Array<{ text: string }>;
    cardData: Array<{
        title: string;
        description: string;
    }>;
}

export default function ServicePageClient({ 
    heroHeadings, 
    sideTexts, 
    cardData 
}: ServicePageClientProps) {
    const { isTransitionComplete } = useTransitionContext();

    return (
        <div className="relative">
            {isTransitionComplete && (
                <div className="absolute top-0 left-0 right-0 z-50">
                    <Header2 textColor="white" logoFilter="brightness(10) contrast(200%)" />
                </div>
            )}
            <HeroServiceSection
                heroHeadings={heroHeadings}
                sideTexts={sideTexts}
                cardData={cardData}
            />
        </div>
    );
}