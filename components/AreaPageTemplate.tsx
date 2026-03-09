import type { AreaContent } from "@/content/types";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CTASection } from "@/components/CTASection";
import { FAQAccordion } from "@/components/FAQAccordion";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import Link from "next/link";

type AreaPageTemplateProps = {
  area: AreaContent;
};

export function AreaPageTemplate({ area }: AreaPageTemplateProps) {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Service Areas", path: "/service-areas" },
          { name: area.city, path: area.path },
        ])}
      />
      <JsonLd data={faqSchema(area.faqs)} />

      <Hero
        eyebrow="Service Area"
        title={area.h1}
        description={area.intro[0] ?? ""}
        image={area.heroImage}
        imagePriority
      />

      <main className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Service Areas", href: "/service-areas" },
            { label: area.city, href: area.path },
          ]}
        />

        <section className="space-y-4">
          {area.intro.map((paragraph) => (
            <p key={paragraph} className="leading-relaxed text-slate-700">
              {paragraph}
            </p>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-2xl font-bold text-slate-900">
              Common Roofing Challenges in {area.city}
            </h2>
            <ul className="mt-4 space-y-3">
              {area.localChallenges.map((challenge) => (
                <li key={challenge} className="text-sm text-slate-700">
                  {challenge}
                </li>
              ))}
            </ul>
          </article>
          <article className="rounded-xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-2xl font-bold text-slate-900">Local Notes</h2>
            <ul className="mt-4 space-y-3">
              {area.neighborhoodNotes.map((note) => (
                <li key={note} className="text-sm text-slate-700">
                  {note}
                </li>
              ))}
            </ul>
          </article>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900">Recommended Services</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {area.recommendedServices.map((service) => (
              <article
                key={service.href}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <h3 className="text-lg font-semibold text-slate-900">{service.label}</h3>
                <p className="mt-2 text-sm text-slate-700">{service.reason}</p>
                <Link
                  href={service.href}
                  className="mt-4 inline-flex text-sm font-semibold text-accent-600"
                >
                  View service
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900">
            FAQs for {area.city} Homeowners
          </h2>
          <div className="mt-4">
            <FAQAccordion items={area.faqs} />
          </div>
        </section>

        <CTASection
          title={`Schedule Roofing Service in ${area.city}`}
          description={`Book your free roof inspection for ${area.city} and get clear recommendations for repair, replacement, or storm-related service.`}
        />
        <QuoteForm />
      </main>
    </>
  );
}
