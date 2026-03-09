import Link from "next/link";
import { AreaCard } from "@/components/AreaCard";
import { CTASection } from "@/components/CTASection";
import { FAQAccordion } from "@/components/FAQAccordion";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { ReviewPlaceholderSection } from "@/components/ReviewPlaceholderSection";
import { ServiceCard } from "@/components/ServiceCard";
import { mainServices, serviceAreaLinks } from "@/content/site";
import { createPageMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/schema";

const homepageFaqs = [
  {
    question: "What roofing services do you offer in Tampa?",
    answer:
      "We provide roof repair, roof replacement, emergency roof repair, storm damage roof repair, and free roof inspections across Tampa and nearby service areas.",
  },
  {
    question: "Do you provide roof inspections after storms?",
    answer:
      "Yes. Post-storm inspections are available to identify visible and hidden damage, document findings, and recommend next steps.",
  },
  {
    question: "How do I request a free roof inspection?",
    answer:
      "You can call us directly or submit the inspection request form on this website. We will contact you to confirm details and scheduling.",
  },
];

export const metadata = createPageMetadata({
  title: "Tampa Roofing Company | Roof Repair & Replacement | Tampa Roofing Experts",
  description:
    "Tampa Roofing Experts is a Tampa roofing company offering roof repair, roof replacement, emergency roofing, and free inspections in Tampa, FL.",
  path: "/",
  keywords: [
    "Tampa roofing company",
    "roof repair Tampa",
    "roof replacement Tampa",
    "roofing contractor Tampa",
    "emergency roofer Tampa",
  ],
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(homepageFaqs)} />

      <Hero
        eyebrow="Tampa Roofing Company"
        title="Roof Repair & Replacement Services for Tampa Homeowners"
        description="Tampa Roofing Experts helps homeowners protect their property with roof repair, replacement, storm damage service, and emergency response tailored to Florida weather."
        image={{
          src: "/images/tampa-roofing-homepage.png",
          alt: "Tampa Roofing Experts working on a residential roof in Tampa, Florida",
        }}
        imagePriority
      />

      <main className="mx-auto max-w-6xl space-y-16 px-4 py-12 sm:px-6 lg:px-8">
        <section>
          <h2 className="text-2xl font-bold text-slate-900">Local Roofing Support Built for Tampa Weather</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-slate-700">
            From heat-driven shingle wear to hurricane-season storm damage, Tampa
            roofs need practical, timely service. We focus on clear inspections,
            durable repairs, and replacement planning that fits your property's
            condition.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/free-roof-inspection-tampa"
              className="rounded-md bg-accent-500 px-4 py-2 text-sm font-semibold text-white"
            >
              Free Roof Inspection
            </Link>
            <a
              href="tel:+18135550127"
              className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-900"
            >
              Call (813) 555-0127
            </a>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900">Our Roofing Services</h2>
          <p className="mt-3 max-w-2xl text-slate-700">
            Explore our core services for leak repair, full replacement, emergency
            response, and storm-related roofing support.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {mainServices.map((service) => (
              <ServiceCard
                key={service.href}
                title={service.title}
                description={service.description}
                href={service.href}
              />
            ))}
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <article className="rounded-xl border border-slate-200 p-6">
            <h2 className="text-lg font-bold text-slate-900">Free Inspection First</h2>
            <p className="mt-2 text-sm text-slate-700">
              We start with a full roof assessment so recommendations match real
              condition, not guesswork.
            </p>
          </article>
          <article className="rounded-xl border border-slate-200 p-6">
            <h2 className="text-lg font-bold text-slate-900">Fast Local Response</h2>
            <p className="mt-2 text-sm text-slate-700">
              Urgent leaks and storm damage calls are prioritized to reduce ongoing
              interior damage.
            </p>
          </article>
          <article className="rounded-xl border border-slate-200 p-6">
            <h2 className="text-lg font-bold text-slate-900">Licensed & Insured</h2>
            <p className="mt-2 text-sm text-slate-700">
              Licensed and insured messaging placeholder. Replace with finalized
              business credentials before launch.
            </p>
          </article>
          <article className="rounded-xl border border-slate-200 p-6">
            <h2 className="text-lg font-bold text-slate-900">Storm Damage Help</h2>
            <p className="mt-2 text-sm text-slate-700">
              Fast post-storm inspections and repair planning to reduce further
              water intrusion.
            </p>
          </article>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900">Simple 3-Step Roofing Process</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            <li className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <p className="text-sm font-semibold text-accent-600">Step 1</p>
              <h3 className="mt-1 text-lg font-semibold text-slate-900">
                Schedule Inspection
              </h3>
              <p className="mt-2 text-sm text-slate-700">
                We inspect your roof and identify current and potential problem areas.
              </p>
            </li>
            <li className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <p className="text-sm font-semibold text-accent-600">Step 2</p>
              <h3 className="mt-1 text-lg font-semibold text-slate-900">Review Options</h3>
              <p className="mt-2 text-sm text-slate-700">
                You get a clear recommendation with repair or replacement scope details.
              </p>
            </li>
            <li className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <p className="text-sm font-semibold text-accent-600">Step 3</p>
              <h3 className="mt-1 text-lg font-semibold text-slate-900">Complete the Work</h3>
              <p className="mt-2 text-sm text-slate-700">
                We complete service with cleanup, communication, and next-step support.
              </p>
            </li>
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900">Service Areas</h2>
          <p className="mt-3 text-slate-700">
            We serve Tampa and nearby communities with consistent roofing support.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {serviceAreaLinks.map((area) => (
              <AreaCard
                key={area.href}
                city={area.label}
                href={area.href}
                description={`Roof repair, replacement, and storm damage service in ${area.label}, FL.`}
              />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900">Frequently Asked Questions</h2>
          <div className="mt-4">
            <FAQAccordion items={homepageFaqs} />
          </div>
        </section>

        <ReviewPlaceholderSection />

        <CTASection
          title="Need Roofing Help in Tampa?"
          description="Book your free roof inspection or call now for urgent roofing concerns in Tampa and nearby service areas."
        />

        <QuoteForm />
      </main>
    </>
  );
}
