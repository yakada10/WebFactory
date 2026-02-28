import { notFound } from "next/navigation";
import { getTenantByHostKey } from "@/lib/tenants";

export default async function TenantHome({
  params,
}: {
  params: Promise<{ host: string }>;
}) {
  const { host } = await params;

  const record = await getTenantByHostKey(host);
  if (!record?.tenant) return notFound();

  const t = record.tenant;

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-semibold tracking-tight text-slate-900">{t.name}</h1>
      <p className="mt-3 text-slate-600">
        Tenant routing works. Domain: <b>{record.domain}</b>
      </p>

      <div className="mt-8 rounded-xl border bg-white p-6">
        <div className="text-sm text-slate-500">Tenant slug</div>
        <div className="mt-1 font-medium">{t.slug}</div>
        <div className="mt-4 text-sm text-slate-500">Status</div>
        <div className="mt-1 font-medium">{t.status}</div>
      </div>
    </div>
  );
}