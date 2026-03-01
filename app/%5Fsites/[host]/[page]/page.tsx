import { notFound } from "next/navigation";
import { headers } from "next/headers";
import { getTenantPageByHostKey } from "@/lib/tenant-site";
import SectionRenderer from "@/components/sections/section-renderer";

export const dynamic = "force-dynamic";

export default async function TenantDynamicPage({
  params,
}: {
  params: Promise<{ host: string; page: string }>;
}) {
  const { host, page: pageSlug } = await params;

  const h = await headers();
  const hostFromHeader =
    h.get("x-forwarded-host") ?? h.get("host") ?? undefined;

  const hostKey = host ?? hostFromHeader;

  const pageData = await getTenantPageByHostKey(hostKey, pageSlug);
  if (!pageData) return notFound();

  return (
    <div>
      {pageData.sections.map((section) => (
        <SectionRenderer key={section.id} section={section} />
      ))}
    </div>
  );
}