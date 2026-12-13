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
    alt?: string;
    metaTitle?: string;
    metaDescription?: string;
    location?: string;
    /** id from `clients` in lib/site.ts: shows that client's logo on the project page */
    clientId?: string;
    highlights?: string[];
    sections?: Array<{ heading: string; body: string }>;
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
            year: "IIT Gandhinagar",
            title: "Library and hostels",
            description: "Machines at the library in the academic area and at the Hiqom, Ijokha and Jurqia hostels, so snacks and drinks are close wherever the day takes people."
        },
        {
            id: "2",
            year: "EDII",
            title: "Awaas hostel",
            description: "A Vendooz machine inside the Awaas hostel at EDII, giving residents round-the-clock access without leaving the building."
        },
        {
            id: "3",
            year: "Jeet Royal",
            title: "Hostel outside the campus",
            description: "Jeet Royal is an IIT Gandhinagar hostel outside the campus. Vendooz is available there too, with the same cashless experience as on campus."
        }
    ],
    team_description: "The Gandhinagar team behind Vendooz plans each installation, keeps the machines stocked and responds when one needs attention.",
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
    // Where we install: mirrors the real projects on the Work page
    construction_zone_cards: [
        {
            id: "zone-campus",
            title: "University Campuses",
            photos: [
                {
                    id: "photo-iitgn",
                    photo: { id: "iitgn-campus", filename: "iitgn-campus.webp", url: "/work/iitgn-campus.webp", alt: "Vendooz vending machine in the IIT Gandhinagar campus, Gandhinagar" }
                }
            ],
            description: "At IIT Gandhinagar our machines are spread across the campus, from the library in the academic area to the Hiqom, Ijokha and Jurqia hostels, so students, faculty and staff find snacks and drinks wherever their day takes them.",
            bullet_points: [
                { id: "bp-campus-1", point: "Placement planned around where people study and live" },
                { id: "bp-campus-2", point: "Library and hostel machines across one campus" },
                { id: "bp-campus-3", point: "Cashless UPI payments, no change needed" }
            ]
        },
        {
            id: "zone-hostels",
            title: "Hostels & Student Residences",
            photos: [
                {
                    id: "photo-edii",
                    photo: { id: "edii-awaas-hostel", filename: "edii-awaas-hostel.webp", url: "/work/edii-awaas-hostel.webp", alt: "Vendooz vending machine at the Awaas hostel, EDII, Gandhinagar" }
                },
                {
                    id: "photo-jeet-royal",
                    photo: { id: "jeet-royal-hostel", filename: "jeet-royal-hostel.webp", url: "/work/jeet-royal-hostel.webp", alt: "Vendooz vending machine at the Jeet Royal hostel near IIT Gandhinagar" }
                }
            ],
            description: "Inside the Awaas hostel at EDII and at Jeet Royal outside the IIT Gandhinagar campus, residents get snacks and beverages in their own building, in the evening, late at night and on weekends.",
            bullet_points: [
                { id: "bp-hostel-1", point: "Machine inside the building, available round the clock" },
                { id: "bp-hostel-2", point: "Stock tracked remotely and refilled regularly" },
                { id: "bp-hostel-3", point: "Same service on and off campus" }
            ]
        }
    ],
    isActive: true
};

