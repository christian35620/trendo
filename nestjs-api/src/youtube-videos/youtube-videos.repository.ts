import { Injectable } from "@nestjs/common";
import { type Prisma, type YoutubeVideo } from "#prisma/client";
import { PrismaService } from "../prisma/prisma.service";

export type UpsertYoutubeVideoInput = {
  youtubeVideoId: string;
  channelId: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  publishedAt: Date;
  durationSeconds: number;
  canonicalUrl: string;
  isLive?: boolean | null;
  isPremiere?: boolean | null;
  detectedAt?: Date;
  analysisStatus?: Prisma.YoutubeVideoCreateInput["analysisStatus"];
  processingLifecycleStatus?: Prisma.YoutubeVideoCreateInput["processingLifecycleStatus"];
  analysisSummary?: string | null;
  analysisTopicsJson?: Prisma.InputJsonValue;
  analysisClassificationJson?: Prisma.InputJsonValue;
  analysisRelevanceScore?: number | null;
  analysisSignalsJson?: Prisma.InputJsonValue;
  analysisError?: string | null;
  analyzedAt?: Date | null;
};

export type ListUserFeedInput = {
  userId: string;
  limit: number;
  cursor?: {
    publishedAt: Date;
    id: string;
  };
  from?: Date;
  to?: Date;
  channelId?: string;
  analysisStatus?: Prisma.YoutubeVideoWhereInput["analysisStatus"];
  processingLifecycleStatus?: Prisma.YoutubeVideoWhereInput["processingLifecycleStatus"];
};

export type UserScopedVideoRecord = Prisma.YoutubeVideoGetPayload<{
  include: {
    channel: true;
  };
}>;

@Injectable()
export class YoutubeVideosRepository {
  // Prisma access stays in repositories; callers should come through domain services.
  constructor(private readonly prisma: PrismaService) {}

  findByYoutubeVideoId(youtubeVideoId: string): Promise<YoutubeVideo | null> {
    return this.prisma.youtubeVideo.findUnique({ where: { youtubeVideoId } });
  }

  listLatestByChannelId(channelId: string, limit = 20): Promise<YoutubeVideo[]> {
    return this.prisma.youtubeVideo.findMany({
      where: { channelId },
      orderBy: { publishedAt: "desc" },
      take: limit,
    });
  }

  listUserFeed(input: ListUserFeedInput): Promise<UserScopedVideoRecord[]> {
    return this.prisma.youtubeVideo.findMany({
      where: {
        ...(input.channelId ? { channelId: input.channelId } : {}),
        ...(input.analysisStatus ? { analysisStatus: input.analysisStatus } : {}),
        ...(input.processingLifecycleStatus ? { processingLifecycleStatus: input.processingLifecycleStatus } : {}),
        ...(input.from || input.to
          ? {
              publishedAt: {
                ...(input.from ? { gte: input.from } : {}),
                ...(input.to ? { lte: input.to } : {}),
              },
            }
          : {}),
        channel: {
          subscriptions: {
            some: {
              userId: input.userId,
              subscriptionStatus: "ACTIVE",
            },
          },
        },
        ...(input.cursor
          ? {
              OR: [
                {
                  publishedAt: {
                    lt: input.cursor.publishedAt,
                  },
                },
                {
                  publishedAt: input.cursor.publishedAt,
                  id: {
                    lt: input.cursor.id,
                  },
                },
              ],
            }
          : {}),
      },
      orderBy: [{ publishedAt: "desc" }, { id: "desc" }],
      include: {
        channel: true,
      },
      take: input.limit,
    });
  }

  findByIdScopedToUser(userId: string, videoId: string): Promise<UserScopedVideoRecord | null> {
    return this.prisma.youtubeVideo.findFirst({
      where: {
        id: videoId,
        channel: {
          subscriptions: {
            some: {
              userId,
              subscriptionStatus: "ACTIVE",
            },
          },
        },
      },
      include: {
        channel: true,
      },
    });
  }

  upsertByYoutubeVideoId(input: UpsertYoutubeVideoInput): Promise<YoutubeVideo> {
    return this.prisma.youtubeVideo.upsert({
      where: { youtubeVideoId: input.youtubeVideoId },
      update: {
        channelId: input.channelId,
        title: input.title,
        description: input.description,
        thumbnailUrl: input.thumbnailUrl,
        publishedAt: input.publishedAt,
        durationSeconds: input.durationSeconds,
        canonicalUrl: input.canonicalUrl,
        isLive: input.isLive,
        isPremiere: input.isPremiere,
        detectedAt: input.detectedAt,
        analysisStatus: input.analysisStatus,
        processingLifecycleStatus: input.processingLifecycleStatus,
        analysisSummary: input.analysisSummary,
        analysisTopicsJson: input.analysisTopicsJson,
        analysisClassificationJson: input.analysisClassificationJson,
        analysisRelevanceScore: input.analysisRelevanceScore,
        analysisSignalsJson: input.analysisSignalsJson,
        analysisError: input.analysisError,
        analyzedAt: input.analyzedAt,
      },
      create: {
        youtubeVideoId: input.youtubeVideoId,
        channelId: input.channelId,
        title: input.title,
        description: input.description,
        thumbnailUrl: input.thumbnailUrl,
        publishedAt: input.publishedAt,
        durationSeconds: input.durationSeconds,
        canonicalUrl: input.canonicalUrl,
        isLive: input.isLive,
        isPremiere: input.isPremiere,
        detectedAt: input.detectedAt,
        analysisStatus: input.analysisStatus,
        processingLifecycleStatus: input.processingLifecycleStatus,
        analysisSummary: input.analysisSummary,
        analysisTopicsJson: input.analysisTopicsJson,
        analysisClassificationJson: input.analysisClassificationJson,
        analysisRelevanceScore: input.analysisRelevanceScore,
        analysisSignalsJson: input.analysisSignalsJson,
        analysisError: input.analysisError,
        analyzedAt: input.analyzedAt,
      },
    });
  }
}
