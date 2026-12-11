// layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import Loader from "./components/loader";
import TransitionProvider from "./components/TransitionProvider";
import LenisProvider from "./components/providers/LenisProvider";
import PageTransition from "./components/PageTransition";
import { SITE_URL, site, pages, ogImage } from "./lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${site.name} | ${pages[0].title}`, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { siteName: site.name, type: "website", locale: "en_IN", title: site.name, description: site.description, url: "/", images: [ogImage] },
  twitter: { card: "summary", images: ["/logo_full1.png"] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}${ogImage.url}`,
  description: site.description,
  email: site.email,
  telephone: site.phone.replace(/\s/g, ""),
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.line,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  areaServed: site.areaServed.map((name) => ({ "@type": "City", name })),
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: site.hours.days,
    opens: site.hours.opens,
    closes: site.hours.closes,
  },
  sameAs: Object.values(site.social).filter((u) => u.startsWith("http")),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <TransitionProvider>
          <Loader />
          <PageTransition />
          <LenisProvider>{children}</LenisProvider>
        </TransitionProvider>
      </body>
    </html>
  );
}
