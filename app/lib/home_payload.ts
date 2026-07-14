// lib/payload.ts
const PAYLOAD_API_URL = process.env.NEXT_PUBLIC_PAYLOAD_API_URL || 'http://localhost:3000';

export interface HeroHeading {
    text: string;
    id?: string;
}

export interface PerkCard {
    title: string;
    description: string;
    photo: {
        url: string;
        alt?: string;
    };
    id?: string;
}

export interface Perk {
    label: string;
    title: string;
    description: string;
    video: {
        url: string;
    };
    id?: string;
}

export interface Project {
    photo: {
        url: string;
        alt?: string;
    };
    name: string;
    type: string;
    year: string;
    address: string;
    isPublished: boolean;
    id?: string;
}

export interface LandingPageData {
    hero_h1: HeroHeading[];
    hero_side_text: HeroHeading[];
    construction_zone: {
        paragraph: string;
        perk_cards: PerkCard[];
    };
    perk_section: {
        perks: Perk[];
    };
    projects: Project[];
    team: {
        paragraph: string;
        photo: {
            url: string;
            alt?: string;
        };
    };
    isActive: boolean;
}

export async function getLandingPageData(): Promise<LandingPageData | null> {
    try {
        const response = await fetch(`${PAYLOAD_API_URL}/api/landing-page?where[isActive][equals]=true&limit=1`, {
            next: { revalidate: 60 } // Revalidate every 60 seconds
        });

        if (!response.ok) {
            throw new Error('Failed to fetch landing page data');
        }

        const data = await response.json();

        if (data.docs && data.docs.length > 0) {
            return data.docs[0];
        }

        return null;
    } catch (error) {
        console.error('Error fetching landing page data:', error);
        return null;
    }
}

// Helper function to get full media URL
export function getMediaUrl(mediaPath: string): string {
    if (mediaPath.startsWith('http')) {
        return mediaPath;
    }
    return `${PAYLOAD_API_URL}${mediaPath}`;
}