-- CreateEnum
CREATE TYPE "ProcessingLifecycleStatus" AS ENUM ('QUEUED', 'PROCESSING', 'COMPLETED', 'FAILED');

-- AlterTable
ALTER TABLE "youtube_videos"
ADD COLUMN "processing_lifecycle_status" "ProcessingLifecycleStatus" NOT NULL DEFAULT 'QUEUED';

-- Backfill existing rows from legacy analysis_status values
UPDATE "youtube_videos"
SET "processing_lifecycle_status" = CASE
  WHEN "analysis_status" = 'COMPLETED' THEN 'COMPLETED'::"ProcessingLifecycleStatus"
  WHEN "analysis_status" = 'FAILED' THEN 'FAILED'::"ProcessingLifecycleStatus"
  ELSE 'QUEUED'::"ProcessingLifecycleStatus"
END;

-- CreateIndex
CREATE INDEX "youtube_videos_processing_lifecycle_status_idx"
ON "youtube_videos"("processing_lifecycle_status");

-- CreateIndex
CREATE INDEX "youtube_videos_processing_lifecycle_status_published_at_idx"
ON "youtube_videos"("processing_lifecycle_status", "published_at" DESC);
