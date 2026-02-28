import { db } from "@/lib/db";

function hostKeyToDomain(hostKey: string) {
  return (hostKey || "").toLowerCase().replaceAll("__", ".");
}

export async function getTenantByHostKey(hostKey: string) {
  const domain = hostKeyToDomain(hostKey);

  return db.tenantDomain.findUnique({
    where: { domain },
    include: { tenant: true },
  });
}