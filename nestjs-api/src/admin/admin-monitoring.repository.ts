import { Injectable } from "@nestjs/common";
import { JobExecutionStatus, ProcessingLifecycleStatus, VideoAnalysisStatus } from "#prisma/client";
import { PrismaService } from "../prisma/prisma.service";

export type FailureInventoryWindow = {
  from: Date;
  to: Date;
  limit: number;
};

export type FailureInventoryRecord = {
  videoId: string;
  youtubeVideoId: string;
  channelId: string;
  channelTitle: string;
  lifecycleStatus: ProcessingLifecycleStatus;
  analysisError: string | null;
  updatedAt: Date;
  latestFailedJob: {
    jobId: string;
    jobType: "channel_sync" | "video_ingest" | "video_analysis";
    error: string | null;
    finishedAt: Date | null;
  } | null;
};

@Injectable()
export class AdminMonitoringRepository {
  constructor(private readonly prisma: PrismaService) {}

  async listFailureInventory(window: FailureInventoryWindow): Promise<FailureInventoryRecord[]> {
    const videos = await this.prisma.youtubeVideo.findMany({
      where: {
        updatedAt: {
          gte: window.from,
          lte: window.to,
        },
        OR: [
          {
            processingLifecycleStatus: ProcessingLifecycleStatus.FAILED,
          },
          {
            analysisStatus: VideoAnalysisStatus.FAILED,
          },
          {
            jobExecutions: {
              some: {
                status: JobExecutionStatus.FAILED,
              },
            },
          },
        ],
      },
      include: {
        channel: true,
        jobExecutions: {
          where: {
            status: JobExecutionStatus.FAILED,
          },
          orderBy: {
            createdAt: "desc",
          },
          take: 1,
        },
      },
      orderBy: {
        updatedAt: "desc",
      },
      take: window.limit,
    });

    return videos.map((video) => {
      const latestFailedJob = video.jobExecutions[0];
      return {
        videoId: video.id,
        youtubeVideoId: video.youtubeVideoId,
        channelId: video.channelId,
        channelTitle: video.channel.title,
        lifecycleStatus: video.processingLifecycleStatus,
        analysisError: video.analysisError,
        updatedAt: video.updatedAt,
        latestFailedJob: latestFailedJob
          ? {
              jobId: latestFailedJob.id,
              jobType: mapJobType(latestFailedJob.jobType),
              error: latestFailedJob.errorMessage,
              finishedAt: latestFailedJob.finishedAt,
            }
          : null,
      };
    });
  }
}

function mapJobType(jobType: "CHANNEL_SYNC" | "VIDEO_INGEST" | "VIDEO_ANALYSIS"): "channel_sync" | "video_ingest" | "video_analysis" {
  if (jobType === "CHANNEL_SYNC") {
    return "channel_sync";
  }
  if (jobType === "VIDEO_INGEST") {
    return "video_ingest";
  }
  return "video_analysis";
}
