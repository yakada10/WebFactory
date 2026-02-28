export function FaqSection() {
  const faqs = [
    {
      q: "Is this a real business site or just a template?",
      a: "It’s a real working layout designed to be cloned and reskinned for client projects.",
    },
    {
      q: "Can we add a portal later?",
      a: "Yes — we’ll create /app (customer) and /admin (admin) using the same component system.",
    },
    {
      q: "How do we change branding quickly?",
      a: "We keep content + nav + calls-to-action in one config file and style via Tailwind.",
    },
  ];

  return (
    <section id="faq" className="border-t bg-slate-50 py-16">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          FAQ
        </h2>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {faqs.map((f) => (
            <div key={f.q} className="rounded-xl border bg-white p-5">
              <div className="font-medium text-slate-900">{f.q}</div>
              <p className="mt-2 text-sm text-slate-600">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}