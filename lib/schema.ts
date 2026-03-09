import { siteConfig } from "@/content/site";
import type { BlogPost, FAQItem, ServiceContent } from "@/content/types";
import { absoluteUrl } from "@/lib/seo";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.siteUrl,
    email: siteConfig.email,
    telephone: siteConfig.phoneDisplay,
    slogan: siteConfig.tagline,
    sameAs: [
      siteConfig.socialLinks.facebook,
      siteConfig.socialLinks.instagram,
      siteConfig.socialLinks.linkedin,
    ],
  };
}

export function roofingContractorSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "RoofingContractor",
    "@id": absoluteUrl("/#roofingcontractor"),
    name: siteConfig.name,
    description: siteConfig.tagline,
    url: siteConfig.siteUrl,
    email: siteConfig.email,
    telephone: siteConfig.phoneDisplay,
    areaServed: ["Tampa, FL", "Brandon, FL", "Riverview, FL", "Clearwater, FL", "St. Petersburg, FL"],
    openingHours: "Mo-Sa 07:00-19:00",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Tampa",
      addressRegion: "FL",
      addressCountry: "US",
    },
    image: absoluteUrl("/images/roofing-team.svg"),
    priceRange: "$$",
  };
}

export function breadcrumbSchema(
  items: Array<{ name: string; path: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(faqs: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function serviceSchema(service: ServiceContent) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.label,
    serviceType: service.primaryKeyword,
    areaServed: "Tampa Bay, FL",
    provider: {
      "@type": "RoofingContractor",
      name: siteConfig.name,
      telephone: siteConfig.phoneDisplay,
      url: siteConfig.siteUrl,
    },
    description: service.description,
    url: absoluteUrl(service.path),
  };
}

export function blogPostingSchema(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    mainEntityOfPage: absoluteUrl(post.path),
    author: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/images/roofing-team.svg"),
      },
    },
    image: absoluteUrl("/images/og-roofing.svg"),
  };
}
