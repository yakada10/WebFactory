type FaqData = {
  headline?: string;
  items?: { q: string; a: string }[];
};

export default function FaqSection({ data }: { data?: unknown } = {}) {
  const d = (data ?? {}) as FaqData;

  const headline = d.headline ?? "FAQ";
  const items =
    d.items ?? [
      { q: "How does this work?", a: "We render sections from DB config." },
      { q: "Can I change content later?", a: "Yes — update the DB record." },
    ];

  return (
    <section id="faq" className="mx-auto max-w-6xl px-4 py-14">
      <h2 className="text-2xl font-semibold">{headline}</h2>

      <div className="mt-8 space-y-3">
        {items.map((it, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-[hsl(var(--border))] p-6"
          >
            <div className="font-medium">{it.q}</div>
            <p className="mt-2 text-sm opacity-80">{it.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}