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
export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.address.line}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`,
)}`;

export const mapsEmbedHref = `https://www.google.com/maps?q=${encodeURIComponent(
  `${site.address.line}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`,
)}&output=embed`;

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
