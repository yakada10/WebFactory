import Link from "next/link";

type HeroData = {
  headline?: string;
  subheadline?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
};

export default function HeroSection({ data }: { data?: unknown } = {}) {
  const d = (data ?? {}) as HeroData;

  const headline = d.headline ?? "Launch fast. Look legit. Convert more.";
  const subheadline =
    d.subheadline ?? "A demo tenant today — your real domain tomorrow.";
  const primary = d.primaryCta ?? { label: "Contact", href: "/contact" };
  const secondary = d.secondaryCta ?? { label: "Pricing", href: "/#pricing" };

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="grid gap-8 md:grid-cols-2 md:items-center">
        <div className="space-y-5">
          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
            {headline}
          </h1>
          <p className="text-lg opacity-80">{subheadline}</p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href={primary.href}
              className="rounded-xl bg-[hsl(var(--primary))] px-5 py-3 text-[hsl(var(--primary-foreground))] hover:opacity-95"
            >
              {primary.label}
            </Link>
            <Link
              href={secondary.href}
              className="rounded-xl border border-[hsl(var(--border))] px-5 py-3 hover:bg-[hsl(var(--muted))]"
            >
              {secondary.label}
            </Link>
          </div>
        </div>

        <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--muted))] p-8">
          <div className="text-sm font-medium opacity-70">Demo Preview</div>
          <div className="mt-2 text-2xl font-semibold">Your industry here</div>
          <p className="mt-2 opacity-75">
            Placeholder for an image, mockup, or screenshot.
          </p>
        </div>
      </div>
    </section>
  );
}