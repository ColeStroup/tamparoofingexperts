import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AreaPageTemplate } from "@/components/AreaPageTemplate";
import { getAreaBySlug, serviceAreas } from "@/content/areas";
import { createPageMetadata } from "@/lib/seo";

type Params = {
  city: string;
};

type PageProps = {
  params: Promise<Params>;
};

export function generateStaticParams() {
  return serviceAreas.map((area) => ({ city: area.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { city } = await params;
  const area = getAreaBySlug(city);

  if (!area) {
    return {};
  }

  return createPageMetadata({
    title: area.title,
    description: area.description,
    path: area.path,
    keywords: [
      `${area.city} roofing services`,
      `${area.city} roof repair`,
      `${area.city} roof replacement`,
    ],
  });
}

export default async function ServiceAreaPage({ params }: PageProps) {
  const { city } = await params;
  const area = getAreaBySlug(city);

  if (!area) {
    notFound();
  }

  return <AreaPageTemplate area={area} />;
}
