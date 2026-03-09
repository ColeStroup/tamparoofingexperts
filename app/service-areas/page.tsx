import Link from "next/link";
import { AreaCard } from "@/components/AreaCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { serviceAreas } from "@/content/areas";
import { createPageMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = createPageMetadata({
  title:
    "Roofing Service Areas | Tampa, Brandon, Riverview, Clearwater, St. Petersburg",
  description:
    "View roofing service areas covered by Tampa Roofing Experts, including Tampa, Brandon, Riverview, Clearwater, and St. Petersburg.",
  path: "/service-areas",
  keywords: ["Tampa roofing service area", "roofing near Tampa", "Tampa Bay roofer"],
});

export default function ServiceAreasPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Service Areas", path: "/service-areas" },
        ])}
      />

      <Hero
        eyebrow="Coverage"
        title="Roofing Service Areas Across Tampa Bay"
        description="Tampa Roofing Experts provides roofing support across Tampa and nearby communities."
        image={{
          src: "/images/tampa-skyline.png",
          alt: "Map-style Tampa Bay roofing service coverage for surrounding cities",
        }}
        imagePriority
      />

      <main className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Service Areas", href: "/service-areas" },
          ]}
        />

        <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {serviceAreas.map((area) => (
            <AreaCard
              key={area.slug}
              city={area.city}
              href={area.path}
              description={`Roof repair, roof replacement, and storm damage service in ${area.city}, FL.`}
            />
          ))}
        </section>

        <section className="rounded-xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="text-2xl font-bold text-slate-900">Need Help in a Nearby Area?</h2>
          <p className="mt-3 text-slate-700">
            If your city is close to Tampa but not listed, contact us to confirm
            availability.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-md bg-accent-500 px-4 py-2 text-sm font-semibold text-white"
            >
              Contact Us
            </Link>
            <a
              href="tel:+18135550127"
              className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-900"
            >
              Call (813) 555-0127
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
