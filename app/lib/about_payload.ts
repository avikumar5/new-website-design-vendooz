// lib/payload.ts
// API utility for fetching Payload CMS data

export interface MediaType {
    id: string;
    url: string;
    alt?: string;
    filename: string;
}

export interface ProjectType {
    title: string;
    year: string;
    description: string;
    id?: string;
}

export interface EmployeeType {
    photo: string | MediaType;
    name: string;
    designation: string;
    description: string;
    isPublished: boolean;
    id?: string;
}

export interface AboutPageData {
    hero_h1: string;
    hero_photo: string | MediaType;
    projects: ProjectType[];
    team_description: string;
    employee_cards: EmployeeType[];
    isActive: boolean;
    updatedAt: string;
    createdAt: string;
}

const PAYLOAD_API_URL = process.env.NEXT_PUBLIC_PAYLOAD_API_URL || 'http://localhost:3000';

/**
 * Fetch the active About page data from Payload CMS
 */
export async function getAboutPageData(): Promise<AboutPageData | null> {
    try {
        const response = await fetch(`${PAYLOAD_API_URL}/api/about-page`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            next: { revalidate: 60 }, // Revalidate every 60 seconds (adjust as needed)
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch about page data: ${response.statusText}`);
        }

        const data = await response.json();

        // Find the active page (or return the first one if none are marked active)
        const activePage = data.docs?.find((doc: AboutPageData) => doc.isActive) || data.docs?.[0];

        if (!activePage) {
            console.warn('No about page data found in Payload CMS');
            return null;
        }

        return activePage;
    } catch (error) {
        console.error('Error fetching about page data:', error);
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
 * Helper function to get published employees only
 */
export function getPublishedEmployees(employees: EmployeeType[]): EmployeeType[] {
    return employees.filter(emp => emp.isPublished !== false);
}