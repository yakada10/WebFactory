import Link from "next/link";

type FinalCtaData = {
  headline?: string;
  subheadline?: string;
  ctaLabel?: string;
  ctaHref?: string;
};

export default function FinalCtaSection({ data }: { data?: unknown } = {}) {
  const d = (data ?? {}) as FinalCtaData;

  const headline = d.headline ?? "Let’s build your site.";
  const subheadline =
    d.subheadline ?? "Convert your demo into a production-ready client site.";
  const ctaLabel = d.ctaLabel ?? "Contact";
  const ctaHref = d.ctaHref ?? "/contact";

  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--muted))] p-8">
        <h3 className="text-2xl font-semibold">{headline}</h3>
        <p className="mt-2 opacity-80">{subheadline}</p>

        <Link
          href={ctaHref}
          className="mt-6 inline-flex rounded-xl bg-[hsl(var(--primary))] px-5 py-3 text-[hsl(var(--primary-foreground))] hover:opacity-95"
        >
          {ctaLabel}
        </Link>
      </div>
    </section>
  );
}