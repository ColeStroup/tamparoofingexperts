import Link from "next/link";

type ServiceCardProps = {
  title: string;
  description: string;
  href: string;
};

export function ServiceCard({ title, description, href }: ServiceCardProps) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-700">{description}</p>
      <Link
        href={href}
        className="mt-5 inline-flex text-sm font-semibold text-accent-600 hover:text-accent-500"
      >
        Learn more
      </Link>
    </article>
  );
}
