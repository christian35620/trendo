import {
  OAuthProvider,
  Prisma,
  ProcessingLifecycleStatus,
  SubscriptionStatus,
  VideoAnalysisStatus,
} from "#prisma/client";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { PrismaService } from "../../src/prisma/prisma.service";
import { YoutubeVideosRepository } from "../../src/youtube-videos/youtube-videos.repository";

const describeDb = process.env.RUN_DB_INTEGRATION === "1" ? describe : describe.skip;

describeDb("YoutubeVideosRepository DB integration", () => {
  const suffix = `${Date.now()}`;

  let prisma: PrismaService;
  let repository: YoutubeVideosRepository;
  let isConnected = false;

  let userId = "";
  let oauthAccountId = "";
  let visibleChannelId = "";
  let hiddenChannelId = "";
  let activeSubscriptionId = "";
  let pausedSubscriptionId = "";
  let visibleVideoId = "";
  let hiddenVideoId = "";

  beforeAll(async () => {
    prisma = new PrismaService();
    await prisma.$connect();
    isConnected = true;
    repository = new YoutubeVideosRepository(prisma);

    const user = await prisma.user.create({
      data: {
        email: `video-db-${suffix}@example.com`,
        name: "Video DB Integration User",
      },
    });
    userId = user.id;

    const oauth = await prisma.oAuthAccount.create({
      data: {
        userId,
        provider: OAuthProvider.GOOGLE,
        providerAccountId: `acct-video-db-${suffix}`,
        accessTokenEncrypted: "token",
        refreshTokenEncrypted: "refresh",
        scope: "openid email profile",
      },
    });
    oauthAccountId = oauth.id;

    const visibleChannel = await prisma.youtubeChannel.create({
      data: {
        youtubeChannelId: `yt-visible-${suffix}`,
        title: "Visible Channel",
        handle: "@visible",
      },
    });
    visibleChannelId = visibleChannel.id;

    const hiddenChannel = await prisma.youtubeChannel.create({
      data: {
        youtubeChannelId: `yt-hidden-${suffix}`,
        title: "Hidden Channel",
        handle: "@hidden",
      },
    });
    hiddenChannelId = hiddenChannel.id;

    const activeSubscription = await prisma.youtubeChannelSubscription.create({
      data: {
        userId,
        channelId: visibleChannelId,
        subscriptionStatus: SubscriptionStatus.ACTIVE,
      },
    });
    activeSubscriptionId = activeSubscription.id;

    const pausedSubscription = await prisma.youtubeChannelSubscription.create({
      data: {
        userId,
        channelId: hiddenChannelId,
        subscriptionStatus: SubscriptionStatus.PAUSED,
      },
    });
    pausedSubscriptionId = pausedSubscription.id;

    const visibleVideo = await repository.upsertByYoutubeVideoId({
      youtubeVideoId: `yt-video-visible-${suffix}`,
      channelId: visibleChannelId,
      title: "Visible Video",
      description: "Visible to active subscribers",
      thumbnailUrl: "https://cdn.example.com/visible.jpg",
      publishedAt: new Date("2025-01-04T00:00:00.000Z"),
      durationSeconds: 180,
      canonicalUrl: "https://youtube.com/watch?v=visible",
      analysisStatus: VideoAnalysisStatus.PENDING,
    });
    visibleVideoId = visibleVideo.id;

    const hiddenVideo = await repository.upsertByYoutubeVideoId({
      youtubeVideoId: `yt-video-hidden-${suffix}`,
      channelId: hiddenChannelId,
      title: "Hidden Video",
      description: "Not visible to paused subscriptions",
      thumbnailUrl: "https://cdn.example.com/hidden.jpg",
      publishedAt: new Date("2025-01-03T00:00:00.000Z"),
      durationSeconds: 180,
      canonicalUrl: "https://youtube.com/watch?v=hidden",
      analysisStatus: VideoAnalysisStatus.PENDING,
    });
    hiddenVideoId = hiddenVideo.id;
  });

  afterAll(async () => {
    if (!prisma || !isConnected) {
      return;
    }

    if (visibleVideoId) {
      await prisma.youtubeVideo.delete({ where: { id: visibleVideoId } });
    }
    if (hiddenVideoId) {
      await prisma.youtubeVideo.delete({ where: { id: hiddenVideoId } });
    }
    if (activeSubscriptionId) {
      await prisma.youtubeChannelSubscription.delete({ where: { id: activeSubscriptionId } });
    }
    if (pausedSubscriptionId) {
      await prisma.youtubeChannelSubscription.delete({ where: { id: pausedSubscriptionId } });
    }
    if (visibleChannelId) {
      await prisma.youtubeChannel.delete({ where: { id: visibleChannelId } });
    }
    if (hiddenChannelId) {
      await prisma.youtubeChannel.delete({ where: { id: hiddenChannelId } });
    }
    if (oauthAccountId) {
      await prisma.oAuthAccount.delete({ where: { id: oauthAccountId } });
    }
    if (userId) {
      await prisma.user.delete({ where: { id: userId } });
    }

    await prisma.$disconnect();
  });

  it("returns only active-subscription videos in user feed and enforces scoped detail access", async () => {
    const feed = await repository.listUserFeed({
      userId,
      limit: 10,
    });

    expect(feed).toHaveLength(1);
    expect(feed[0]?.id).toBe(visibleVideoId);
    expect(feed[0]?.analysisStatus).toBe(VideoAnalysisStatus.PENDING);
    expect(feed[0]?.processingLifecycleStatus).toBe(ProcessingLifecycleStatus.QUEUED);

    const visibleDetail = await repository.findByIdScopedToUser(userId, visibleVideoId);
    const hiddenDetail = await repository.findByIdScopedToUser(userId, hiddenVideoId);

    expect(visibleDetail?.id).toBe(visibleVideoId);
    expect(hiddenDetail).toBeNull();
  });

  it("keeps a single row per youtubeVideoId when upsert is replayed", async () => {
    const replay = await repository.upsertByYoutubeVideoId({
      youtubeVideoId: `yt-video-visible-${suffix}`,
      channelId: visibleChannelId,
      title: "Visible Video Updated",
      description: "Updated replay",
      thumbnailUrl: "https://cdn.example.com/visible-updated.jpg",
      publishedAt: new Date("2025-01-05T00:00:00.000Z"),
      durationSeconds: 200,
      canonicalUrl: "https://youtube.com/watch?v=visible-updated",
      analysisStatus: VideoAnalysisStatus.COMPLETED,
      processingLifecycleStatus: ProcessingLifecycleStatus.PROCESSING,
      analysisSummary: "Updated summary",
    });

    const rows = await prisma.youtubeVideo.findMany({
      where: {
        youtubeVideoId: `yt-video-visible-${suffix}`,
      },
    });

    expect(rows).toHaveLength(1);
    expect(replay.id).toBe(visibleVideoId);
    expect(rows[0]?.analysisStatus).toBe(VideoAnalysisStatus.COMPLETED);
    expect(rows[0]?.processingLifecycleStatus).toBe(ProcessingLifecycleStatus.PROCESSING);

    await expect(
      prisma.youtubeVideo.create({
        data: {
          youtubeVideoId: `yt-video-visible-${suffix}`,
          channelId: visibleChannelId,
          title: "Duplicate Video",
          description: "Direct duplicate should fail",
          thumbnailUrl: "https://cdn.example.com/duplicate.jpg",
          publishedAt: new Date("2025-01-06T00:00:00.000Z"),
          durationSeconds: 100,
          canonicalUrl: "https://youtube.com/watch?v=duplicate",
        },
      }),
    ).rejects.toMatchObject({ code: "P2002" } satisfies Partial<Prisma.PrismaClientKnownRequestError>);
  });

  it("maps legacy analysis statuses to processing lifecycle with backfill SQL", async () => {
    const pendingVideoId = `yt-video-backfill-pending-${suffix}`;
    const completedVideoId = `yt-video-backfill-completed-${suffix}`;
    const failedVideoId = `yt-video-backfill-failed-${suffix}`;

    await repository.upsertByYoutubeVideoId({
      youtubeVideoId: pendingVideoId,
      channelId: visibleChannelId,
      title: "Backfill Pending",
      description: "Pending legacy status",
      thumbnailUrl: "https://cdn.example.com/backfill-pending.jpg",
      publishedAt: new Date("2025-01-07T00:00:00.000Z"),
      durationSeconds: 120,
      canonicalUrl: "https://youtube.com/watch?v=backfill-pending",
      analysisStatus: VideoAnalysisStatus.PENDING,
    });

    await repository.upsertByYoutubeVideoId({
      youtubeVideoId: completedVideoId,
      channelId: visibleChannelId,
      title: "Backfill Completed",
      description: "Completed legacy status",
      thumbnailUrl: "https://cdn.example.com/backfill-completed.jpg",
      publishedAt: new Date("2025-01-08T00:00:00.000Z"),
      durationSeconds: 120,
      canonicalUrl: "https://youtube.com/watch?v=backfill-completed",
      analysisStatus: VideoAnalysisStatus.COMPLETED,
    });

    await repository.upsertByYoutubeVideoId({
      youtubeVideoId: failedVideoId,
      channelId: visibleChannelId,
      title: "Backfill Failed",
      description: "Failed legacy status",
      thumbnailUrl: "https://cdn.example.com/backfill-failed.jpg",
      publishedAt: new Date("2025-01-09T00:00:00.000Z"),
      durationSeconds: 120,
      canonicalUrl: "https://youtube.com/watch?v=backfill-failed",
      analysisStatus: VideoAnalysisStatus.FAILED,
    });

    await prisma.$executeRaw`
      UPDATE "youtube_videos"
      SET "processing_lifecycle_status" = CASE
        WHEN "analysis_status" = 'COMPLETED' THEN 'COMPLETED'::"ProcessingLifecycleStatus"
        WHEN "analysis_status" = 'FAILED' THEN 'FAILED'::"ProcessingLifecycleStatus"
        ELSE 'QUEUED'::"ProcessingLifecycleStatus"
      END
      WHERE "youtube_video_id" IN (${pendingVideoId}, ${completedVideoId}, ${failedVideoId})
    `;

    const backfilled = await prisma.youtubeVideo.findMany({
      where: {
        youtubeVideoId: {
          in: [pendingVideoId, completedVideoId, failedVideoId],
        },
      },
      orderBy: {
        youtubeVideoId: "asc",
      },
    });

    expect(backfilled).toHaveLength(3);

    const pending = backfilled.find((video) => video.youtubeVideoId === pendingVideoId);
    const completed = backfilled.find((video) => video.youtubeVideoId === completedVideoId);
    const failed = backfilled.find((video) => video.youtubeVideoId === failedVideoId);

    expect(pending?.processingLifecycleStatus).toBe(ProcessingLifecycleStatus.QUEUED);
    expect(completed?.processingLifecycleStatus).toBe(ProcessingLifecycleStatus.COMPLETED);
    expect(failed?.processingLifecycleStatus).toBe(ProcessingLifecycleStatus.FAILED);
  });
});
