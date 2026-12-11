import React from 'react';
import type { Metadata } from 'next';
import Header from '../components/Header';
import ContactForm from '../components/contactus/contactform';
import Footer from "../components/landing_page/Footer";
import Header2 from '../components/header2';
import { pageMetadata } from '../lib/seo.config';
import FaqSection from "../components/FaqSection";
import { faqs } from "../lib/faqs";

export const metadata: Metadata = pageMetadata("/contact");

export default function ContactPage() {
    return (
        <div className="pt-16 lg:pt-0">
            <Header />
            <Header2 backgroundColor="var(--color-surface)" />
            <ContactForm />
            <FaqSection items={faqs.contact} />
            <Footer />
        </div>
    );
}