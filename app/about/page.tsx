
import Header from '../components/Header';
import Footer from "../components/landing_page/Footer";
import ContactCTASection from '../components/about/ContactAboutSection';
import TeamSection from '../components/about/TeamSection';
import YearsSection from '../components/about/YearsAboutSection';
import Header2 from '../components/header2';
import HeroAboutSection from '../components/about/HeroAboutSection';
import { getAboutPageData } from '../lib/about_payload';

export const revalidate = 60; // Revalidate every 60 seconds

export default async function AboutPage() {
    // Fetch data from Payload CMS
    const aboutData = await getAboutPageData();

    // Fallback if no data is available
    if (!aboutData) {
        return (
            <div className="  flex items-center justify-center">
                <p className="text-gray-600">Unable to load about page content. Please try again later.</p>
            </div>
        );
    }

    return (
        <div className='bg-white'>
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