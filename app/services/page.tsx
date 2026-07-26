import React from 'react';
import type { Metadata } from 'next';
import Header from '../components/Header';
import Footer from "../components/landing_page/Footer";
import AboutServiceSection from "../components/services/AboutServiceSection";
import ContactSection from "../components/landing_page/contactSection";
import ConstructionService from '../components/services/ConstructionService';
import { staticServiceData, processConstructionCards } from '../lib/static_data';
import ServicePageClient from '../components/ServicePageClient';
import JsonLd from '../components/seo/JsonLd';
import { createPageMetadata, getCanonicalUrl } from '../lib/seo.config';

export const metadata: Metadata = createPageMetadata({
    title: "Automated Retail & Vending Machine Services | Vendooz",
    description: "From concept design to installation and breakroom coffee setup, explore Vendooz's comprehensive automated retail services in Ahmedabad, India.",
    path: "/services",
});

export default async function ServicePage() {
    const serviceData = staticServiceData;

    // Process construction cards to ensure proper image URLs
    const processedConstructionCards = processConstructionCards(serviceData.construction_zone_cards);

    return (
        <div className='bg-surface'>
            <JsonLd 
                type="Service" 
                pageTitle="Automated Retail & Vending Machine Services" 
                pageUrl={getCanonicalUrl("/services")}
                description="From concept design to installation and breakroom coffee setup, explore Vendooz's comprehensive automated retail services."
            />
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