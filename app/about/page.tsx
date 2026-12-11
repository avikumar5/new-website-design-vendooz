import type { Metadata } from 'next';
import Header from '../components/Header';
import Footer from "../components/landing_page/Footer";
import ContactCTASection from '../components/about/ContactAboutSection';
import TeamSection from '../components/about/TeamSection';
import YearsSection from '../components/about/YearsAboutSection';
import Header2 from '../components/header2';
import HeroAboutSection from '../components/about/HeroAboutSection';
import { staticAboutData } from '../lib/static_data';
import { pageMetadata } from "../lib/seo.config";

export const metadata: Metadata = pageMetadata("/about");

export default async function AboutPage() {
    const aboutData = staticAboutData;

    return (
        <div className="bg-surface pt-16 lg:pt-0">
            <Header />
            <Header2 />
            <HeroAboutSection data={aboutData} />
            <YearsSection projects={aboutData.projects} />
            <TeamSection
                teamDescription={aboutData.team_description}
                employees={aboutData.employee_cards}
            />
            <ContactCTASection />
            <Footer />
        </div>
    );
}