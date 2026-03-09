import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid items-center gap-8 md:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
          <Image
            src="/images/404-error-roof.png"
            alt="Page not found image for Tampa Roofing Experts website"
            width={1600}
            height={900}
            priority
            quality={100}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="w-full h-auto object-cover rounded-xl"
          />
        </div>
        <div className="text-left">
          <p className="text-sm font-semibold uppercase tracking-wide text-accent-600">
            404
          </p>
          <h1 className="mt-2 text-4xl font-bold text-slate-900">Page Not Found</h1>
          <p className="mt-4 text-slate-700">
            The page you requested is unavailable. Use the links below to continue.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/"
              className="rounded-md bg-accent-500 px-4 py-2 text-sm font-semibold text-white hover:bg-accent-600"
            >
              Return Home
            </Link>
            <Link
              href="/contact"
              className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-100"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
