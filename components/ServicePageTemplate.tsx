import Link from "next/link";
import { blogPosts } from "@/content/blog";
import type { ServiceContent } from "@/content/types";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CTASection } from "@/components/CTASection";
import { FAQAccordion } from "@/components/FAQAccordion";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";

type ServicePageTemplateProps = {
  service: ServiceContent;
};

export function ServicePageTemplate({ service }: ServicePageTemplateProps) {
  const relatedPosts = blogPosts.filter((post) =>
    service.relatedBlogSlugs.includes(post.slug),
  );

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: service.label, href: service.path },
  ];

  return (
    <>
      <JsonLd data={serviceSchema(service)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: service.label, path: service.path },
        ])}
      />
      <JsonLd data={faqSchema(service.faqs)} />

      <Hero
        eyebrow="Tampa Roofing Services"
        title={service.h1}
        description={service.heroIntro}
        image={service.heroImage}
        imagePriority
      />

      <main className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbs} />

        <section>
          <h2 className="text-2xl font-bold text-slate-900">Service Overview</h2>
          <div className="mt-4 space-y-4 text-slate-700">
            {service.overview.map((paragraph) => (
              <p key={paragraph} className="leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900">Common Roofing Problems We Solve</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {service.commonProblems.map((problem) => (
              <li
                key={problem}
                className="rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-700"
              >
                {problem}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900">Our Process</h2>
          <ol className="mt-4 grid gap-4 sm:grid-cols-2">
            {service.process.map((step, index) => (
              <li
                key={step.title}
                className="rounded-xl border border-slate-200 bg-slate-50 p-5"
              >
                <p className="text-sm font-semibold text-accent-600">
                  Step {index + 1}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-slate-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900">Why Homeowners Choose Tampa Roofing Experts</h2>
          <ul className="mt-4 space-y-3">
            {service.whyChooseUs.map((item) => (
              <li
                key={item}
                className="rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-700"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-2xl font-bold text-slate-900">Helpful Resources</h2>
            <p className="mt-2 text-sm text-slate-700">
              Explore related Tampa roofing guides before your inspection.
            </p>
            <ul className="mt-4 space-y-3">
              {relatedPosts.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={post.path}
                    className="text-sm font-semibold text-accent-600 hover:text-accent-500"
                  >
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </article>
          <article className="rounded-xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-2xl font-bold text-slate-900">Need Immediate Help?</h2>
            <p className="mt-2 text-sm text-slate-700">
              Call now for urgent roofing concerns or schedule a free inspection.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="tel:+18135550127"
                className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-900"
              >
                Call (813) 555-0127
              </a>
              <Link
                href="/contact"
                className="rounded-md bg-accent-500 px-4 py-2 text-sm font-semibold text-white"
              >
                Contact Us
              </Link>
            </div>
          </article>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900">Frequently Asked Questions</h2>
          <div className="mt-4">
            <FAQAccordion items={service.faqs} />
          </div>
        </section>

        <CTASection title={service.ctaTitle} description={service.ctaDescription} />
        <QuoteForm />
      </main>
    </>
  );
}
