import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "../../components/Header";
import Header2 from "../../components/header2";
import Footer from "../../components/landing_page/Footer";
import ProjectDetail from "../../components/work/ProjectDetail";
import ContactWorkSection from "../../components/work/ContactWorkSection";
import { getImageUrl, getPublishedWorkCards, staticWorkData } from "../../lib/static_data";
import { createPageMetadata, getCanonicalUrl } from "../../lib/seo.config";
import JsonLd from "../../components/seo/JsonLd";
import { getClient } from "../../lib/site";

const cards = getPublishedWorkCards(staticWorkData.workCards);

export const dynamicParams = false;

export function generateStaticParams() {
  return cards.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const card = cards.find((c) => c.id === id);
  if (!card) return {};
  return createPageMetadata({
    title: card.metaTitle ?? `${card.name} | Vendooz Projects`,
    description: card.metaDescription ?? card.description,
    path: `/work/${card.id}`,
  });
}

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const index = cards.findIndex((c) => c.id === id);
  if (index < 0) notFound();
  const card = cards[index];
  const next = cards[(index + 1) % cards.length];

  return (
    <div className="bg-surface pt-16 lg:pt-0">
      <Header />
      <Header2 />

      <JsonLd
        type="Service"
        pageTitle={card.metaTitle ?? card.name}
        pageUrl={getCanonicalUrl(`/work/${card.id}`)}
        description={card.metaDescription ?? card.description}
      />

      <ProjectDetail
        name={card.name}
        type={card.type}
        description={card.description}
        image={getImageUrl(card.photo)}
        imageAlt={card.alt}
        number={String(index + 1).padStart(3, "0")}
        location={card.location}
        client={getClient(card.clientId)}
        highlights={card.highlights}
        sections={card.sections}
        next={cards.length > 1 ? { id: next.id, name: next.name } : undefined}
      />

      <ContactWorkSection />
      <Footer />
    </div>
  );
}
