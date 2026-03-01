-- AlterTable
ALTER TABLE "TenantHomepageSection" ALTER COLUMN "pageSlug" DROP DEFAULT;

-- AlterTable
ALTER TABLE "TenantSiteConfig" ADD COLUMN     "meta" JSONB,
ADD COLUMN     "pages" JSONB;

-- CreateIndex
CREATE INDEX "TenantHomepageSection_siteConfigId_pageSlug_key_idx" ON "TenantHomepageSection"("siteConfigId", "pageSlug", "key");
