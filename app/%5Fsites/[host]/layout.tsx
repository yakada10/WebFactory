import { notFound } from "next/navigation";
import { headers } from "next/headers";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { getTenantSiteByHostKey, themeTokensToCssVars } from "@/lib/tenant-site";

export const dynamic = "force-dynamic";

export default async function TenantLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params?: { host?: string };
}) {
  const h = await headers();
  const hostFromHeader =
    h.get("x-forwarded-host") ?? h.get("host") ?? undefined;

  const hostKey = params?.host ?? hostFromHeader;

  const site = await getTenantSiteByHostKey(hostKey);
  if (!site) notFound();

  const brandName = site.siteConfig?.brandName ?? site.tenant.name ?? "Siteovo";
  const logoUrl = site.siteConfig?.logoUrl ?? undefined;

  const cssVars = themeTokensToCssVars(site.siteConfig?.themeTokens);

  return (
    <div
      style={cssVars as React.CSSProperties}
      className="min-h-screen bg-[hsl(var(--background))] text-[hsl(var(--foreground))]"
    >
      <SiteHeader
        brandName={brandName}
        logoUrl={logoUrl}
        contactHref={`/_sites/${site.hostKey}/contact`}
      />
      <main>{children}</main>
      <SiteFooter brandName={brandName} />
    </div>
  );
}