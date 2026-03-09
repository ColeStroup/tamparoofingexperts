import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { siteConfig } from "@/content/site";
import { createPageMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = createPageMetadata({
  title: "Contact Tampa Roofing Experts | Free Roof Inspection Request",
  description:
    "Contact Tampa Roofing Experts to request a free roof inspection, roof repair estimate, or emergency roofing support in Tampa, FL.",
  path: "/contact",
  keywords: [
    "contact Tampa roofing company",
    "free roof inspection Tampa",
    "roof estimate Tampa FL",
  ],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <Hero
        eyebrow="Contact"
        title="Request Roofing Service in Tampa, FL"
        description="Call now for urgent issues or submit the form to request a free roof inspection."
        image={{
          src: "/images/contact-us.png",
          alt: "Tampa homeowner contacting a roofing specialist for inspection service",
        }}
        imagePriority
      />

      <main className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Contact", href: "/contact" },
          ]}
        />

        <section className="grid gap-6 md:grid-cols-3">
          <article className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900">Call Now</h2>
            <p className="mt-2 text-sm text-slate-700">
              For leaks and urgent storm-related concerns, call directly.
            </p>
            <a
              href={`tel:${siteConfig.phoneHref}`}
              className="mt-4 inline-flex text-base font-semibold text-accent-600"
            >
              {siteConfig.phoneDisplay}
            </a>
          </article>
          <article className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900">Email</h2>
            <p className="mt-2 text-sm text-slate-700">
              Send project details and photos for initial review.
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-4 inline-flex text-base font-semibold text-accent-600"
            >
              {siteConfig.email}
            </a>
          </article>
          <article className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900">Hours</h2>
            <p className="mt-2 text-sm text-slate-700">{siteConfig.hours}</p>
            <p className="mt-4 text-sm text-slate-700">
              Service-area business in Tampa, FL (no public storefront address listed).
            </p>
          </article>
        </section>

        <QuoteForm />
      </main>
    </>
  );
}
