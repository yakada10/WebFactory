import { notFound } from "next/navigation";
import { getTenantByHostKey } from "@/lib/tenants";

export default async function TenantContact({
  params,
}: {
  params: Promise<{ host: string }>;
}) {
  const { host } = await params;

  const record = await getTenantByHostKey(host);
  if (!record?.tenant) return notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
        Contact {record.tenant.name}
      </h1>
      <p className="mt-3 text-slate-600">Tenant contact page works.</p>
    </div>
  );
}