import { ServicePageTemplate } from "@/components/ServicePageTemplate";
import { getServiceBySlug } from "@/content/services";
import { createPageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";

const service = getServiceBySlug("free-roof-inspection-tampa");

if (!service) {
  throw new Error("Service content missing for free-roof-inspection-tampa");
}

export const metadata = createPageMetadata({
  title: service.title,
  description: service.description,
  path: service.path,
  keywords: [service.primaryKeyword, ...service.secondaryKeywords],
});

export default function FreeRoofInspectionTampaPage() {
  if (!service) {
    notFound();
  }

  return <ServicePageTemplate service={service} />;
}