export const staticWorkData: WorkPageData = {
    h1: "Our Installation Portfolio",
    perks: {
        perk1: "3 locations around IIT Gandhinagar",
        perk2: "100% cashless, UPI-powered machines"
    },
    description: "Vendooz smart vending machines are installed across IIT Gandhinagar and its hostels, from the library to the Hiqom, Ijokha and Jurqia hostels, along with the Awaas hostel at EDII and the Jeet Royal hostel outside the campus.",
    workCards: [
        {
            id: "iitgn-campus",
            metaTitle: "Vending machines at IIT Gandhinagar, library and hostels",
            metaDescription: "Vendooz smart vending machines across IIT Gandhinagar, from the library to the Hiqom, Ijokha and Jurqia hostels. Cashless UPI payments.",
            alt: "Vendooz vending machine in the IIT Gandhinagar campus, Gandhinagar",
            photo: "/work/iitgn-campus.webp",
            name: "IIT Gandhinagar: Library to Hostels",
            type: "Campus",
            location: "IIT Gandhinagar, Palaj, Gandhinagar",
            clientId: "iitgn",
            description: "Vendooz machines are placed across the IIT Gandhinagar campus, from the library in the academic area to the Hiqom, Ijokha and Jurqia hostels, so students, faculty and staff can pick up snacks and beverages wherever their day takes them.",
            highlights: [
                "Library in the academic area",
                "Hiqom, Ijokha and Jurqia hostels",
                "Cashless UPI payments, no change needed",
                "Remote stock and health monitoring, with routine restocking",
            ],
            sections: [
                {
                    heading: "The brief",
                    body: "Campus life at an institute like IIT Gandhinagar does not follow a nine-to-five. Lectures and labs fill the day, and assignments, exam preparation and project work run late into the night. When hunger hits during a long study session or at midnight in a hostel corridor, a walk to the nearest shop costs time that people would rather spend on their work. The goal was simple: put reliable snacks and beverages where people already are, instead of asking them to go and find them.",
                },
                {
                    heading: "At the library",
                    body: "The library is where much of the academic area's long study hours happen, so it is where we placed the machine for that side of campus. Students settling in for a reading or exam-prep session can grab a snack or a cold drink and get back to their desks without leaving the academic area.",
                },
                {
                    heading: "At Hiqom, Ijokha and Jurqia",
                    body: "The three hostels, Hiqom, Ijokha and Jurqia, are where students spend their evenings, nights and weekends, so each has Vendooz machines close at hand. Residents do not have to plan a trip or wait for a shop to open; the machine is in the building when the craving or the deadline arrives.",
                },
                {
                    heading: "What we installed",
                    body: "Rather than a single machine at one entrance, we built a spread of Vendooz smart vending machines covering the library and the hostels. Each machine is stocked with a mix of snacks and beverages and takes cashless UPI payments. Because the machines are monitored remotely, we can see stock levels and machine health without waiting for someone to report a problem.",
                },
                {
                    heading: "Keeping it running",
                    body: "Installation is only the start. Our team restocks on a routine, keeps an eye on popular products so they do not run out, and responds quickly if a machine needs attention. The aim is for every machine to be stocked and working each time someone walks up to it.",
                },
            ],
            isPublished: true
        },
        {
            id: "edii-awaas-hostel",
            metaTitle: "Vending machine at Awaas Hostel, EDII Gandhinagar",
            metaDescription: "Vendooz smart vending machine at the Awaas hostel, EDII, Gandhinagar. Snacks and drinks for residents round the clock, with UPI payments.",
            alt: "Vendooz vending machine at the Awaas hostel, EDII, Gandhinagar",
            photo: "/work/edii-awaas-hostel.webp",
            name: "Awaas Hostel, EDII",
            type: "Hostel",
            location: "Awaas hostel, EDII, Gandhinagar",
            clientId: "edii",
            description: "Vendooz is available at the Awaas hostel at EDII, giving residents round-the-clock access to snacks and beverages without leaving the building.",
            highlights: [
                "Installed inside the Awaas hostel at EDII",
                "Available around the clock for residents",
                "Cashless UPI payments",
                "Stock tracked remotely and refilled regularly",
            ],
            sections: [
                {
                    heading: "The brief",
                    body: "Hostel residents study, work and unwind on their own schedules, and the need for a quick snack or a cold drink does not wait for shop timings. For the Awaas hostel at EDII, the idea was to bring a dependable option right into the hostel, so that residents do not have to step out, plan a trip or go without.",
                },
                {
                    heading: "What we installed",
                    body: "A Vendooz smart vending machine placed within the Awaas hostel at EDII, stocked with a range of snacks and beverages. Residents pay with UPI from their phones, so there is no need to carry cash or exact change. The machine is tracked remotely, which lets us keep the shelves filled with what residents actually pick.",
                },
                {
                    heading: "Built around hostel life",
                    body: "Hostel demand is steady and often late. A machine inside the building is there in the evening, at night and on weekends, when other options are hard to reach. Keeping it close, simple to use and reliably stocked is what turns a machine into something residents come to rely on.",
                },
            ],
            isPublished: true
        },
        {
            id: "jeet-royal-hostel",
            metaTitle: "Vending machine at Jeet Royal Hostel, near IIT Gandhinagar",
            metaDescription: "Vendooz smart vending machine at Jeet Royal, an IIT Gandhinagar hostel outside the campus. Snacks and drinks with cashless UPI payments.",
            alt: "Vendooz vending machine at the Jeet Royal hostel near IIT Gandhinagar",
            photo: "/work/jeet-royal-hostel.webp",
            name: "Jeet Royal Hostel",
            type: "Hostel",
            location: "Jeet Royal, just outside the IIT Gandhinagar campus",
            description: "Jeet Royal is an IIT Gandhinagar hostel located outside the campus, and Vendooz is available there too, so residents get the same easy access to snacks and beverages as their friends on campus.",
            highlights: [
                "Off-campus hostel, with the machine inside the building",
                "Same Vendooz experience as on campus",
                "Cashless UPI payments",
                "Regular restocking and support",
            ],
            sections: [
                {
                    heading: "The brief",
                    body: "Students living at Jeet Royal are a short way from the campus facilities, which makes convenience at the hostel itself matter even more. A late-night snack or a cold drink should not mean a trip across to campus. The aim was to make sure these residents are not left out, and get the same easy access as everyone else.",
                },
                {
                    heading: "What we installed",
                    body: "A Vendooz smart vending machine at Jeet Royal, stocked with snacks and beverages and set up for cashless UPI payments. It works exactly like our campus machines, so a student who moves between the hostel and the campus finds the same familiar way to pay and pick.",
                },
                {
                    heading: "Looked after like the rest",
                    body: "Distance from the campus does not change the service. The machine is monitored remotely, restocked regularly and supported by the same team that looks after the machines on campus.",
                },
            ],
            isPublished: true
        }
    ],
    isActive: true,
    updatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString()
};
