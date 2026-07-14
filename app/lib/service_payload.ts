// lib/service_payload.ts

export interface MediaType {
    id: string;
    url: string;
    alt?: string;
    filename: string;
}

export interface ServicePageData {
    hero_h1: Array<{ text: string; id?: string }>;
    hero_side_text: Array<{ text: string; id?: string }>;
    card_data: Array<{
        title: string;
        description: string;
        id?: string;
    }>;
    main_paragraph: string;
    construction_zone_cards: Array<{
        title: string;
        photos: Array<{
            photo: string | MediaType;
            id?: string;
        }>;
        description: string;
        bullet_points: Array<{ point: string; id?: string }>;
        id?: string;
    }>;
    isActive: boolean;
}

const PAYLOAD_API_URL = process.env.NEXT_PUBLIC_PAYLOAD_API_URL || 'http://localhost:3000';

/**
 * Fetch the active Service page data from Payload CMS
 */
export async function getServicePageData(): Promise<ServicePageData | null> {
    try {
        const response = await fetch(`${PAYLOAD_API_URL}/api/service-page`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            next: { revalidate: 60 }, // Revalidate every 60 seconds
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch service page data: ${response.statusText}`);
        }

        const data = await response.json();

        // Find the active page or return the first one
        const activePage = data.docs?.find((doc: ServicePageData) => doc.isActive) || data.docs?.[0];

        if (!activePage) {
            console.warn('No service page data found in Payload CMS');
            return null;
        }

        return activePage;
    } catch (error) {
        console.error('Error fetching service page data:', error);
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
 * Helper function to process construction cards and ensure proper image URLs
 */
export function processConstructionCards(cards: ServicePageData['construction_zone_cards']) {
    return cards.map(card => ({
        ...card,
        photos: card.photos.map(photoItem => ({
            ...photoItem,
            photo: {
                url: getImageUrl(photoItem.photo),
                alt: typeof photoItem.photo === 'object' ? photoItem.photo.alt : card.title
            }
        }))
    }));
}

/**
 * Optional: Function to fetch with specific ID
 */
export async function getServicePageById(id: string): Promise<ServicePageData | null> {
    try {
        const response = await fetch(`${PAYLOAD_API_URL}/api/service-page/${id}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            next: { revalidate: 60 },
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch service page by ID: ${response.statusText}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching service page by ID:', error);
        return null;
    }
}