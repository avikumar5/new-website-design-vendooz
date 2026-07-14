// lib/work_payload.ts
// API utility for fetching Work page data from Payload CMS

export interface MediaType {
    id: string;
    url: string;
    alt?: string;
    filename: string;
}

export interface WorkCardType {
    photo: string | MediaType;
    name: string;
    type: string;
    description: string;
    isPublished: boolean;
    id: string;
}

export interface WorkPageData {
    h1: string;
    perks: {
        perk1: string;
        perk2: string;
    };
    description: string;
    workCards: WorkCardType[];
    isActive: boolean;
    updatedAt: string;
    createdAt: string;
}

const PAYLOAD_API_URL = process.env.NEXT_PUBLIC_PAYLOAD_API_URL || 'http://localhost:3000';

/**
 * Fetch the active Work page data from Payload CMS
 */
export async function getWorkPageData(): Promise<WorkPageData | null> {
    try {
        const response = await fetch(`${PAYLOAD_API_URL}/api/work-page`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            next: { revalidate: 60 }, // Revalidate every 60 seconds
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch work page data: ${response.statusText}`);
        }

        const data = await response.json();

        // Find the active page (or return the first one if none are marked active)
        const activePage = data.docs?.find((doc: WorkPageData) => doc.isActive) || data.docs?.[0];

        if (!activePage) {
            console.warn('No work page data found in Payload CMS');
            return null;
        }

        return activePage;
    } catch (error) {
        console.error('Error fetching work page data:', error);
        return null;
    }
}

/**
 * Helper function to get image URL from Payload media object
 * Handles both string URLs and MediaType objects, prepending base URL for relative paths
 */
export function getImageUrl(media: string | MediaType): string {
    if (typeof media === 'string') {
        // If it's already a full URL, return as-is
        if (media.startsWith('http://') || media.startsWith('https://')) {
            return media;
        }
        // If it's a relative path, prepend the Payload API URL
        return `${PAYLOAD_API_URL}${media}`;
    }

    // Handle MediaType object
    if (!media?.url) {
        return '/placeholder.jpg';
    }

    // If the URL is already absolute, return as-is
    if (media.url.startsWith('http://') || media.url.startsWith('https://')) {
        return media.url;
    }

    // If it's a relative path, prepend the Payload API URL
    return `${PAYLOAD_API_URL}${media.url}`;
}

/**
 * Helper function to get published work cards only
 */
export function getPublishedWorkCards(cards: WorkCardType[]): WorkCardType[] {
    return cards.filter(card => card.isPublished !== false);
}