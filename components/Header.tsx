import Link from "next/link";
import { mainNav, siteConfig } from "@/content/site";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="min-w-0">
          <Link href="/" className="block text-lg font-bold text-slate-900">
            Tampa Roofing Experts
          </Link>
          <p className="truncate text-xs text-slate-600">{siteConfig.tagline}</p>
        </div>

        <nav className="hidden items-center gap-6 md:flex">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-700 hover:text-slate-900"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={`tel:${siteConfig.phoneHref}`}
            className="rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100"
          >
            {siteConfig.phoneDisplay}
          </a>
          <Link
            href={siteConfig.primaryCtaHref}
            className="rounded-md bg-accent-500 px-4 py-2 text-sm font-semibold text-white hover:bg-accent-600"
          >
            {siteConfig.primaryCtaLabel}
          </Link>
        </div>

        <details className="relative md:hidden">
          <summary className="cursor-pointer list-none rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-800">
            Menu
          </summary>
          <div className="absolute right-0 top-12 w-72 rounded-lg border border-slate-200 bg-white p-3 shadow-lg">
            <nav className="flex flex-col gap-1">
              {mainNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={`tel:${siteConfig.phoneHref}`}
                className="mt-2 rounded-md border border-slate-300 px-3 py-2 text-center text-sm font-semibold text-slate-800"
              >
                Call {siteConfig.phoneDisplay}
              </a>
              <Link
                href={siteConfig.primaryCtaHref}
                className="rounded-md bg-accent-500 px-3 py-2 text-center text-sm font-semibold text-white"
              >
                {siteConfig.primaryCtaLabel}
              </Link>
            </nav>
          </div>
        </details>
      </div>
    </header>
  );
}
