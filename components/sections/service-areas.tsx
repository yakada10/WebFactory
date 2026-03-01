type ServiceAreasData = {
  headline?: string;
  subheadline?: string;
  areas?: string[];
};

export default function ServiceAreasSection({ data }: { data?: unknown }) {
  const d = (data ?? {}) as ServiceAreasData;

  const headline = d.headline ?? "Service areas";
  const subheadline =
    d.subheadline ?? "We can work locally or remote — here are common areas we serve.";

  const areas =
    d.areas ?? [
      "Tampa, FL",
      "St. Petersburg, FL",
      "Sarasota, FL",
      "Orlando, FL",
      "Remote (US-wide)",
    ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-semibold tracking-tight">{headline}</h2>
        <p className="mt-2 text-sm opacity-70">{subheadline}</p>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {areas.map((a, i) => (
          <span
            key={i}
            className="rounded-full border border-[hsl(var(--border))] bg-white/70 px-3 py-2 text-sm shadow-sm"
          >
            {a}
          </span>
        ))}
      </div>
    </section>
  );
}