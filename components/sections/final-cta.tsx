import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function FinalCtaSection() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="rounded-2xl border bg-white p-8 md:p-10">
          <div className="max-w-2xl">
            <h3 className="text-2xl font-semibold tracking-tight text-slate-900">
              Ready to turn this into your first client-ready template?
            </h3>
            <p className="mt-3 text-slate-600">
              Next we’ll add a real Contact page + form handler, then start the /app and /admin scaffolds.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={siteConfig.ctaPrimary.href}
                className="inline-flex rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
              >
                {siteConfig.ctaPrimary.label}
              </Link>
              <a
                href="#features"
                className="inline-flex rounded-lg border bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50"
              >
                Explore sections
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}