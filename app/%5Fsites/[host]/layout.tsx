import Link from "next/link";
import { notFound } from "next/navigation";
import { getTenantByHostKey } from "@/lib/tenants";

export default async function TenantLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ host: string }>;
}) {
  const { host } = await params;

  const record = await getTenantByHostKey(host);
  if (!record?.tenant) return notFound();

  return (
    <>
      <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Link href="/" className="font-semibold">
            {record.tenant.name}
          </Link>

          <nav className="flex items-center gap-4 text-sm">
            <Link className="text-slate-600 hover:text-slate-900" href="/">
              Home
            </Link>
            <Link className="text-slate-600 hover:text-slate-900" href="/contact">
              Contact
            </Link>
          </nav>
        </div>
      </header>

      <main>{children}</main>
    </>
  );
}