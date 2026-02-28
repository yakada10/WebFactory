import Link from "next/link";

type PricingData = {
  headline?: string;
  plans?: {
    name: string;
    price: string;
    description?: string;
    features?: string[];
    ctaLabel: string;
    ctaHref: string;
    highlighted?: boolean;
  }[];
};

export default function PricingSection({ data }: { data?: unknown } = {}) {
  const d = (data ?? {}) as PricingData;

  const headline = d.headline ?? "Pricing";
  const plans =
    d.plans ?? [
      {
        name: "Starter",
        price: "$0",
        description: "Demo tenant on subdomain",
        features: ["Subdomain", "Basic sections"],
        ctaLabel: "Start",
        ctaHref: "/contact",
      },
    ];

  return (
    <section id="pricing" className="mx-auto max-w-6xl px-4 py-14">
      <h2 className="text-2xl font-semibold">{headline}</h2>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {plans.map((p, idx) => (
          <div
            key={idx}
            className={[
              "rounded-2xl border p-6",
              p.highlighted
                ? "border-[hsl(var(--primary))]"
                : "border-[hsl(var(--border))]",
            ].join(" ")}
          >
            <div className="flex items-baseline justify-between">
              <div className="text-lg font-semibold">{p.name}</div>
              <div className="text-2xl font-semibold">{p.price}</div>
            </div>

            {p.description ? (
              <p className="mt-2 text-sm opacity-80">{p.description}</p>
            ) : null}

            {p.features?.length ? (
              <ul className="mt-4 space-y-2 text-sm opacity-85">
                {p.features.map((f, i) => (
                  <li key={i}>• {f}</li>
                ))}
              </ul>
            ) : null}

            <Link
              href={p.ctaHref}
              className={[
                "mt-6 inline-flex w-full items-center justify-center rounded-xl px-4 py-3 text-sm font-medium",
                p.highlighted
                  ? "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]"
                  : "border border-[hsl(var(--border))] hover:bg-[hsl(var(--muted))]",
              ].join(" ")}
            >
              {p.ctaLabel}
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}