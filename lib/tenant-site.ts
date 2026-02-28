import { prisma } from "@/lib/db";

/** Handles "acme.localhost:3000" -> "acme.localhost" safely */
export function normalizeHostKey(input?: string | null) {
  if (!input) return "";
  return input.trim().toLowerCase().split(":")[0];
}

export async function getTenantSiteByHostKey(hostKeyRaw?: string | null) {
  const hostKey = normalizeHostKey(hostKeyRaw);
  if (!hostKey) return null;

  const tenantDomain = await prisma.tenantDomain.findUnique({
    where: { domain: hostKey },
    include: {
      tenant: {
        include: {
          siteConfig: {
            include: {
              homepageSections: { orderBy: { order: "asc" } },
            },
          },
        },
      },
    },
  });

  if (!tenantDomain?.tenant) return null;

  return {
    hostKey,
    tenant: tenantDomain.tenant,
    siteConfig: tenantDomain.tenant.siteConfig,
    homepageSections: tenantDomain.tenant.siteConfig?.homepageSections ?? [],
  };
}

export function themeTokensToCssVars(tokens: unknown): Record<string, string> {
  const t = (tokens ?? {}) as Record<string, string>;

  const defaults: Record<string, string> = {
    background: "0 0% 100%",
    foreground: "222.2 84% 4.9%",
    primary: "221.2 83.2% 53.3%",
    primaryForeground: "210 40% 98%",
    muted: "210 40% 96.1%",
    mutedForeground: "215.4 16.3% 46.9%",
    border: "214.3 31.8% 91.4%",
    ring: "221.2 83.2% 53.3%",
    radius: "0.9rem",
  };

  const merged = { ...defaults, ...t };

  return {
    "--background": merged.background,
    "--foreground": merged.foreground,
    "--primary": merged.primary,
    "--primary-foreground": merged.primaryForeground,
    "--muted": merged.muted,
    "--muted-foreground": merged.mutedForeground,
    "--border": merged.border,
    "--ring": merged.ring,
    "--radius": merged.radius,
  };
}