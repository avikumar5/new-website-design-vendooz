// Single source for SEO data. Set NEXT_PUBLIC_SITE_URL in .env (e.g. https://vendooz.com).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://vendooz.vercel.app").replace(/\/$/, "");

export const site = {
  name: "Vendooz",
  description:
    "Vendooz installs smart snack vending machines for offices, campuses and gyms in Ahmedabad and Gandhinagar. Request a quote.",
  phone: "+91 9662693788",
  email: "Vendooz.India@gmail.com",
  address: {
    line: "11, 13 Lalji Plaza, Near IITGN, Palaj",
    city: "Gandhinagar",
    region: "Gujarat",
    postalCode: "382055",
    country: "IN",
  },
  areaServed: ["Ahmedabad", "Gandhinagar"],
  hours: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "10:00", closes: "20:00" },
  social: {
    instagram: "https://www.instagram.com/vendooz.india",
    facebook: "#", // add the real Facebook page URL here to show the icon in the footer
    linkedin: "https://www.linkedin.com/company/vendooz/",
  },
};

// Institutions we run machines for: shown in the footer "Trusted by" strip and on their project pages
export interface Client {
  id: string;
  name: string;
  logo: string;
  width: number;
  height: number;
}

export const clients: Client[] = [
  { id: "iitgn", name: "IIT Gandhinagar", logo: "/iitgn_Logo.webp", width: 960, height: 960 },
  { id: "edii", name: "EDII", logo: "/ediiamd_logo.png", width: 400, height: 400 },
];

export const getClient = (id?: string) => clients.find((c) => c.id === id);

export const phoneHref = `tel:${site.phone.replace(/[^\d+]/g, "")}`;
export const emailHref = `mailto:${site.email}`;
// exact pin on Lalji Plaza (from Google Maps "Embed a map")
const mapLatLng = "23.2209569,72.6953996";
export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${mapLatLng}`;

export const mapsEmbedHref =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3666.607873574189!2d72.6953996!3d23.2209569!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395c2b0022abcd07%3A0x5cb1f2c13288bcdc!2sLalji%20plazza!5e0!3m2!1sen!2sin!4v1796980810016!5m2!1sen!2sin";

export const ogImage = { url: "/og-image.png", width: 1200, height: 630, alt: site.name };

export const pages = [
  { path: "/", title: "Smart Vending Machines in Ahmedabad & Gandhinagar", description: site.description },
  { path: "/services", title: "Vending Machine Installation | Ahmedabad & Gandhinagar", description: "Smart vending machine installation for offices, campuses and gyms in Ahmedabad and Gandhinagar. Site survey, setup and support. Get a quote." },
  { path: "/work", title: "Vending Machines at IIT Gandhinagar & Hostels", description: "See Vendooz vending machines at IIT Gandhinagar (library, Hiqom, Ijokha, Jurqia hostels), the Awaas hostel at EDII and Jeet Royal hostel." },
  { path: "/about", title: "Smart Vending Company in Gandhinagar", description: "Vendooz is a Gandhinagar-based team building automated retail: smart snack vending machines installed for workplaces across Gujarat." },
  { path: "/contact", title: "Vending Machine Quote | Ahmedabad & Gandhinagar", description: "Tell us about your office, campus or gym and get a vending machine installation proposal from Vendooz. Call, WhatsApp or email." },
];
