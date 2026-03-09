import { ServicePageTemplate } from "@/components/ServicePageTemplate";
import { getServiceBySlug } from "@/content/services";
import { createPageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";

const service = getServiceBySlug("roof-replacement-tampa");

if (!service) {
  throw new Error("Service content missing for roof-replacement-tampa");
}

export const metadata = createPageMetadata({
  title: service.title,
  description: service.description,
  path: service.path,
  keywords: [service.primaryKeyword, ...service.secondaryKeywords],
});

export default function RoofReplacementTampaPage() {
  if (!service) {
    notFound();
  }

  return <ServicePageTemplate service={service} />;
}
