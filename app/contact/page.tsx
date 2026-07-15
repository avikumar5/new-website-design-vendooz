'use client'
import React from 'react';
import Header from '../components/Header';
import ContactForm from '../components/contactus/contactform';
import Footer from "../components/landing_page/Footer";
import Header2 from '../components/header2';
const ContactPage: React.FC = () => {
    return (
        <div className="pt-16 lg:pt-0">
            <Header />
            <Header2 backgroundColor="var(--color-surface)" />
            <ContactForm />
            <Footer />
        </div>
    );
};

export default ContactPage;