export function HowItWorksSection() {
  const steps = [
    { title: "Pick a template", body: "Choose the base layout and section set." },
    { title: "Apply a skin", body: "Swap config + styling to match the client brand." },
    { title: "Add functionality", body: "Connect forms, CRM, payments, or portals as needed." },
  ];

  return (
    <section id="how-it-works" className="border-y bg-slate-50 py-16">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          How it works
        </h2>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {steps.map((s, idx) => (
            <div key={s.title} className="rounded-xl border bg-white p-5">
              <div className="text-xs text-slate-500">Step {idx + 1}</div>
              <div className="mt-1 font-medium text-slate-900">{s.title}</div>
              <p className="mt-2 text-sm text-slate-600">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}