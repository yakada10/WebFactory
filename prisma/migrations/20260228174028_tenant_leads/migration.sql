-- CreateTable
CREATE TABLE "TenantLead" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "message" TEXT,
    "sourcePath" TEXT,
    "userAgent" TEXT,
    "ip" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TenantLead_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "TenantLead_tenantId_idx" ON "TenantLead"("tenantId");

-- CreateIndex
CREATE INDEX "TenantLead_email_idx" ON "TenantLead"("email");

-- AddForeignKey
ALTER TABLE "TenantLead" ADD CONSTRAINT "TenantLead_tenantId_fkey" FOREIGN KEY ("tenantId") REFERENCES "Tenant"("id") ON DELETE CASCADE ON UPDATE CASCADE;
