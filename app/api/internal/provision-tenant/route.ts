import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireInternalAuth } from "@/lib/internal-auth";
import { TenantStatus } from "@prisma/client";

export const runtime = "nodejs";

function normalizeDomain(input: string) {
  const d = (input ?? "").trim().toLowerCase();
  if (!d) throw new Error("domain is required");
  return d.split(":")[0];
}

function sanitizeSlug(input: string) {
  const s = (input ?? "").trim().toLowerCase();
  if (!/^[a-z0-9-]{2,32}$/.test(s)) {
    throw new Error("slug must be 2-32 chars (a-z, 0-9, dash)");
  }
  return s;
}

export async function POST(req: NextRequest) {
  try {
    requireInternalAuth(req);

    const body = await req.json();

    const slug = sanitizeSlug(String(body.slug ?? ""));
    const name = String(body.name ?? slug).trim() || slug;
    const domain = normalizeDomain(String(body.domain ?? ""));
    const brandName = String(body.brandName ?? name).trim() || name;
    const logoUrl = body.logoUrl ? String(body.logoUrl) : undefined;

    const seedDefaults = Boolean(body.seedDefaults ?? true);

    // 1) Tenant
    const tenant = await prisma.tenant.upsert({
      where: { slug },
      update: { name, status: TenantStatus.DEMO, logoUrl: logoUrl ?? undefined },
      create: { slug, name, status: TenantStatus.DEMO, logoUrl: logoUrl ?? undefined },
    });

    // 2) Domain
    await prisma.tenantDomain.upsert({
      where: { domain },
      update: { tenantId: tenant.id, isPrimary: true },
      create: { domain, tenantId: tenant.id, isPrimary: true },
    });

    // 3) Site config
    const siteConfig = await prisma.tenantSiteConfig.upsert({
      where: { tenantId: tenant.id },
      update: { brandName, logoUrl: logoUrl ?? undefined },
      create: {
        tenantId: tenant.id,
        brandName,
        logoUrl: logoUrl ?? undefined,
        themeTokens: undefined, // important: not null
      },
    });

    // 4) Optional default pages
    if (seedDefaults) {
      // Clear existing for those pages (repeatable)
      await prisma.tenantHomepageSection.deleteMany({
        where: {
          siteConfigId: siteConfig.id,
          pageSlug: { in: ["home", "services", "about"] },
        },
      });

      await prisma.tenantHomepageSection.createMany({
        data: [
          // HOME
          {
            siteConfigId: siteConfig.id,
            pageSlug: "home",
            order: 1,
            key: "hero.v1",
            type: "HERO",
            content: {
              headline: `${brandName}: websites that convert`,
              subheadline: "Demo now. Upgrade to production later.",
              primaryCta: { label: "Contact", href: "/contact" },
              secondaryCta: { label: "Services", href: "/services" },
            },
          },
          {
            siteConfigId: siteConfig.id,
            pageSlug: "home",
            order: 2,
            key: "features.v1",
            type: "FEATURES",
            content: {
              headline: "Fast, clean, and built to convert",
              items: [
                { title: "Modern design", description: "Clean sections that fit most industries." },
                { title: "Fast hosting", description: "Next.js performance out of the box." },
                { title: "Lead capture", description: "Contact forms wired to DB + email." },
              ],
            },
          },
          {
            siteConfigId: siteConfig.id,
            pageSlug: "home",
            order: 3,
            key: "finalCta.v1",
            type: "FINAL_CTA",
            content: {
              headline: "Want a custom demo?",
              subheadline: "Send a message and we’ll generate a site draft.",
              ctaLabel: "Contact",
              ctaHref: "/contact",
            },
          },

          // SERVICES
          {
            siteConfigId: siteConfig.id,
            pageSlug: "services",
            order: 1,
            key: "hero.v1",
            type: "HERO",
            content: {
              headline: "Services",
              subheadline: "Pick a package and we’ll launch your site fast.",
              primaryCta: { label: "Contact", href: "/contact" },
              secondaryCta: { label: "Home", href: "/" },
            },
          },
          {
            siteConfigId: siteConfig.id,
            pageSlug: "services",
            order: 2,
            key: "services.v1",
            type: null,
            content: {},
          },

          // ABOUT
          {
            siteConfigId: siteConfig.id,
            pageSlug: "about",
            order: 1,
            key: "hero.v1",
            type: "HERO",
            content: {
              headline: "About",
              subheadline: `About ${brandName}`,
              primaryCta: { label: "Contact", href: "/contact" },
              secondaryCta: { label: "Services", href: "/services" },
            },
          },
          {
            siteConfigId: siteConfig.id,
            pageSlug: "about",
            order: 2,
            key: "about.v1",
            type: null,
            content: {},
          },
        ],
      });
    }

    return NextResponse.json({
      ok: true,
      tenant: { id: tenant.id, slug: tenant.slug, name: tenant.name, status: tenant.status },
      domain,
      siteConfigId: siteConfig.id,
      urls: {
        tenantHome: `http://${domain}:3000/`,
        services: `http://${domain}:3000/services`,
        about: `http://${domain}:3000/about`,
        contact: `http://${domain}:3000/contact`,
      },
    });
  } catch (err: any) {
    return NextResponse.json(
      { ok: false, error: err?.message ?? "Unknown error" },
      { status: 400 }
    );
  }
}