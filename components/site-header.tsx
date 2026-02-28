import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border bg-white text-sm font-semibold">
            WT
          </span>
          <span className="font-semibold">{siteConfig.name}</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {siteConfig.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-slate-600 hover:text-slate-900"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={siteConfig.ctaSecondary.href}
            className="hidden rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 md:inline-flex"
          >
            {siteConfig.ctaSecondary.label}
          </a>
          <Link
            href={siteConfig.ctaPrimary.href}
            className="inline-flex rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-800"
          >
            {siteConfig.ctaPrimary.label}
          </Link>
        </div>
      </div>
    </header>
  );
}