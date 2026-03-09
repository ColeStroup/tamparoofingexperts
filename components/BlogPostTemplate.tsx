import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/content/types";
import { formatDate } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CTASection } from "@/components/CTASection";
import { FAQAccordion } from "@/components/FAQAccordion";
import { JsonLd } from "@/components/JsonLd";
import { blogPostingSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";

type BlogPostTemplateProps = {
  post: BlogPost;
};

export function BlogPostTemplate({ post }: BlogPostTemplateProps) {
  const featuredImage = post.featuredImage ?? {
    src: "/images/blog-post.png",
    alt: `Featured image for ${post.h1}`,
  };

  return (
    <>
      <JsonLd data={blogPostingSchema(post)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.h1, path: post.path },
        ])}
      />
      {post.faqs ? <JsonLd data={faqSchema(post.faqs)} /> : null}

      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-14">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: post.h1, href: post.path },
          ]}
        />

        <article>
          <p className="text-sm font-semibold uppercase tracking-wide text-accent-600">
            Tampa Roofing Guide
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            {post.h1}
          </h1>
          <p className="mt-3 text-sm text-slate-600">
            Published {formatDate(post.publishedAt)} • Updated {formatDate(post.updatedAt)} •{" "}
            {post.readTime}
          </p>

          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
            <Image
              src={featuredImage.src}
              alt={featuredImage.alt}
              width={1600}
              height={900}
              priority
              quality={100}
              sizes="(max-width: 768px) 100vw, 768px"
              className="w-full h-auto object-cover rounded-xl"
            />
          </div>

          <div className="mt-6 space-y-4 text-slate-700">
            {post.intro.map((paragraph) => (
              <p key={paragraph} className="leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-10 space-y-10">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-2xl font-bold text-slate-900">{section.heading}</h2>
                <div className="mt-3 space-y-3 text-slate-700">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
                {section.bullets ? (
                  <ul className="mt-4 list-disc space-y-2 pl-6 text-slate-700">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
                {section.subsections ? (
                  <div className="mt-6 space-y-5">
                    {section.subsections.map((subsection) => (
                      <div key={subsection.heading}>
                        <h3 className="text-xl font-semibold text-slate-900">
                          {subsection.heading}
                        </h3>
                        <div className="mt-2 space-y-3 text-slate-700">
                          {subsection.paragraphs.map((paragraph) => (
                            <p key={paragraph}>{paragraph}</p>
                          ))}
                        </div>
                        {subsection.bullets ? (
                          <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-700">
                            {subsection.bullets.map((bullet) => (
                              <li key={bullet}>{bullet}</li>
                            ))}
                          </ul>
                        ) : null}
                      </div>
                    ))}
                  </div>
                ) : null}
              </section>
            ))}
          </div>

          {post.faqs ? (
            <section className="mt-12">
              <h2 className="text-2xl font-bold text-slate-900">Frequently Asked Questions</h2>
              <div className="mt-4">
                <FAQAccordion items={post.faqs} />
              </div>
            </section>
          ) : null}

          <section className="mt-12 rounded-xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-2xl font-bold text-slate-900">{post.ctaTitle}</h2>
            <p className="mt-3 text-slate-700">{post.ctaText}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {post.relatedServices.map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-white"
                >
                  {service.label}
                </Link>
              ))}
              <Link
                href="/contact"
                className="rounded-md bg-accent-500 px-4 py-2 text-sm font-semibold text-white hover:bg-accent-600"
              >
                Request Inspection
              </Link>
            </div>
          </section>
        </article>

        <div className="mt-10">
          <CTASection
            title="Need Roofing Help in Tampa?"
            description="Call now for urgent help or book a free roof inspection to get a clear action plan."
          />
        </div>
      </main>
    </>
  );
}
