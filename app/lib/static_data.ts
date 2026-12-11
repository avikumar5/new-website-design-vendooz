// app/lib/static_data.ts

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

// Helper utilities
export function getImageUrl(media: string | MediaType): string {
    if (!media) return "/placeholder.png";
    if (typeof media === 'string') {
        return media;
    }
    return media.url || "/placeholder.png";
}

export function getPublishedEmployees(employees: EmployeeType[]): EmployeeType[] {
    return employees.filter(emp => emp.isPublished !== false);
}

export function getPublishedWorkCards(cards: WorkCardType[]): WorkCardType[] {
    return cards.filter(card => card.isPublished !== false);
}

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

// Static datasets for Vendooz vending machine installation
export const staticAboutData: AboutPageData = {
    hero_h1: "Smart Automated Retail, Seamless Installation",
    hero_photo: "/about.avif",
    projects: [
        {
            id: "1",
            year: "2022",
            title: "Company Founded",
            description: "Vendooz was founded to introduce the first IoT-connected automated retail snack kiosks."
        },
        {
            id: "2",
            year: "2024",
            title: "1,000+ Active Locations",
            description: "Expanded our operations across retail spots, logistics centers, and major corporate facilities."
        },
        {
            id: "3",
            year: "2026",
            title: "Touchless Smart Markets",
            description: "Rolled out cashless touchless grab-and-go micro-markets for high-end corporate buildings."
        }
    ],
    team_description: "Our dedicated installation engineers and replenishment experts maintain round-the-clock machine uptime and product fresh updates.",
    employee_cards: [
        {
            id: "emp1",
            photo: "/placeholder.png",
            name: "Satyam Kakran",
            designation: "Founder & Operations Director",
            description: "Ensures seamless logistical flow and strategic vendor partnerships.",
            isPublished: true
        },
        {
            id: "emp2",
            photo: "/placeholder.png",
            name: "Abhishek Chauhan",
            designation: "Co-Founder",
            description: "Builds our cashless network integration and smart stock tracking systems.",
            isPublished: true
        }
    ],
    isActive: true,
    updatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString()
};

export const staticServiceData: ServicePageData = {
    hero_h1: [
        { text: "Smart Vending Systems", id: "h1-1" },
        { text: "Seamless Logistics", id: "h1-2" },
        { text: "To Installation", id: "h1-3" },
    ],
    hero_side_text: [
        { text: "Services", id: "side-1" },
        { text: "Logistics", id: "side-2" },
        { text: "Installation", id: "side-3" }
    ],
    card_data: [
        {
            id: "card-1",
            title: "Machine Placement",
            description: "Free delivery, installation, and custom branding tailored to your office space size and capacity."
        },
        {
            id: "card-2",
            title: "Smart Restocking",
            description: "Real-time remote stock level tracking ensures popular snacks and beverages are always available."
        },
        {
            id: "card-3",
            title: "24/7 Operations Support",
            description: "Quick technical response and preventative maintenance routines to ensure zero machine downtime."
        }
    ],
    main_paragraph: "We install smart, cashless vending machines for offices, campuses and gyms in Ahmedabad and Gandhinagar, from site survey to setup and support.",
    construction_zone_cards: [
        {
            id: "zone-1",
            title: "Corporate Workspaces",
            photos: [
                { id: "photo-1", photo: "/Professional.avif" }
            ],
            description: "Smart vending machine installation for offices and workspaces, planned around your space, footfall and power access.",
            bullet_points: [
                { id: "bp-1", point: "Site survey and machine placement planning" },
                { id: "bp-2", point: "Delivery, installation and setup" },
                { id: "bp-3", point: "Cashless, tap-to-pay payment terminals" }
            ]
        },
        {
            id: "zone-2",
            title: "Institutions & Retail Locations",
            photos: [
                { id: "photo-2", photo: "/Wellness.avif" }
            ],
            description: "High-throughput and rugged vending options suited for busy student corridors, lobby counters, and medical buildings.",
            bullet_points: [
                { id: "bp-4", point: "Vandal-resistant steel construction" },
                { id: "bp-5", point: "Energy-efficient cooling systems" },
                { id: "bp-6", point: "Subsidized employee snack programs support" }
            ]
        }
    ],
    isActive: true
};

export const staticWorkData: WorkPageData = {
    h1: "Our Installation Portfolio",
    perks: {
        perk1: "5,000+ Smart Vending Installations",
        perk2: "99.9% Machine Uptime Guarantees"
    },
    description: "Explore our diverse portfolio of smart automated retail and vending machines setup projects serving workspaces, college campus halls, and retail parks.",
    workCards: [
        {
            id: "project-1",
            photo: "/Residential.avif",
            name: "Transit Hub Smart Vending",
            type: "Transportation",
            description: "Installed multi-temp vending machines with smart touchless controls and digital payment systems across regional train platforms.",
            isPublished: true
        },
        {
            id: "project-2",
            photo: "/Professional.avif",
            name: "Nexus Corporate Micro-Market",
            type: "Workplace",
            description: "Delivered a cashless micro-market featuring custom wood paneling, open coolers, and multi-kiosk self-checkout centers.",
            isPublished: true
        },
        {
            id: "project-3",
            photo: "/Wellness.avif",
            name: "Oasis Campus Hydration Station",
            type: "Education",
            description: "A series of eco-friendly beverage dispensers with advanced water filtration and smart tracking interfaces in university halls.",
            isPublished: true
        }
    ],
    isActive: true,
    updatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString()
};
