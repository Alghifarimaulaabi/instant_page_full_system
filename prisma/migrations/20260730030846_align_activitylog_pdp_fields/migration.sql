/*
  Warnings:

  - You are about to drop the column `action` on the `ActivityLog` table. All the data in the column will be lost.
  - You are about to drop the column `metadata` on the `ActivityLog` table. All the data in the column will be lost.
  - Added the required column `activity` to the `ActivityLog` table without a default value. This is not possible if the table is not empty.
  - Made the column `userId` on table `ActivityLog` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "ActivityLog" DROP COLUMN "action",
DROP COLUMN "metadata",
ADD COLUMN     "activity" TEXT NOT NULL,
ADD COLUMN     "details" JSONB,
ALTER COLUMN "userId" SET NOT NULL;

-- AlterTable
ALTER TABLE "Site" ADD COLUMN     "suspendedAt" TIMESTAMP(3),
ADD COLUMN     "suspendedReason" TEXT;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "deletionRequestedAt" TIMESTAMP(3),
ADD COLUMN     "phone" TEXT;

-- CreateIndex
CREATE INDEX "ActivityLog_userId_idx" ON "ActivityLog"("userId");

-- AddForeignKey
ALTER TABLE "ActivityLog" ADD CONSTRAINT "ActivityLog_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
