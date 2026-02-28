type FeaturesData = {
  headline?: string;
  items?: { title: string; description: string }[];
};

export default function FeaturesSection({ data }: { data?: unknown } = {}) {
  const d = (data ?? {}) as FeaturesData;

  const headline = d.headline ?? "Features";
  const items =
    d.items ?? [
      { title: "Fast setup", description: "Spin up a tenant in minutes." },
      { title: "Clean design", description: "Sections that fit any niche." },
      { title: "Easy upgrades", description: "Move from demo to production." },
    ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <h2 className="text-2xl font-semibold">{headline}</h2>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-[hsl(var(--border))] p-6"
          >
            <div className="font-medium">{it.title}</div>
            <p className="mt-2 text-sm opacity-80">{it.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}