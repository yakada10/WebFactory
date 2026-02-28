import { headers } from "next/headers";
import { prisma } from "@/lib/db";

export async function getHostKeyFromRequest() {
  const h = await headers();
  const host = (h.get("x-forwarded-host") ?? h.get("host") ?? "").toLowerCase();
  return host.split(":")[0];
}

export async function getTenantIdFromRequestHost() {
  const hostKey = await getHostKeyFromRequest();
  if (!hostKey) return null;

  const domain = await prisma.tenantDomain.findUnique({
    where: { domain: hostKey },
    select: { tenantId: true },
  });

  return domain?.tenantId ?? null;
}