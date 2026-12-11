import React from 'react';
import type { Metadata } from 'next';
import Header from '../components/Header';
import Footer from "../components/landing_page/Footer";
import FaqSection from "../components/FaqSection";
import { faqs } from "../lib/faqs";
import { pages } from "../lib/site";
import AboutServiceSection from "../components/services/AboutServiceSection";
import ContactSection from "../components/landing_page/contactSection";
import ConstructionService from '../components/services/ConstructionService';
import { staticServiceData, processConstructionCards } from '../lib/static_data';
import ServicePageClient from '../components/ServicePageClient';
import { pageMetadata, getCanonicalUrl } from "../lib/seo.config";
import JsonLd from '../components/seo/JsonLd';

export const metadata: Metadata = pageMetadata("/services");

export default async function ServicePage() {
    const serviceData = staticServiceData;

    // Process construction cards to ensure proper image URLs
    const processedConstructionCards = processConstructionCards(serviceData.construction_zone_cards);

    return (
        <div className='bg-surface'>
            <JsonLd 
                type="Service" 
                pageTitle="Vending Machine Installation" 
                pageUrl={getCanonicalUrl("/services")}
                description={pages.find((p) => p.path === "/services")!.description}
            />
            <Header />
            <ServicePageClient
                heroHeadings={serviceData.hero_h1}
                sideTexts={serviceData.hero_side_text}
                cardData={serviceData.card_data}
            />
            <AboutServiceSection mainParagraph={serviceData.main_paragraph} />
            <ConstructionService constructionCards={processedConstructionCards} />
            <FaqSection items={faqs.services} />
            <ContactSection />
            <Footer />
        </div>
    );
}