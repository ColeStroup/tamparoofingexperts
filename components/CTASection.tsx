import Link from "next/link";
import { siteConfig } from "@/content/site";

type CTASectionProps = {
  title: string;
  description: string;
  primaryHref?: string;
  primaryLabel?: string;
};

export function CTASection({
  title,
  description,
  primaryHref = siteConfig.primaryCtaHref,
  primaryLabel = siteConfig.primaryCtaLabel,
}: CTASectionProps) {
  return (
    <section className="rounded-2xl bg-slate-900 p-8 text-white shadow-soft sm:p-10">
      <h2 className="text-2xl font-bold">{title}</h2>
      <p className="mt-3 max-w-2xl text-slate-200">{description}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href={primaryHref}
          className="rounded-md bg-accent-500 px-5 py-3 text-sm font-semibold text-white hover:bg-accent-600"
        >
          {primaryLabel}
        </Link>
        <a
          href={`tel:${siteConfig.phoneHref}`}
          className="rounded-md border border-slate-600 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
        >
          Call {siteConfig.phoneDisplay}
        </a>
      </div>
    </section>
  );
}
