import Link from "next/link";
import { siteConfig } from "@/content/site";

export function MobileCallBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-300 bg-white p-3 shadow-2xl md:hidden">
      <div className="mx-auto flex max-w-6xl gap-2">
        <a
          href={`tel:${siteConfig.phoneHref}`}
          className="flex-1 rounded-md border border-slate-300 px-4 py-3 text-center text-sm font-semibold text-slate-900"
        >
          Call Now
        </a>
        <Link
          href={siteConfig.primaryCtaHref}
          className="flex-1 rounded-md bg-accent-500 px-4 py-3 text-center text-sm font-semibold text-white"
        >
          Free Inspection
        </Link>
      </div>
    </div>
  );
}
