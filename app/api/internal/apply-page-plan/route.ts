import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireInternalAuth } from "@/lib/internal-auth";
import { validatePagePlan } from "@/lib/page-plan";

export const runtime = "nodejs";

function normalizeHostKey(input?: string | null) {
  if (!input) return "";
  return input.trim().toLowerCase().split(":")[0];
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

function asStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.map(String).map((s) => s.trim()).filter(Boolean);
}

export async function POST(req: NextRequest) {
  try {
    requireInternalAuth(req);

    const raw = await req.json();
    const dryRun = Boolean(raw?.dryRun);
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

    // Update pages manifest to include this pageSlug
    const existingPages = asStringArray(siteConfig.pages);
    const pages = existingPages.includes(plan.pageSlug)
      ? existingPages
      : [...existingPages, plan.pageSlug];

    const previewRows = plan.sections.map((s, idx) => ({
      siteConfigId: siteConfig.id,
      pageSlug: plan.pageSlug,
      order: idx + 1,
      key: s.key,
      type: keyToLegacyType(s.key),
      content: s.content,
    }));

    if (dryRun) {
      return NextResponse.json({
        ok: true,
        dryRun: true,
        hostKey,
        pageSlug: plan.pageSlug,
        mode: plan.mode,
        wouldUpdatePagesManifest: pages,
        wouldWrite: previewRows,
      });
    }

    // Replace or append
    if (plan.mode === "replace") {
      await prisma.tenantHomepageSection.deleteMany({
        where: { siteConfigId: siteConfig.id, pageSlug: plan.pageSlug },
      });
    }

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
      type: keyToLegacyType(s.key) as any,
      content: s.content as any,
    }));

    await prisma.tenantHomepageSection.createMany({ data: rows });

    // Save updated pages manifest
    await prisma.tenantSiteConfig.update({
      where: { id: siteConfig.id },
      data: { pages },
    });

    return NextResponse.json({
      ok: true,
      dryRun: false,
      hostKey,
      pageSlug: plan.pageSlug,
      mode: plan.mode,
      inserted: rows.length,
      updatedPagesManifest: pages,
      insertedKeys: rows.map((r) => r.key),
    });
  } catch (err: any) {
    return NextResponse.json(
      { ok: false, error: err?.message ?? "Unknown error" },
      { status: 400 }
    );
  }
}