import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function PricingSection() {
  const tiers = [
    {
      name: "Starter",
      price: "$",
      bullets: ["Marketing site", "Contact form", "Basic SEO"],
    },
    {
      name: "Growth",
      price: "$$",
      bullets: ["Everything in Starter", "More pages", "Analytics + events"],
      featured: true,
    },
    {
      name: "Portal",
      price: "$$$",
      bullets: ["Customer login", "Admin dashboard", "File uploads + requests"],
    },
  ];

  return (
    <section id="pricing" className="py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Pricing (placeholder)
          </h2>
          <p className="mt-3 text-slate-600">
            These are placeholders — later we’ll swap per industry and service level.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={[
                "rounded-xl border bg-white p-6",
                t.featured ? "border-slate-900 shadow-sm" : "",
              ].join(" ")}
            >
              <div className="flex items-baseline justify-between">
                <div className="font-medium text-slate-900">{t.name}</div>
                <div className="text-sm text-slate-500">{t.price}</div>
              </div>

              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {t.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-slate-400" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <Link
                  href={siteConfig.ctaPrimary.href}
                  className={[
                    "inline-flex w-full justify-center rounded-lg px-4 py-2.5 text-sm font-medium",
                    t.featured
                      ? "bg-slate-900 text-white hover:bg-slate-800"
                      : "border bg-white text-slate-800 hover:bg-slate-50",
                  ].join(" ")}
                >
                  {siteConfig.ctaPrimary.label}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}