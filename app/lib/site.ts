// Single source for SEO data. Set NEXT_PUBLIC_SITE_URL in .env (e.g. https://vendooz.com).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:2542").replace(/\/$/, "");

export const site = {
  name: "Vendooz",
  description:
    "Vendooz installs smart vending machines, tea & coffee machines and micro-markets for offices, campuses and gyms in Ahmedabad and Gandhinagar. Request a quote.",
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
  // ponytail: days not confirmed, assumed Mon-Sat
  hours: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "10:00", closes: "20:00" },
  social: {
    instagram: "https://www.instagram.com/vendooz.india",
    facebook: "#", // TODO: real Facebook page URL
    linkedin: "https://www.linkedin.com/company/vendooz/",
  },
};

export const phoneHref = `tel:${site.phone.replace(/[^\d+]/g, "")}`;
export const emailHref = `mailto:${site.email}`;
// exact pin on Lalji Plaza (from Google Maps "Embed a map")
const mapLatLng = "23.2209569,72.6953996";
export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${mapLatLng}`;

export const mapsEmbedHref =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3666.607873574189!2d72.6953996!3d23.2209569!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395c2b0022abcd07%3A0x5cb1f2c13288bcdc!2sLalji%20plazza!5e0!3m2!1sen!2sin!4v1796980810016!5m2!1sen!2sin";

export const ogImage = { url: "/logo_full.png", width: 2084, height: 2084, alt: site.name };

export const pages = [
  { path: "/", title: "Smart Vending Machines in Ahmedabad & Gandhinagar", description: site.description },
  { path: "/services", title: "Vending Machine Installation & Micro-Market Setup", description: "Vending machine installation, smart micro-market setup, snack and beverage vending, relocation and maintenance in Ahmedabad and Gandhinagar." },
  { path: "/work", title: "Vending Machine & Micro-Market Projects", description: "See the vending machine and micro-market installations Vendooz has delivered across Ahmedabad and Gandhinagar." },
  { path: "/about", title: "Smart Vending Company in Gandhinagar", description: "Vendooz is a Gandhinagar-based team building automated retail: smart vending machines and micro-markets for workplaces across Gujarat." },
  { path: "/contact", title: "Vending Machine Quote | Ahmedabad & Gandhinagar", description: "Tell us about your office, campus or gym and get a vending machine or micro-market proposal from Vendooz. Call, WhatsApp or email." },
];

export const pageMetadata = (path: string) => {
  const p = pages.find((x) => x.path === path)!;
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: path },
    openGraph: { siteName: site.name, type: "website", locale: "en_IN", title: p.title, description: p.description, url: path, images: [ogImage] },
  };
};
