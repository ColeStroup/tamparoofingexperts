import Link from "next/link";

type AreaCardProps = {
  city: string;
  href: string;
  description: string;
};

export function AreaCard({ city, href, description }: AreaCardProps) {
  return (
    <article className="rounded-xl border border-slate-200 bg-slate-50 p-6">
      <h3 className="text-lg font-semibold text-slate-900">{city}</h3>
      <p className="mt-2 text-sm text-slate-700">{description}</p>
      <Link
        href={href}
        className="mt-4 inline-flex text-sm font-semibold text-accent-600 hover:text-accent-500"
      >
        View area page
      </Link>
    </article>
  );
}
