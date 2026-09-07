-- AlterTable
ALTER TABLE "SiteAnalyticsDaily" ALTER COLUMN "id" DROP DEFAULT;

-- AlterTable
ALTER TABLE "SiteVisitorLog" ALTER COLUMN "id" DROP DEFAULT;

-- AlterTable
ALTER TABLE "Subscription" ADD COLUMN     "trialEndsAt" TIMESTAMP(3),
ADD COLUMN     "trialStartedAt" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "SiteAnalyticsEvent" (
    "id" UUID NOT NULL,
    "siteId" UUID NOT NULL,
    "visitorHash" TEXT NOT NULL,
    "eventType" TEXT NOT NULL DEFAULT 'pageview',
    "path" TEXT,
    "referrer" TEXT,
    "source" TEXT NOT NULL DEFAULT 'direct',
    "sourceDomain" TEXT,
    "utmSource" TEXT,
    "utmMedium" TEXT,
    "utmCampaign" TEXT,
    "utmTerm" TEXT,
    "utmContent" TEXT,
    "deviceType" TEXT NOT NULL DEFAULT 'desktop',
    "browser" TEXT,
    "os" TEXT,
    "country" TEXT,
    "countryName" TEXT,
    "region" TEXT,
    "city" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SiteAnalyticsEvent_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "SiteAnalyticsEvent_siteId_idx" ON "SiteAnalyticsEvent"("siteId");

-- CreateIndex
CREATE INDEX "SiteAnalyticsEvent_siteId_createdAt_idx" ON "SiteAnalyticsEvent"("siteId", "createdAt");

-- CreateIndex
CREATE INDEX "SiteAnalyticsEvent_siteId_source_createdAt_idx" ON "SiteAnalyticsEvent"("siteId", "source", "createdAt");

-- CreateIndex
CREATE INDEX "SiteAnalyticsEvent_siteId_deviceType_createdAt_idx" ON "SiteAnalyticsEvent"("siteId", "deviceType", "createdAt");

-- CreateIndex
CREATE INDEX "SiteAnalyticsEvent_siteId_country_createdAt_idx" ON "SiteAnalyticsEvent"("siteId", "country", "createdAt");

-- CreateIndex
CREATE INDEX "SiteAnalyticsEvent_siteId_eventType_createdAt_idx" ON "SiteAnalyticsEvent"("siteId", "eventType", "createdAt");

-- CreateIndex
CREATE INDEX "Lead_createdAt_idx" ON "Lead"("createdAt");

-- CreateIndex
CREATE INDEX "Lead_status_idx" ON "Lead"("status");

-- CreateIndex
CREATE INDEX "Lead_siteId_status_idx" ON "Lead"("siteId", "status");

-- CreateIndex
CREATE INDEX "Site_updatedAt_idx" ON "Site"("updatedAt");

-- CreateIndex
CREATE INDEX "Site_status_idx" ON "Site"("status");

-- AddForeignKey
ALTER TABLE "SiteAnalyticsEvent" ADD CONSTRAINT "SiteAnalyticsEvent_siteId_fkey" FOREIGN KEY ("siteId") REFERENCES "Site"("id") ON DELETE CASCADE ON UPDATE CASCADE;
