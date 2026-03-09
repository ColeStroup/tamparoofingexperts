import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { blogPosts } from "@/content/blog";
import { createPageMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { formatDate } from "@/lib/format";

export const metadata = createPageMetadata({
  title: "Tampa Roofing Blog | Roof Repair, Storm Damage & Replacement Guides",
  description:
    "Read practical Tampa roofing guides covering roof repair signs, replacement planning, storm damage checklists, and insurance claim tips.",
  path: "/blog",
  keywords: [
    "Tampa roofing blog",
    "roof repair tips Tampa",
    "storm damage roof guide Tampa",
    "roof replacement advice Florida",
  ],
});

export default function BlogIndexPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <Hero
        eyebrow="Roofing Resources"
        title="Tampa Roofing Blog"
        description="Practical guidance for Tampa homeowners on roof repair, replacement planning, storm damage response, and insurance-related roof concerns."
        image={{
          src: "/images/roofing-blog-workspace.png",
          alt: "Editorial roofing resources image for Tampa homeowner education",
        }}
        imagePriority
      />

      <main className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
          ]}
        />

        <section className="grid gap-5 md:grid-cols-2">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft"
            >
              <div className="mb-4 overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
                <Image
                  src={post.featuredImage?.src ?? "/images/blog-post.png"}
                  alt={post.featuredImage?.alt ?? `Featured image for ${post.h1}`}
                  width={1600}
                  height={900}
                  quality={100}
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                  className="w-full h-auto object-cover rounded-xl"
                />
              </div>
              <p className="text-xs font-semibold uppercase tracking-wide text-accent-600">
                {formatDate(post.publishedAt)} • {post.readTime}
              </p>
              <h2 className="mt-2 text-xl font-bold text-slate-900">{post.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                {post.description}
              </p>
              <Link
                href={post.path}
                className="mt-5 inline-flex text-sm font-semibold text-accent-600 hover:text-accent-500"
              >
                Read article
              </Link>
            </article>
          ))}
        </section>
      </main>
    </>
  );
}
