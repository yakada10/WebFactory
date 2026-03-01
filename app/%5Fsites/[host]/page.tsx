import { notFound } from "next/navigation";
import { headers } from "next/headers";
import { getTenantPageByHostKey } from "@/lib/tenant-site";
import SectionRenderer from "@/components/sections/section-renderer";

export const dynamic = "force-dynamic";

export default async function TenantHomePage({
  params,
}: {
  params: Promise<{ host: string }>;
}) {
  const { host } = await params;

  const h = await headers();
  const hostFromHeader =
    h.get("x-forwarded-host") ?? h.get("host") ?? undefined;

  const hostKey = host ?? hostFromHeader;

  const page = await getTenantPageByHostKey(hostKey, "home");
  if (!page) return notFound();

  return (
    <div>
      {page.sections.map((section) => (
        <SectionRenderer key={section.id} section={section} />
      ))}
    </div>
  );
}