import "reflect-metadata";
import { INestApplication, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import { OAuthProvider, ProcessingLifecycleStatus, SubscriptionStatus, UserRole, VideoAnalysisStatus } from "#prisma/client";
import request from "supertest";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { AppModule } from "../../src/app.module";
import { AuthController } from "../../src/auth/auth.controller";
import { AuthService } from "../../src/auth/auth.service";
import type { AuthUser } from "../../src/auth/session/session.service";
import { OAuthAccountsService } from "../../src/oauth-accounts/oauth-accounts.service";
import { PrismaService } from "../../src/prisma/prisma.service";
import { YOUTUBE_PROVIDER_CLIENT } from "../../src/providers/youtube-provider.client";
import { UsersService } from "../../src/users/users.service";
import { AdminMonitoringService } from "../../src/admin/admin-monitoring.service";
import { YoutubeChannelSubscriptionsService } from "../../src/youtube-channel-subscriptions/youtube-channel-subscriptions.service";
import { YoutubeChannelsService } from "../../src/youtube-channels/youtube-channels.service";
import { YoutubeVideosService } from "../../src/youtube-videos/youtube-videos.service";

type StoredChannel = {
  id: string;
  youtubeChannelId: string;
  title: string;
  handle: string | null;
};

type StoredSubscription = {
  userId: string;
  channelId: string;
  subscriptionStatus: SubscriptionStatus;
};

type StoredVideo = {
  id: string;
  youtubeVideoId: string;
  channelId: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  publishedAt: Date;
  canonicalUrl: string;
  analysisStatus: VideoAnalysisStatus;
  processingLifecycleStatus: ProcessingLifecycleStatus;
  analysisSummary: string | null;
  analysisTopicsJson: unknown;
  analysisClassificationJson: unknown;
  analysisRelevanceScore: number | null;
  analysisSignalsJson: unknown;
  analysisError: string | null;
  analyzedAt: Date | null;
};

const TEST_USER: AuthUser = {
  providerAccountId: "acct-e2e-user",
  email: "e2e-user@example.com",
  name: "E2E User",
};

const ADMIN_USER: AuthUser = {
  providerAccountId: "acct-e2e-admin",
  email: "e2e-admin@example.com",
  name: "E2E Admin",
};

describe("Thin-slice e2e journey", () => {
  const originalGoogleClientId = process.env.GOOGLE_OAUTH_CLIENT_ID;
  const originalGoogleClientSecret = process.env.GOOGLE_OAUTH_CLIENT_SECRET;
  const originalGoogleRedirectUri = process.env.GOOGLE_OAUTH_REDIRECT_URI;

  let app: INestApplication;
  let api: ReturnType<typeof request>;

  let channelsByYoutubeId: Map<string, StoredChannel>;
  let subscriptionsByUserAndChannel: Map<string, StoredSubscription>;
  let videosByYoutubeVideoId: Map<string, StoredVideo>;
  let oauthLinksByProviderAccountId: Map<string, { userId: string }>;
  let usersById: Map<string, { id: string; role: UserRole }>;
  let tokensToUsers: Map<string, AuthUser>;

  beforeEach(async () => {
    process.env.GOOGLE_OAUTH_CLIENT_ID = "client-id";
    process.env.GOOGLE_OAUTH_CLIENT_SECRET = "client-secret";
    process.env.GOOGLE_OAUTH_REDIRECT_URI = "http://localhost:3000/auth/google/callback";

    channelsByYoutubeId = new Map<string, StoredChannel>();
    subscriptionsByUserAndChannel = new Map<string, StoredSubscription>();
    videosByYoutubeVideoId = new Map<string, StoredVideo>();
    oauthLinksByProviderAccountId = new Map<string, { userId: string }>();
    usersById = new Map<string, { id: string; role: UserRole }>([
      ["user-e2e-1", { id: "user-e2e-1", role: UserRole.USER }],
      ["admin-e2e-1", { id: "admin-e2e-1", role: UserRole.ADMIN }],
    ]);
    tokensToUsers = new Map<string, AuthUser>();
    oauthLinksByProviderAccountId.set(ADMIN_USER.providerAccountId, { userId: "admin-e2e-1" });
    tokensToUsers.set("admin-static-token", ADMIN_USER);

    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(PrismaService)
      .useValue({
        onModuleInit: async () => undefined,
        onModuleDestroy: async () => undefined,
      })
      .overrideProvider(AuthService)
      .useValue({
        handleGoogleOAuthCallback: async (code: string | undefined, state: string | undefined) => {
          if (!code || !state) {
            throw new UnauthorizedException("Missing callback parameters");
          }

          const accessToken = `access-${code}`;
          const refreshToken = `refresh-${code}`;
          tokensToUsers.set(accessToken, TEST_USER);
          oauthLinksByProviderAccountId.set(TEST_USER.providerAccountId, { userId: "user-e2e-1" });

          return {
            user: TEST_USER,
            session: {
              user: TEST_USER,
              accessToken,
              refreshToken,
              accessTokenExpiresAt: "2031-01-01T00:15:00.000Z",
              refreshTokenExpiresAt: "2031-01-31T00:00:00.000Z",
            },
          };
        },
        startGoogleOAuth: () => ({
          state: "state-e2e",
          authorizationUrl: "https://accounts.google.com/o/oauth2/v2/auth?state=state-e2e",
        }),
        getCurrentUser: (accessToken: string | undefined) => {
          if (!accessToken) {
            throw new UnauthorizedException("Access token is required");
          }

          const user = tokensToUsers.get(accessToken);
          if (!user) {
            throw new UnauthorizedException("Access token is invalid or expired");
          }

          return user;
        },
        refreshSession: () => {
          throw new UnauthorizedException("Refresh flow not part of this test");
        },
        logout: () => undefined,
      })
      .overrideProvider(OAuthAccountsService)
      .useValue({
        getByProvider: async (provider: OAuthProvider) => {
          if (provider !== OAuthProvider.GOOGLE) {
            return [];
          }

          return [...oauthLinksByProviderAccountId.entries()].map(([providerAccountId, link]) => ({
            userId: link.userId,
            provider,
            providerAccountId,
          }));
        },
        getByProviderAccount: async (provider: OAuthProvider, providerAccountId: string) => {
          if (provider !== OAuthProvider.GOOGLE) {
            return null;
          }

          const link = oauthLinksByProviderAccountId.get(providerAccountId);
          if (!link) {
            return null;
          }

          return {
            userId: link.userId,
            provider,
            providerAccountId,
          };
        },
      })
      .overrideProvider(UsersService)
      .useValue({
        getById: async (id: string) => usersById.get(id) ?? null,
      })
      .overrideProvider(AdminMonitoringService)
      .useValue({
        getFailureInventory: async () => ({
          from: "2025-01-01T00:00:00.000Z",
          to: "2025-01-02T00:00:00.000Z",
          items: [],
        }),
        getReconciliationDriftReport: async () => ({
          checkedUsers: 1,
          driftedUsers: 0,
          items: [],
          degradedDependencies: [],
        }),
      })
      .overrideProvider(YOUTUBE_PROVIDER_CLIENT)
      .useValue({
        listSubscriptionsForUser: async () => [
          {
            youtubeChannelId: "yt-channel-e2e",
            title: "Journey Channel",
            handle: "@journey",
            subscribedAt: new Date("2025-01-01T00:00:00.000Z"),
          },
        ],
        listRecentVideosForChannel: async () => [
          {
            youtubeVideoId: "yt-video-e2e-1",
            title: "Journey Video",
            description: "Journey video used by e2e test",
            thumbnailUrl: "https://cdn.example.com/yt-video-e2e-1.jpg",
            publishedAt: new Date("2025-01-05T00:00:00.000Z"),
            durationSeconds: 240,
            canonicalUrl: "https://youtube.com/watch?v=yt-video-e2e-1",
            isLive: false,
            isPremiere: false,
          },
        ],
      })
      .overrideProvider(YoutubeChannelsService)
      .useValue({
        listMonitoredChannelsForUser: async (user: AuthUser) => {
          const link = oauthLinksByProviderAccountId.get(user.providerAccountId);
          if (!link) {
            throw new UnauthorizedException("Authenticated user does not have a linked OAuth account");
          }

          const items = [];
          for (const channel of channelsByYoutubeId.values()) {
            const subscription = subscriptionsByUserAndChannel.get(`${link.userId}:${channel.id}`);
            if (!subscription) {
              continue;
            }

            items.push({
              id: channel.id,
              youtubeChannelId: channel.youtubeChannelId,
              title: channel.title,
              handle: channel.handle,
              isActive: subscription.subscriptionStatus === SubscriptionStatus.ACTIVE,
              lastSyncedAt: null,
              subscription: {
                status: subscription.subscriptionStatus === SubscriptionStatus.ACTIVE ? "active" : "paused",
                subscribedAt: null,
                lastSeenAt: new Date().toISOString(),
              },
            });
          }

          return items;
        },
        getMonitoredChannelForUser: async (user: AuthUser, youtubeChannelId: string) => {
          const link = oauthLinksByProviderAccountId.get(user.providerAccountId);
          const channel = channelsByYoutubeId.get(youtubeChannelId);
          if (!link || !channel) {
            throw new NotFoundException("Monitoring target not found");
          }

          const subscription = subscriptionsByUserAndChannel.get(`${link.userId}:${channel.id}`);
          if (!subscription) {
            throw new NotFoundException("Monitoring target not found");
          }

          return {
            id: channel.id,
            youtubeChannelId: channel.youtubeChannelId,
            title: channel.title,
            handle: channel.handle,
            isActive: subscription.subscriptionStatus === SubscriptionStatus.ACTIVE,
            lastSyncedAt: null,
            subscription: {
              status: subscription.subscriptionStatus === SubscriptionStatus.ACTIVE ? "active" : "paused",
              subscribedAt: null,
              lastSeenAt: new Date().toISOString(),
            },
          };
        },
        createMonitoringTargetForUser: async (
          user: AuthUser,
          input: { youtubeChannelId: string; title: string; handle?: string | null; isActive?: boolean },
        ) => {
          const link = oauthLinksByProviderAccountId.get(user.providerAccountId);
          if (!link) {
            throw new UnauthorizedException("Authenticated user does not have a linked OAuth account");
          }

          const existing = channelsByYoutubeId.get(input.youtubeChannelId);
          const channel =
            existing ??
            ({
              id: `channel-${channelsByYoutubeId.size + 1}`,
              youtubeChannelId: input.youtubeChannelId,
              title: input.title,
              handle: input.handle ?? null,
            } satisfies StoredChannel);

          channelsByYoutubeId.set(input.youtubeChannelId, {
            ...channel,
            title: input.title,
            handle: input.handle ?? null,
          });

          const key = `${link.userId}:${channel.id}`;
          const isActive = input.isActive ?? true;
          subscriptionsByUserAndChannel.set(key, {
            userId: link.userId,
            channelId: channel.id,
            subscriptionStatus: isActive ? SubscriptionStatus.ACTIVE : SubscriptionStatus.PAUSED,
          });

          return {
            id: channel.id,
            youtubeChannelId: input.youtubeChannelId,
            title: input.title,
            handle: input.handle ?? null,
            isActive,
            lastSyncedAt: null,
            subscription: {
              status: isActive ? "active" : "paused",
              subscribedAt: null,
              lastSeenAt: new Date().toISOString(),
            },
          };
        },
        updateMonitoringTargetForUser: async (
          user: AuthUser,
          youtubeChannelId: string,
          input: { title?: string; handle?: string | null },
        ) => {
          const link = oauthLinksByProviderAccountId.get(user.providerAccountId);
          const channel = channelsByYoutubeId.get(youtubeChannelId);
          if (!link || !channel) {
            throw new NotFoundException("Monitoring target not found");
          }

          const subscription = subscriptionsByUserAndChannel.get(`${link.userId}:${channel.id}`);
          if (!subscription) {
            throw new NotFoundException("Monitoring target not found");
          }

          const updated = {
            ...channel,
            ...(input.title !== undefined ? { title: input.title } : {}),
            ...(input.handle !== undefined ? { handle: input.handle } : {}),
          };
          channelsByYoutubeId.set(youtubeChannelId, updated);

          return {
            id: updated.id,
            youtubeChannelId: updated.youtubeChannelId,
            title: updated.title,
            handle: updated.handle,
            isActive: subscription.subscriptionStatus === SubscriptionStatus.ACTIVE,
            lastSyncedAt: null,
            subscription: {
              status: subscription.subscriptionStatus === SubscriptionStatus.ACTIVE ? "active" : "paused",
              subscribedAt: null,
              lastSeenAt: new Date().toISOString(),
            },
          };
        },
        setMonitoringActivationForUser: async (user: AuthUser, youtubeChannelId: string, isActive: boolean) => {
          const link = oauthLinksByProviderAccountId.get(user.providerAccountId);
          const channel = channelsByYoutubeId.get(youtubeChannelId);
          if (!link || !channel) {
            throw new NotFoundException("Monitoring target not found");
          }

          const key = `${link.userId}:${channel.id}`;
          const subscription = subscriptionsByUserAndChannel.get(key);
          if (!subscription) {
            throw new NotFoundException("Monitoring target not found");
          }

          subscriptionsByUserAndChannel.set(key, {
            ...subscription,
            subscriptionStatus: isActive ? SubscriptionStatus.ACTIVE : SubscriptionStatus.PAUSED,
          });

          return {
            id: channel.id,
            youtubeChannelId: channel.youtubeChannelId,
            title: channel.title,
            handle: channel.handle,
            isActive,
            lastSyncedAt: null,
            subscription: {
              status: isActive ? "active" : "paused",
              subscribedAt: null,
              lastSeenAt: new Date().toISOString(),
            },
          };
        },
        upsertByYoutubeChannelId: async (input: {
          youtubeChannelId: string;
          title: string;
          handle?: string | null;
        }) => {
          const existing = channelsByYoutubeId.get(input.youtubeChannelId);
          if (existing) {
            const updated = {
              ...existing,
              title: input.title,
              handle: input.handle ?? null,
            };
            channelsByYoutubeId.set(input.youtubeChannelId, updated);
            return updated;
          }

          const created: StoredChannel = {
            id: `channel-${channelsByYoutubeId.size + 1}`,
            youtubeChannelId: input.youtubeChannelId,
            title: input.title,
            handle: input.handle ?? null,
          };
          channelsByYoutubeId.set(input.youtubeChannelId, created);
          return created;
        },
      })
      .overrideProvider(YoutubeChannelSubscriptionsService)
      .useValue({
        upsertByUserAndChannel: async (input: {
          userId: string;
          channelId: string;
          subscriptionStatus: SubscriptionStatus;
        }) => {
          const key = `${input.userId}:${input.channelId}`;
          const record: StoredSubscription = {
            userId: input.userId,
            channelId: input.channelId,
            subscriptionStatus: input.subscriptionStatus,
          };
          subscriptionsByUserAndChannel.set(key, record);
          return {
            id: key,
            ...record,
          };
        },
      })
      .overrideProvider(YoutubeVideosService)
      .useValue({
        getByYoutubeVideoId: async (youtubeVideoId: string) => videosByYoutubeVideoId.get(youtubeVideoId) ?? null,
        upsertByYoutubeVideoId: async (input: {
          youtubeVideoId: string;
          channelId: string;
          title: string;
          description: string;
          thumbnailUrl: string;
          publishedAt: Date;
          canonicalUrl: string;
          analysisStatus?: VideoAnalysisStatus;
          processingLifecycleStatus?: ProcessingLifecycleStatus;
        }) => {
          const existing = videosByYoutubeVideoId.get(input.youtubeVideoId);
          const stored: StoredVideo = {
            id: existing?.id ?? `video-${videosByYoutubeVideoId.size + 1}`,
            youtubeVideoId: input.youtubeVideoId,
            channelId: input.channelId,
            title: input.title,
            description: input.description,
            thumbnailUrl: input.thumbnailUrl,
            publishedAt: input.publishedAt,
            canonicalUrl: input.canonicalUrl,
            analysisStatus: input.analysisStatus ?? VideoAnalysisStatus.PENDING,
            processingLifecycleStatus: input.processingLifecycleStatus ?? ProcessingLifecycleStatus.QUEUED,
            analysisSummary: existing?.analysisSummary ?? null,
            analysisTopicsJson: existing?.analysisTopicsJson ?? null,
            analysisClassificationJson: existing?.analysisClassificationJson ?? null,
            analysisRelevanceScore: existing?.analysisRelevanceScore ?? null,
            analysisSignalsJson: existing?.analysisSignalsJson ?? null,
            analysisError: existing?.analysisError ?? null,
            analyzedAt: existing?.analyzedAt ?? null,
          };
          videosByYoutubeVideoId.set(input.youtubeVideoId, stored);
          return stored;
        },
        listUserFeed: async (input: { userId: string }) => {
          const activeChannelIds = new Set<string>();
          for (const subscription of subscriptionsByUserAndChannel.values()) {
            if (subscription.userId === input.userId && subscription.subscriptionStatus === SubscriptionStatus.ACTIVE) {
              activeChannelIds.add(subscription.channelId);
            }
          }

          return [...videosByYoutubeVideoId.values()]
            .filter((video) => activeChannelIds.has(video.channelId))
            .sort((left, right) => right.publishedAt.getTime() - left.publishedAt.getTime())
            .map((video) => {
              const channel = [...channelsByYoutubeId.values()].find((candidate) => candidate.id === video.channelId);
              if (!channel) {
                throw new Error("Channel not found for video fixture");
              }
              return {
                ...video,
                channel,
              };
            });
        },
        getByIdScopedToUser: async (userId: string, videoId: string) => {
          const visible = await Promise.resolve(
            [...videosByYoutubeVideoId.values()].find((candidate) => candidate.id === videoId) ?? null,
          );
          if (!visible) {
            return null;
          }

          const subscription = [...subscriptionsByUserAndChannel.values()].find(
            (candidate) =>
              candidate.userId === userId &&
              candidate.channelId === visible.channelId &&
              candidate.subscriptionStatus === SubscriptionStatus.ACTIVE,
          );
          if (!subscription) {
            return null;
          }

          const channel = [...channelsByYoutubeId.values()].find((candidate) => candidate.id === visible.channelId);
          if (!channel) {
            return null;
          }

          return {
            ...visible,
            channel,
          };
        },
      })
      .compile();

    app = moduleRef.createNestApplication();
    const authController = moduleRef.get(AuthController, { strict: false });
    const authService = moduleRef.get(AuthService, { strict: false });
    Reflect.set(authController as object, "authService", authService);
    await app.init();
    api = request(app.getHttpServer());
  });

  afterEach(async () => {
    process.env.GOOGLE_OAUTH_CLIENT_ID = originalGoogleClientId;
    process.env.GOOGLE_OAUTH_CLIENT_SECRET = originalGoogleClientSecret;
    process.env.GOOGLE_OAUTH_REDIRECT_URI = originalGoogleRedirectUri;

    if (app) {
      await app.close();
    }
  });

  it("covers callback-authenticated session through sync->feed->detail analysis visibility", async () => {
    const callbackResponse = await api.get("/auth/google/callback").query({ code: "journey-code", state: "state-e2e" });

    expect(callbackResponse.status).toBe(200);
    expect(callbackResponse.body).toMatchObject({
      user: TEST_USER,
    });
    expect(typeof callbackResponse.body.accessToken).toBe("string");
    expect(callbackResponse.body).toHaveProperty("accessTokenExpiresAt");

    const accessToken = callbackResponse.body.accessToken as string;

    const meResponse = await api.get("/auth/me").set("Authorization", `Bearer ${accessToken}`);

    expect(meResponse.status).toBe(200);
    expect(meResponse.body).toEqual({
      user: TEST_USER,
    });

    const syncResponse = await api.post("/api/subscriptions/sync").set("Authorization", `Bearer ${accessToken}`);

    expect(syncResponse.status).toBe(200);
    expect(syncResponse.body).toMatchObject({
      outcome: "accepted",
      channelsDiscovered: 1,
      channelsUpserted: 1,
      subscriptionsUpserted: 1,
      ingest: {
        channelsProcessed: 1,
        videosUpserted: 1,
        videosNew: 1,
      },
      degradedDependencies: [],
    });
    expect(typeof syncResponse.body.correlationId).toBe("string");

    const repeatedSyncResponse = await api.post("/api/subscriptions/sync").set("Authorization", `Bearer ${accessToken}`);

    expect(repeatedSyncResponse.status).toBe(200);
    expect(repeatedSyncResponse.body.outcome).toBe("deferred");
    expect(repeatedSyncResponse.body.channelsDiscovered).toBe(0);
    expect(repeatedSyncResponse.body.channelsUpserted).toBe(0);
    expect(repeatedSyncResponse.body.subscriptionsUpserted).toBe(0);

    const baseVideo = videosByYoutubeVideoId.get("yt-video-e2e-1");
    if (!baseVideo) {
      throw new Error("Expected base video to exist after initial sync");
    }

    videosByYoutubeVideoId.set("yt-video-e2e-processing", {
      ...baseVideo,
      id: "video-2",
      youtubeVideoId: "yt-video-e2e-processing",
      title: "Processing Video",
      thumbnailUrl: "https://cdn.example.com/yt-video-e2e-processing.jpg",
      canonicalUrl: "https://youtube.com/watch?v=yt-video-e2e-processing",
      publishedAt: new Date("2025-01-04T00:00:00.000Z"),
      analysisStatus: VideoAnalysisStatus.PENDING,
      processingLifecycleStatus: ProcessingLifecycleStatus.PROCESSING,
    });

    videosByYoutubeVideoId.set("yt-video-e2e-failed", {
      ...baseVideo,
      id: "video-3",
      youtubeVideoId: "yt-video-e2e-failed",
      title: "Failed Video",
      thumbnailUrl: "https://cdn.example.com/yt-video-e2e-failed.jpg",
      canonicalUrl: "https://youtube.com/watch?v=yt-video-e2e-failed",
      publishedAt: new Date("2025-01-03T00:00:00.000Z"),
      analysisStatus: VideoAnalysisStatus.FAILED,
      processingLifecycleStatus: ProcessingLifecycleStatus.FAILED,
      analysisError: "processing pipeline failed",
    });

    videosByYoutubeVideoId.set("yt-video-e2e-legacy", {
      ...baseVideo,
      id: "video-4",
      youtubeVideoId: "yt-video-e2e-legacy",
      title: "Legacy Pending Video",
      thumbnailUrl: "https://cdn.example.com/yt-video-e2e-legacy.jpg",
      canonicalUrl: "https://youtube.com/watch?v=yt-video-e2e-legacy",
      publishedAt: new Date("2025-01-02T12:00:00.000Z"),
      analysisStatus: VideoAnalysisStatus.PENDING,
      processingLifecycleStatus: "LEGACY_PENDING" as unknown as ProcessingLifecycleStatus,
    });

    const feedResponse = await api.get("/api/feed").set("Authorization", `Bearer ${accessToken}`);

    expect(feedResponse.status).toBe(200);
    expect(feedResponse.body.items).toHaveLength(4);
    expect(feedResponse.body.items.map((item: { analysisStatus: string }) => item.analysisStatus)).toEqual([
      "queued",
      "processing",
      "failed",
      "queued",
    ]);
    expect(feedResponse.body.items[0]).toMatchObject({
      title: "Journey Video",
      analysisStatus: "queued",
      channel: { title: "Journey Channel" },
    });
    expect(feedResponse.text).not.toContain("accessTokenEncrypted");
    expect(feedResponse.text).not.toContain("refreshTokenEncrypted");

    const videoId = feedResponse.body.items[0].videoId as string;
    const detailResponse = await api.get(`/api/videos/${videoId}`).set("Authorization", `Bearer ${accessToken}`);

    expect(detailResponse.status).toBe(200);
    expect(detailResponse.body).toMatchObject({
      videoId,
      youtubeVideoId: "yt-video-e2e-1",
      title: "Journey Video",
      analysis: {
        status: "queued",
      },
    });

    const failedVideoId = feedResponse.body.items[2].videoId as string;
    const failedDetailResponse = await api.get(`/api/videos/${failedVideoId}`).set("Authorization", `Bearer ${accessToken}`);

    expect(failedDetailResponse.status).toBe(200);
    expect(failedDetailResponse.body).toMatchObject({
      videoId: failedVideoId,
      youtubeVideoId: "yt-video-e2e-failed",
      analysis: {
        status: "failed",
        error: "processing pipeline failed",
      },
    });
    expect(detailResponse.text).not.toContain("accessTokenEncrypted");
    expect(detailResponse.text).not.toContain("refreshTokenEncrypted");

    const legacyVideoId = feedResponse.body.items[3].videoId as string;
    const legacyDetailResponse = await api.get(`/api/videos/${legacyVideoId}`).set("Authorization", `Bearer ${accessToken}`);

    expect(legacyDetailResponse.status).toBe(200);
    expect(legacyDetailResponse.body).toMatchObject({
      videoId: legacyVideoId,
      youtubeVideoId: "yt-video-e2e-legacy",
      analysis: {
        status: "queued",
      },
    });
  });

  it("proves queued -> processing -> completed lifecycle transition with completion timestamp", async () => {
    const callbackResponse = await api.get("/auth/google/callback").query({ code: "lifecycle-code", state: "state-e2e" });
    const accessToken = callbackResponse.body.accessToken as string;

    const syncResponse = await api.post("/api/subscriptions/sync").set("Authorization", `Bearer ${accessToken}`);
    expect(syncResponse.status).toBe(200);

    const video = videosByYoutubeVideoId.get("yt-video-e2e-1");
    if (!video) {
      throw new Error("Expected base video to exist after sync");
    }

    let feedResponse = await api.get("/api/feed").set("Authorization", `Bearer ${accessToken}`);
    expect(feedResponse.status).toBe(200);
    expect(feedResponse.body.items[0]?.analysisStatus).toBe("queued");

    videosByYoutubeVideoId.set("yt-video-e2e-1", {
      ...video,
      analysisStatus: VideoAnalysisStatus.PENDING,
      processingLifecycleStatus: ProcessingLifecycleStatus.PROCESSING,
    });

    feedResponse = await api.get("/api/feed").set("Authorization", `Bearer ${accessToken}`);
    expect(feedResponse.status).toBe(200);
    expect(feedResponse.body.items[0]?.analysisStatus).toBe("processing");

    const completedAt = new Date("2025-01-05T00:30:00.000Z");
    videosByYoutubeVideoId.set("yt-video-e2e-1", {
      ...video,
      analysisStatus: VideoAnalysisStatus.COMPLETED,
      processingLifecycleStatus: ProcessingLifecycleStatus.COMPLETED,
      analyzedAt: completedAt,
      analysisSummary: "Lifecycle completed successfully",
    });

    feedResponse = await api.get("/api/feed").set("Authorization", `Bearer ${accessToken}`);
    expect(feedResponse.status).toBe(200);
    expect(feedResponse.body.items[0]?.analysisStatus).toBe("completed");

    const detailResponse = await api
      .get(`/api/videos/${feedResponse.body.items[0]?.videoId as string}`)
      .set("Authorization", `Bearer ${accessToken}`);

    expect(detailResponse.status).toBe(200);
    expect(detailResponse.body.analysis).toMatchObject({
      status: "completed",
      analyzedAt: "2025-01-05T00:30:00.000Z",
      summary: "Lifecycle completed successfully",
    });
  });

  it("covers monitoring create/update/activation and ownership/validation failures", async () => {
    const callbackResponse = await api.get("/auth/google/callback").query({ code: "monitoring-code", state: "state-e2e" });
    const userToken = callbackResponse.body.accessToken as string;

    const createResponse = await api.post("/api/channels/monitoring").set("Authorization", `Bearer ${userToken}`).send({
      youtubeChannelId: "yt-channel-manual",
      title: "Manual Target",
      handle: "@manual",
      isActive: true,
    });

    expect(createResponse.status).toBe(201);
    expect(createResponse.body).toMatchObject({
      youtubeChannelId: "yt-channel-manual",
      title: "Manual Target",
      isActive: true,
      subscription: {
        status: "active",
      },
    });

    const updateResponse = await api
      .patch("/api/channels/monitoring/yt-channel-manual")
      .set("Authorization", `Bearer ${userToken}`)
      .send({ title: "Manual Target Updated" });
    expect(updateResponse.status).toBe(200);
    expect(updateResponse.body).toMatchObject({
      youtubeChannelId: "yt-channel-manual",
      title: "Manual Target Updated",
    });

    const pauseResponse = await api
      .patch("/api/channels/monitoring/yt-channel-manual/activation")
      .set("Authorization", `Bearer ${userToken}`)
      .send({ isActive: false });
    expect(pauseResponse.status).toBe(200);
    expect(pauseResponse.body).toMatchObject({
      youtubeChannelId: "yt-channel-manual",
      isActive: false,
      subscription: {
        status: "paused",
      },
    });

    const unauthorizedOwnership = await api
      .patch("/api/channels/monitoring/yt-channel-manual/activation")
      .set("Authorization", "Bearer admin-static-token")
      .send({ isActive: true });
    expect(unauthorizedOwnership.status).toBe(404);
    expect(unauthorizedOwnership.body).toEqual({
      message: "Monitoring target not found",
      error: "Not Found",
      statusCode: 404,
    });

    const invalidActivation = await api
      .patch("/api/channels/monitoring/yt-channel-manual/activation")
      .set("Authorization", `Bearer ${userToken}`)
      .send({ isActive: "invalid" });
    expect(invalidActivation.status).toBe(400);
    expect(invalidActivation.body).toEqual({
      message: "isActive must be a boolean",
      error: "Bad Request",
      statusCode: 400,
    });
  });

  it("rejects unauthenticated monitoring mutations", async () => {
    const response = await api.post("/api/subscriptions/sync");

    expect(response.status).toBe(401);
    expect(response.body).toEqual({
      message: "Access token is required",
      error: "Unauthorized",
      statusCode: 401,
    });
  });

  it("enforces admin endpoint access controls", async () => {
    const callbackResponse = await api.get("/auth/google/callback").query({ code: "guard-code", state: "state-e2e" });
    const userToken = callbackResponse.body.accessToken as string;

    const unauthenticatedFailure = await api.get("/api/admin/failures");
    expect(unauthenticatedFailure.status).toBe(401);

    const userFailure = await api.get("/api/admin/failures").set("Authorization", `Bearer ${userToken}`);
    expect(userFailure.status).toBe(403);
    expect(userFailure.body).toEqual({
      message: "Admin access is required",
      error: "Forbidden",
      statusCode: 403,
    });

    const adminFailure = await api
      .get("/api/admin/failures?from=2025-01-01T00:00:00.000Z&to=2025-01-02T00:00:00.000Z&limit=10")
      .set("Authorization", "Bearer admin-static-token");
    expect(adminFailure.status).toBe(200);
    expect(adminFailure.body).toEqual({
      from: "2025-01-01T00:00:00.000Z",
      to: "2025-01-02T00:00:00.000Z",
      items: [],
    });

    const invalidAdminFailure = await api.get("/api/admin/failures?from=not-a-date").set("Authorization", "Bearer admin-static-token");
    expect(invalidAdminFailure.status).toBe(400);
    expect(invalidAdminFailure.body).toEqual({
      message: "from must be an ISO date",
      error: "Bad Request",
      statusCode: 400,
    });

    const adminReconciliation = await api.get("/api/admin/reconciliation").set("Authorization", "Bearer admin-static-token");
    expect(adminReconciliation.status).toBe(200);
    expect(adminReconciliation.body).toEqual({
      checkedUsers: 1,
      driftedUsers: 0,
      items: [],
      degradedDependencies: [],
    });
  });
});
