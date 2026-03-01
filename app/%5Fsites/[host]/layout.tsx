import { notFound } from "next/navigation";
import { headers } from "next/headers";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { getTenantSiteByHostKey, themeTokensToCssVars } from "@/lib/tenant-site";

export const dynamic = "force-dynamic";

function titleCase(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function pagesToNav(pages: unknown) {
  const arr = Array.isArray(pages) ? pages.map(String) : [];
  const safe = arr.length ? arr : ["home", "services", "about", "contact"];

  return safe
    .filter((p) => p !== "home")
    .map((p) => ({ label: titleCase(p.replace("-", " ")), href: `/${p}` }))
    .map((i) => (i.href === "/contact" ? { ...i, href: "/contact" } : i));
}

export default async function TenantLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ host: string }>;
}) {
  const { host } = await params;

  const h = await headers();
  const hostFromHeader = h.get("x-forwarded-host") ?? h.get("host") ?? undefined;

  const hostKey = host ?? hostFromHeader;

  const site = await getTenantSiteByHostKey(hostKey);
  if (!site) notFound();

  const brandName = site.siteConfig?.brandName ?? site.tenant.name ?? "Siteovo";
  const logoUrl = site.siteConfig?.logoUrl ?? undefined;

  const cssVars = themeTokensToCssVars(site.siteConfig?.themeTokens);
  const navItems = pagesToNav(site.siteConfig?.pages);

  return (
    <div
      style={cssVars as React.CSSProperties}
      className="min-h-screen bg-[hsl(var(--background))] text-[hsl(var(--foreground))]"
    >
      <SiteHeader brandName={brandName} logoUrl={logoUrl} navItems={navItems} />
      <main>{children}</main>
      <SiteFooter brandName={brandName} />
    </div>
  );
}