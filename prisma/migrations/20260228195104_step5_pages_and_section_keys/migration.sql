/*
  Warnings:

  - A unique constraint covering the columns `[siteConfigId,pageSlug,order]` on the table `TenantHomepageSection` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `key` to the `TenantHomepageSection` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "TenantHomepageSection_siteConfigId_idx";

-- DropIndex
DROP INDEX "TenantHomepageSection_siteConfigId_order_key";

-- AlterTable
ALTER TABLE "TenantHomepageSection" ADD COLUMN     "key" TEXT NOT NULL,
ADD COLUMN     "pageSlug" TEXT NOT NULL DEFAULT 'home',
ALTER COLUMN "type" DROP NOT NULL;

-- CreateIndex
CREATE INDEX "TenantHomepageSection_siteConfigId_pageSlug_idx" ON "TenantHomepageSection"("siteConfigId", "pageSlug");

-- CreateIndex
CREATE UNIQUE INDEX "TenantHomepageSection_siteConfigId_pageSlug_order_key" ON "TenantHomepageSection"("siteConfigId", "pageSlug", "order");
