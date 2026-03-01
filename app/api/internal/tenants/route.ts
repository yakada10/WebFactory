import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireInternalAuth } from "@/lib/internal-auth";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  try {
    requireInternalAuth(req);

    const tenants = await prisma.tenant.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        domains: true,
        siteConfig: true,
      },
      take: 50,
    });

    return NextResponse.json({ ok: true, tenants });
  } catch (err: any) {
    return NextResponse.json(
      { ok: false, error: err?.message ?? "Unknown error" },
      { status: 401 }
    );
  }
}