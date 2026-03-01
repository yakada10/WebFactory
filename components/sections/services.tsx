type Service = {
  title: string;
  description?: string;
  bullets?: string[];
};

type ServicesData = {
  headline?: string;
  subheadline?: string;
  items?: Service[];
};

export default function ServicesSection({ data }: { data?: unknown }) {
  const d = (data ?? {}) as ServicesData;

  const headline = d.headline ?? "Services";
  const subheadline =
    d.subheadline ?? "Choose a package — we’ll launch your site fast.";

  const items: Service[] =
    d.items ?? [
      {
        title: "Demo Website",
        description: "A polished tenant demo you can share instantly.",
        bullets: ["Subdomain demo", "Conversion-focused layout", "Lead form"],
      },
      {
        title: "Production Launch",
        description: "Move to your real domain and go live.",
        bullets: ["Custom domain", "Brand theme", "SEO basics"],
      },
      {
        title: "Ongoing Updates",
        description: "Edits, new pages, and maintenance as you grow.",
        bullets: ["Monthly updates", "New sections/pages", "Priority support"],
      },
    ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-semibold tracking-tight">{headline}</h2>
        <p className="mt-2 text-sm opacity-70">{subheadline}</p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {items.map((s, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-[hsl(var(--border))] bg-white/70 p-6 shadow-sm"
          >
            <div className="text-lg font-medium">{s.title}</div>
            {s.description ? (
              <div className="mt-2 text-sm opacity-70">{s.description}</div>
            ) : null}

            {s.bullets?.length ? (
              <ul className="mt-4 space-y-2 text-sm">
                {s.bullets.map((b, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-[2px] inline-block h-2 w-2 rounded-full bg-[hsl(var(--primary))]" />
                    <span className="opacity-80">{b}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}