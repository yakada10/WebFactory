import { NextRequest, NextResponse } from "next/server";
import { requireInternalAuth } from "@/lib/internal-auth";
import { SECTION_KEYS, SECTION_REGISTRY } from "@/lib/section-registry";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  try {
    requireInternalAuth(req);
    
    return NextResponse.json({
      ok: true,
      keys: SECTION_KEYS,
      registry: SECTION_REGISTRY,
    });
  } catch (err: any) {
    return NextResponse.json(
      { ok: false, error: err?.message ?? "Unknown error" },
      { status: 401 }
    );
  }
}