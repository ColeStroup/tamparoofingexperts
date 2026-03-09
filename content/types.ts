export type FAQItem = {
  question: string;
  answer: string;
};

export type ProcessStep = {
  title: string;
  description: string;
};

export type ServiceContent = {
  slug: string;
  path: string;
  label: string;
  h1: string;
  title: string;
  description: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  heroIntro: string;
  overview: string[];
  commonProblems: string[];
  process: ProcessStep[];
  whyChooseUs: string[];
  faqs: FAQItem[];
  ctaTitle: string;
  ctaDescription: string;
  relatedBlogSlugs: string[];
  heroImage: {
    src: string;
    alt: string;
  };
};

export type AreaContent = {
  slug: string;
  city: string;
  path: string;
  h1: string;
  title: string;
  description: string;
  intro: string[];
  localChallenges: string[];
  neighborhoodNotes: string[];
  recommendedServices: { label: string; href: string; reason: string }[];
  faqs: FAQItem[];
  heroImage: {
    src: string;
    alt: string;
  };
};

export type BlogSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  subsections?: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
};

export type BlogPost = {
  slug: string;
  path: string;
  title: string;
  h1: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  intro: string[];
  sections: BlogSection[];
  faqs?: FAQItem[];
  ctaTitle: string;
  ctaText: string;
  relatedServices: { label: string; href: string }[];
  featuredImage?: {
    src: string;
    alt: string;
  };
};
