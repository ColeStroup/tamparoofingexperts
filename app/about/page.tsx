import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CTASection } from "@/components/CTASection";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { createPageMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = createPageMetadata({
  title: "About Tampa Roofing Experts | Local Roofing Service Team",
  description:
    "Learn about Tampa Roofing Experts, our local service approach, and how we support Tampa homeowners with practical roof repair and replacement solutions.",
  path: "/about",
  keywords: [
    "about Tampa Roofing Experts",
    "local roofing company Tampa",
    "roofing contractor Tampa FL",
  ],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <Hero
        eyebrow="About Us"
        title="A Local Roofing Team Focused on Clear, Practical Service"
        description="Tampa Roofing Experts is a service-focused roofing brand built to help Tampa-area homeowners handle repairs, replacements, and storm-related roofing needs with confidence."
        image={{
          src: "/images/contact-us.png",
          alt: "Tampa Roofing Experts team discussing a roofing service plan with a homeowner",
        }}
      />

      <main className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "About", href: "/about" },
          ]}
        />

        <section className="grid gap-6 md:grid-cols-2">
          <article className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-2xl font-bold text-slate-900">What We Focus On</h2>
            <p className="mt-3 text-slate-700">
              We focus on repair-first recommendations when appropriate, accurate roof
              condition assessments, and replacement planning that aligns with Tampa's
              storm and heat exposure.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-700">
              <li>Roof leak diagnostics and targeted repair</li>
              <li>Storm damage assessment and documentation</li>
              <li>Roof replacement planning for long-term performance</li>
              <li>Free roof inspections for informed decision-making</li>
            </ul>
          </article>
          <article className="rounded-xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-2xl font-bold text-slate-900">How We Communicate</h2>
            <p className="mt-3 text-slate-700">
              Roofing projects are easier when communication is clear. We explain findings
              in plain language and outline next steps without pressure.
            </p>
            <p className="mt-3 text-slate-700">
              Licensed and insured messaging placeholder: confirm and publish your final
              business credentials before launch.
            </p>
          </article>
        </section>

        <section className="rounded-xl border border-slate-200 p-6">
          <h2 className="text-2xl font-bold text-slate-900">Service Area Commitment</h2>
          <p className="mt-3 text-slate-700">
            We operate as a Tampa service-area roofing business and provide support in:
            Tampa, Brandon, Riverview, Clearwater, and St. Petersburg.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/service-areas/tampa"
              className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-900"
            >
              View Service Areas
            </Link>
            <Link
              href="/contact"
              className="rounded-md bg-accent-500 px-4 py-2 text-sm font-semibold text-white"
            >
              Contact Our Team
            </Link>
          </div>
        </section>

        <CTASection
          title="Need Roofing Help Right Now?"
          description="Call now for immediate support or request a free inspection using the form below."
        />
        <QuoteForm />
      </main>
    </>
  );
}
