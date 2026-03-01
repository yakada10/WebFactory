type AboutData = {
  headline?: string;
  body?: string[];
  highlights?: { title: string; description?: string }[];
};

export default function AboutSection({ data }: { data?: unknown }) {
  const d = (data ?? {}) as AboutData;

  const headline = d.headline ?? "About";
  const body =
    d.body ?? [
      "Siteovo is a website factory: we generate a demo instantly on a subdomain and upgrade it to your real domain when you're ready.",
      "We focus on clean design, fast load times, and simple lead capture so your site looks legitimate and converts.",
    ];

  const highlights =
    d.highlights ?? [
      { title: "Fast demos", description: "Share a credible preview today." },
      { title: "Production upgrade", description: "Move to your domain later." },
      { title: "Simple edits", description: "Add pages without rebuilding." },
    ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <div className="grid gap-10 md:grid-cols-2 md:items-start">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight">{headline}</h2>
          <div className="mt-4 space-y-3 text-sm opacity-75">
            {body.map((p, i) => (
              <p key={i} className="leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        </div>

        <div className="grid gap-4">
          {highlights.map((h, i) => (
            <div
              key={i}
              className="rounded-2xl border border-[hsl(var(--border))] bg-white/70 p-6 shadow-sm"
            >
              <div className="font-medium">{h.title}</div>
              {h.description ? (
                <div className="mt-1 text-sm opacity-70">{h.description}</div>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}