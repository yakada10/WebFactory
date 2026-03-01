type Testimonial = {
  name: string;
  role?: string;
  quote: string;
};

type TestimonialsData = {
  headline?: string;
  subheadline?: string;
  items?: Testimonial[];
};

export default function TestimonialsSection({ data }: { data?: unknown }) {
  const d = (data ?? {}) as TestimonialsData;

  const headline = d.headline ?? "Testimonials";
  const subheadline = d.subheadline ?? "What clients say after launch.";

  const items: Testimonial[] =
    d.items ?? [
      {
        name: "Jordan R.",
        role: "Local Services",
        quote:
          "We had a demo site the same day and switched to our domain a week later. Super smooth.",
      },
      {
        name: "Mina K.",
        role: "Small Business Owner",
        quote:
          "The layout looks premium and the contact form started generating leads immediately.",
      },
      {
        name: "Chris P.",
        role: "Founder",
        quote:
          "Fast turnaround and it’s easy to add new pages without rebuilding everything.",
      },
    ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-semibold tracking-tight">{headline}</h2>
        <p className="mt-2 text-sm opacity-70">{subheadline}</p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {items.map((t, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-[hsl(var(--border))] bg-white/70 p-6 shadow-sm"
          >
            <p className="text-sm leading-relaxed opacity-80">“{t.quote}”</p>

            <div className="mt-4 text-sm font-medium">{t.name}</div>
            {t.role ? <div className="text-xs opacity-60">{t.role}</div> : null}
          </div>
        ))}
      </div>
    </section>
  );
}