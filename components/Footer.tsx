import Link from "next/link";
import { mainNav, serviceAreaLinks, siteConfig } from "@/content/site";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-950 text-slate-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-3 lg:px-8">
        <section>
          <h2 className="text-lg font-semibold">{siteConfig.name}</h2>
          <p className="mt-2 text-sm text-slate-300">{siteConfig.tagline}</p>
          <p className="mt-4 text-sm text-slate-300">{siteConfig.serviceAreaSummary}</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a className="hover:text-white" href={`tel:${siteConfig.phoneHref}`}>
                {siteConfig.phoneDisplay}
              </a>
            </li>
            <li>
              <a className="hover:text-white" href={`mailto:${siteConfig.email}`}>
                {siteConfig.email}
              </a>
            </li>
            <li>{siteConfig.hours}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold">Site Navigation</h2>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/about" className="hover:text-white">
                About
              </Link>
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold">Service Areas</h2>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            {serviceAreaLinks.map((area) => (
              <li key={area.href}>
                <Link href={area.href} className="hover:text-white">
                  {area.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex gap-3 text-sm">
            <a
              href={siteConfig.socialLinks.facebook}
              className="rounded border border-slate-700 px-3 py-1 hover:bg-slate-800"
            >
              Facebook
            </a>
            <a
              href={siteConfig.socialLinks.instagram}
              className="rounded border border-slate-700 px-3 py-1 hover:bg-slate-800"
            >
              Instagram
            </a>
            <a
              href={siteConfig.socialLinks.linkedin}
              className="rounded border border-slate-700 px-3 py-1 hover:bg-slate-800"
            >
              LinkedIn
            </a>
          </div>
        </section>
      </div>
      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-400">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
