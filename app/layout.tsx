import type { Metadata } from "next";
import "./globals.css";
import Loader from "./components/loader";
import TransitionProvider from "./components/TransitionProvider";
import LenisProvider from "./components/providers/LenisProvider";
import PageTransition from "./components/PageTransition";
import JsonLd from "./components/seo/JsonLd";
import { SEO_CONFIG, getOgImageUrl } from "./lib/seo.config";

export const metadata: Metadata = {
  metadataBase: new URL(SEO_CONFIG.siteUrl),
  title: {
    default: SEO_CONFIG.defaultTitle,
    template: SEO_CONFIG.titleTemplate,
  },
  description: SEO_CONFIG.defaultDescription,
  keywords: SEO_CONFIG.defaultKeywords,
  authors: [{ name: "Vendooz" }],
  creator: "Vendooz",
  publisher: "Vendooz",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SEO_CONFIG.siteUrl,
  },
  openGraph: {
    type: "website",
    locale: SEO_CONFIG.openGraph.locale,
    url: SEO_CONFIG.siteUrl,
    siteName: SEO_CONFIG.openGraph.siteName,
    title: SEO_CONFIG.defaultTitle,
    description: SEO_CONFIG.defaultDescription,
    images: [
      {
        url: getOgImageUrl(),
        width: 1200,
        height: 630,
        alt: "Vendooz Smart Automated Retail & Vending Machine Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_CONFIG.defaultTitle,
    description: SEO_CONFIG.defaultDescription,
    images: [getOgImageUrl()],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <JsonLd type="Organization" />
        <JsonLd type="WebSite" />
      </head>
      <body>
        <TransitionProvider>
          <Loader />
          <PageTransition />
          <LenisProvider>{children}</LenisProvider>
        </TransitionProvider>
      </body>
    </html>
  );
}
