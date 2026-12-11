import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "../../components/Header";
import Header2 from "../../components/header2";
import Footer from "../../components/landing_page/Footer";
import ProjectDetail from "../../components/work/ProjectDetail";
import ContactWorkSection from "../../components/work/ContactWorkSection";
import { getImageUrl, getPublishedWorkCards, staticWorkData } from "../../lib/static_data";
import { createPageMetadata } from "../../lib/seo.config";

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
    title: `${card.name} | Vendooz Projects`,
    description: card.description,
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

      <ProjectDetail
        name={card.name}
        type={card.type}
        description={card.description}
        image={getImageUrl(card.photo)}
        number={String(index + 1).padStart(3, "0")}
        next={cards.length > 1 ? { id: next.id, name: next.name } : undefined}
      />

      <ContactWorkSection />
      <Footer />
    </div>
  );
}
