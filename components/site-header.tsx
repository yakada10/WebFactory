import Link from "next/link";

type NavItem = { label: string; href: string };

export default function SiteHeader({
  brandName,
  logoUrl,
  navItems,
}: {
  brandName: string;
  logoUrl?: string;
  navItems?: NavItem[];
}) {
  const items =
    navItems ??
    [
      { label: "Services", href: "/services" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ];

  return (
    <header className="border-b border-[hsl(var(--border))] bg-[hsl(var(--background))]">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          {logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logoUrl} alt={brandName} className="h-8 w-8 rounded-md" />
          ) : (
            <div className="h-8 w-8 rounded-md bg-[hsl(var(--primary))]" />
          )}
          <span className="text-sm font-semibold">{brandName}</span>
        </Link>

        <nav className="flex items-center gap-6 text-sm">
          {items.map((i) => (
            <Link key={i.href} href={i.href} className="opacity-80 hover:opacity-100">
              {i.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="rounded-md bg-[hsl(var(--primary))] px-3 py-2 text-[hsl(var(--primary-foreground))]"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}