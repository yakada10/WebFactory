export function FeaturesSection() {
  const features = [
    {
      title: "Section library",
      body: "Hero, features, pricing, FAQ, contact — assembled like LEGO blocks.",
    },
    {
      title: "Brand-ready",
      body: "Central config + Tailwind classes make reskins quick for each client.",
    },
    {
      title: "Future portals",
      body: "Built to extend into /app and /admin later without redesigning.",
    },
    {
      title: "Clean structure",
      body: "Route groups keep marketing pages separate from app pages.",
    },
    {
      title: "Performance-first",
      body: "Simple, semantic markup that stays fast and SEO-friendly.",
    },
    {
      title: "Easy handoff",
      body: "Organized components so you can ZIP projects and remix fast.",
    },
  ];

  return (
    <section id="features" className="py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            A clean base you can reuse forever
          </h2>
          <p className="mt-3 text-slate-600">
            Start with marketing pages now. Add customer + admin portals when you’re ready.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-xl border bg-white p-5">
              <div className="font-medium text-slate-900">{f.title}</div>
              <p className="mt-2 text-sm text-slate-600">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}