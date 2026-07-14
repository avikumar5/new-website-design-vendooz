import React from 'react';
import Header from '../components/Header';
import HeroServiceSection from "../components/services/HeroServiceSection";
import Footer from "../components/landing_page/Footer";
import AboutServiceSection from "../components/services/AboutServiceSection";
import ContactSection from "../components/landing_page/contactSection";
import ConstructionService from '../components/services/ConstructionService';
import { getServicePageData, processConstructionCards } from '../lib/service_payload';
import ServicePageClient from '../components/ServicePageClient';

export const revalidate = 60; // Revalidate every 60 seconds

export default async function ServicePage() {
    // Fetch data from Payload CMS
    const serviceData = await getServicePageData();

    // Fallback if no data is available
    if (!serviceData) {
        return (
            <div className="flex items-center justify-center bg-surface text-text">
                <p className="text-text-muted">Unable to load service page content. Please try again later.</p>
            </div>
        );
    }

    // Process construction cards to ensure proper image URLs
    const processedConstructionCards = processConstructionCards(serviceData.construction_zone_cards);

    return (
        <div className='bg-surface'>
            <Header />
            <ServicePageClient
                heroHeadings={serviceData.hero_h1}
                sideTexts={serviceData.hero_side_text}
                cardData={serviceData.card_data}
            />
            <AboutServiceSection mainParagraph={serviceData.main_paragraph} />
            <ConstructionService constructionCards={processedConstructionCards} />
            <ContactSection />
            <Footer />
        </div>
    );
}