import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function HeroSection() {
  return (
    <section className="border-b bg-gradient-to-b from-white to-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="max-w-2xl">
          <p className="inline-flex items-center rounded-full border bg-white px-3 py-1 text-xs text-slate-600">
            Reusable base layout • Marketing first
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            {siteConfig.tagline}
          </h1>

          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Launch clean websites fast. Add portals/admin later without redoing the
            whole UI.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={siteConfig.ctaPrimary.href}
              className="inline-flex rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
            >
              {siteConfig.ctaPrimary.label}
            </Link>
            <a
              href={siteConfig.ctaSecondary.href}
              className="inline-flex rounded-lg border bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50"
            >
              {siteConfig.ctaSecondary.label}
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <Stat label="Build speed" value="Fast" />
            <Stat label="Reusable sections" value="Yes" />
            <Stat label="Reskin friendly" value="100%" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border bg-white p-4">
      <div className="text-xs text-slate-500">{label}</div>
      <div className="mt-1 text-lg font-semibold text-slate-900">{value}</div>
    </div>
  );
}