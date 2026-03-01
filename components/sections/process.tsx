type Step = {
  title: string;
  description?: string;
};

type ProcessData = {
  headline?: string;
  steps?: Step[];
};

export default function ProcessSection({ data }: { data?: unknown }) {
  const d = (data ?? {}) as ProcessData;

  const headline = d.headline ?? "How it works";
  const steps: Step[] =
    d.steps ?? [
      { title: "Pick a template", description: "Choose the base layout and sections." },
      { title: "Apply a skin", description: "Swap branding + content to match your business." },
      { title: "Add functionality", description: "Connect forms, CRM, payments, or portals." },
    ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-semibold tracking-tight">{headline}</h2>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {steps.map((s, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-[hsl(var(--border))] bg-white/70 p-6 shadow-sm"
          >
            <div className="text-xs opacity-60">Step {idx + 1}</div>
            <div className="mt-2 text-lg font-medium">{s.title}</div>
            {s.description ? (
              <div className="mt-2 text-sm opacity-70">{s.description}</div>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}