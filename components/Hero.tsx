import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/content/site";

type HeroProps = {
  eyebrow?: string;
  title: string;
  description: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  image?: {
    src: string;
    alt: string;
  };
  imagePriority?: boolean;
};

export function Hero({
  eyebrow,
  title,
  description,
  primaryHref = siteConfig.primaryCtaHref,
  primaryLabel = siteConfig.primaryCtaLabel,
  secondaryHref = `tel:${siteConfig.phoneHref}`,
  secondaryLabel = siteConfig.secondaryCtaLabel,
  image,
  imagePriority = false,
}: HeroProps) {
  return (
    <section className="border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className={image ? "grid items-center gap-8 lg:grid-cols-2" : ""}>
          <div>
            {eyebrow ? (
              <p className="text-sm font-semibold uppercase tracking-wide text-accent-600">
                {eyebrow}
              </p>
            ) : null}
            <h1 className="mt-2 max-w-3xl text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
              {description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={primaryHref}
                className="rounded-md bg-accent-500 px-5 py-3 text-sm font-semibold text-white hover:bg-accent-600"
              >
                {primaryLabel}
              </Link>
              <Link
                href={secondaryHref}
                className="rounded-md border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-100"
              >
                {secondaryLabel}
              </Link>
            </div>
          </div>
          {image ? (
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">
              <Image
                src={image.src}
                alt={image.alt}
                width={2000}
                height={1125}
                priority={imagePriority}
                quality={100}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="w-full h-auto object-cover rounded-xl"
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
