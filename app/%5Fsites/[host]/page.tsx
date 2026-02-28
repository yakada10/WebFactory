import { notFound } from "next/navigation";
import { headers } from "next/headers";
import { getTenantSiteByHostKey } from "@/lib/tenant-site";
import SectionRenderer from "@/components/sections/section-renderer";
import HeroSection from "@/components/sections/hero";

export const dynamic = "force-dynamic";

export default async function TenantHomePage({
  params,
}: {
  params?: { host?: string };
}) {
  const h = await headers();
  const hostFromHeader =
    h.get("x-forwarded-host") ?? h.get("host") ?? undefined;

  const hostKey = params?.host ?? hostFromHeader;

  const site = await getTenantSiteByHostKey(hostKey);
  if (!site) return notFound();

  const sections = site.homepageSections;

  if (!sections.length) {
    return (
      <div>
        <HeroSection />
        <div className="mx-auto max-w-6xl px-4 pb-16 text-sm opacity-70">
          No homepage sections found for this tenant yet.
        </div>
      </div>
    );
  }

  return (
    <div>
      {sections.map((section) => (
        <SectionRenderer key={section.id} section={section} />
      ))}
    </div>
  );
}