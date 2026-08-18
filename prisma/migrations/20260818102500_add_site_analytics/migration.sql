-- CreateTable
CREATE TABLE "SiteAnalyticsDaily" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "siteId" UUID NOT NULL,
    "date" DATE NOT NULL,
    "views" INTEGER NOT NULL DEFAULT 0,
    "visitors" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "SiteAnalyticsDaily_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SiteVisitorLog" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "siteId" UUID NOT NULL,
    "visitorHash" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SiteVisitorLog_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "SiteAnalyticsDaily_siteId_idx" ON "SiteAnalyticsDaily"("siteId");

-- CreateIndex
CREATE INDEX "SiteAnalyticsDaily_date_idx" ON "SiteAnalyticsDaily"("date");

-- CreateIndex
CREATE INDEX "SiteAnalyticsDaily_siteId_date_idx" ON "SiteAnalyticsDaily"("siteId", "date");

-- CreateIndex
CREATE UNIQUE INDEX "SiteAnalyticsDaily_siteId_date_key" ON "SiteAnalyticsDaily"("siteId", "date");

-- CreateIndex
CREATE INDEX "SiteVisitorLog_siteId_createdAt_idx" ON "SiteVisitorLog"("siteId", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "SiteVisitorLog_siteId_visitorHash_key" ON "SiteVisitorLog"("siteId", "visitorHash");

-- AddForeignKey
ALTER TABLE "SiteAnalyticsDaily" ADD CONSTRAINT "SiteAnalyticsDaily_siteId_fkey" FOREIGN KEY ("siteId") REFERENCES "Site"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SiteVisitorLog" ADD CONSTRAINT "SiteVisitorLog_siteId_fkey" FOREIGN KEY ("siteId") REFERENCES "Site"("id") ON DELETE CASCADE ON UPDATE CASCADE;
