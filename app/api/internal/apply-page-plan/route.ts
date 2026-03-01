import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { validatePagePlan } from "@/lib/page-plan";

export const runtime = "nodejs";

function normalizeHostKey(input?: string | null) {
  if (!input) return "";
  return input.trim().toLowerCase().split(":")[0];
}

function requireInternalAuth(req: NextRequest) {
  const required = process.env.INTERNAL_API_KEY;

  // If no key set, allow only in dev
  if (!required) {
    if (process.env.NODE_ENV !== "development") {
      throw new Error("INTERNAL_API_KEY not set");
    }
    return;
  }

  const headerKey = req.headers.get("x-internal-key");
  const auth = req.headers.get("authorization"); // "Bearer <key>"
  const bearer = auth?.toLowerCase().startsWith("bearer ") ? auth.slice(7) : null;

  const provided = headerKey ?? bearer;
  if (!provided || provided !== required) {
    throw new Error("Unauthorized");
  }
}

function keyToLegacyType(key: string) {
  switch (key) {
    case "hero.v1":
      return "HERO";
    case "features.v1":
      return "FEATURES";
    case "pricing.v1":
      return "PRICING";
    case "faq.v1":
      return "FAQ";
    case "finalCta.v1":
      return "FINAL_CTA";
    default:
      return null;
  }
}

export async function POST(req: NextRequest) {
  try {
    requireInternalAuth(req);

    const raw = await req.json();
    const plan = validatePagePlan(raw);

    const hostKey = normalizeHostKey(plan.hostKey);

    const tenantDomain = await prisma.tenantDomain.findUnique({
      where: { domain: hostKey },
      include: { tenant: true },
    });

    if (!tenantDomain?.tenant) {
      return NextResponse.json(
        { ok: false, error: `Tenant not found for hostKey: ${hostKey}` },
        { status: 404 }
      );
    }

    const siteConfig = await prisma.tenantSiteConfig.upsert({
    where: { tenantId: tenantDomain.tenant.id },
    update: {},
    create: {
        tenantId: tenantDomain.tenant.id,
        brandName: tenantDomain.tenant.name,
        logoUrl: tenantDomain.tenant.logoUrl ?? undefined,
    },
    });

    if (plan.mode === "replace") {
      await prisma.tenantHomepageSection.deleteMany({
        where: { siteConfigId: siteConfig.id, pageSlug: plan.pageSlug },
      });
    }

    // compute starting order if append
    let startOrder = 1;
    if (plan.mode === "append") {
      const last = await prisma.tenantHomepageSection.findFirst({
        where: { siteConfigId: siteConfig.id, pageSlug: plan.pageSlug },
        orderBy: { order: "desc" },
        select: { order: true },
      });
      startOrder = (last?.order ?? 0) + 1;
    }

    const rows = plan.sections.map((s, idx) => ({
      siteConfigId: siteConfig.id,
      pageSlug: plan.pageSlug,
      order: startOrder + idx,
      key: s.key,
      // optional legacy enum type to keep compatibility
      type: keyToLegacyType(s.key) as any,
      content: s.content as any,
    }));

    await prisma.tenantHomepageSection.createMany({ data: rows });

    return NextResponse.json({
      ok: true,
      hostKey,
      pageSlug: plan.pageSlug,
      inserted: rows.length,
      mode: plan.mode,
    });
  } catch (err: any) {
    return NextResponse.json(
      { ok: false, error: err?.message ?? "Unknown error" },
      { status: 400 }
    );
  }
}