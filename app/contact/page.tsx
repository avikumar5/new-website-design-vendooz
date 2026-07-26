import React from 'react';
import type { Metadata } from 'next';
import Header from '../components/Header';
import ContactForm from '../components/contactus/contactform';
import Footer from "../components/landing_page/Footer";
import Header2 from '../components/header2';
import { createPageMetadata } from '../lib/seo.config';

export const metadata: Metadata = createPageMetadata({
    title: "Contact Vendooz | Get a Custom Vending Machine Quote",
    description: "Ready to transform your space? Contact Vendooz today for smart vending machines, office coffee pantries, and micro-market installation quotes in Ahmedabad, India.",
    path: "/contact",
});

export default function ContactPage() {
    return (
        <div className="pt-16 lg:pt-0">
            <Header />
            <Header2 backgroundColor="var(--color-surface)" />
            <ContactForm />
            <Footer />
        </div>
    );
}