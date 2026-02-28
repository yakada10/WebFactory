import Link from "next/link";

export default function SiteHeader({
  brandName = "Siteovo",
  logoUrl,
  contactHref = "/contact",
}: {
  brandName?: string;
  logoUrl?: string;
  contactHref?: string;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-[hsl(var(--border))] bg-[hsl(var(--background))]/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          {logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logoUrl} alt={`${brandName} logo`} className="h-7 w-7" />
          ) : (
            <div className="h-7 w-7 rounded-md bg-[hsl(var(--primary))]" />
          )}
          <span className="font-semibold">{brandName}</span>
        </Link>

        <nav className="flex items-center gap-5 text-sm">
          <Link href="/#pricing" className="opacity-80 hover:opacity-100">
            Pricing
          </Link>
          <Link href="/#faq" className="opacity-80 hover:opacity-100">
            FAQ
          </Link>
          <Link
            href={contactHref}
            className="rounded-lg bg-[hsl(var(--primary))] px-3 py-2 text-[hsl(var(--primary-foreground))] hover:opacity-95"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}