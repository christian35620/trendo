import "reflect-metadata";
import { INestApplication, UnauthorizedException } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import { OAuthProvider } from "#prisma/client";
import request from "supertest";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { AppModule } from "../../src/app.module";
import { AuthService } from "../../src/auth/auth.service";
import type { AuthUser } from "../../src/auth/session/session.service";
import { OAuthAccountsService } from "../../src/oauth-accounts/oauth-accounts.service";
import { PrismaService } from "../../src/prisma/prisma.service";
import { YOUTUBE_PROVIDER_CLIENT } from "../../src/providers/youtube-provider.client";
import { YoutubeChannelSubscriptionsService } from "../../src/youtube-channel-subscriptions/youtube-channel-subscriptions.service";
import { YoutubeChannelsService } from "../../src/youtube-channels/youtube-channels.service";
import { YoutubeVideosService } from "../../src/youtube-videos/youtube-videos.service";

type InMemoryChannel = {
  id: string;
  youtubeChannelId: string;
  title: string;
  handle: string | null;
};

type InMemoryVideo = {
  youtubeVideoId: string;
  channelId: string;
};

const TEST_USER: AuthUser = {
  providerAccountId: "acct-sync-user",
  email: "sync-user@example.com",
  name: "Sync User",
};

describe("Subscriptions sync integration", () => {
  const originalGoogleClientId = process.env.GOOGLE_OAUTH_CLIENT_ID;
  const originalGoogleClientSecret = process.env.GOOGLE_OAUTH_CLIENT_SECRET;
  const originalGoogleRedirectUri = process.env.GOOGLE_OAUTH_REDIRECT_URI;

  let app: INestApplication;
  let api: ReturnType<typeof request>;

  let channelsByYoutubeId: Map<string, InMemoryChannel>;
  let subscriptionsByUserAndChannel: Set<string>;
  let videosByYoutubeVideoId: Map<string, InMemoryVideo>;
  let channelSequence: number;

  let channelUpsertCalls: number;
  let subscriptionUpsertCalls: number;
  let videoUpsertCalls: number;
  let providerSubscriptionCalls: number;
  let providerVideoCalls: number;

  beforeEach(async () => {
    process.env.GOOGLE_OAUTH_CLIENT_ID = "client-id";
    process.env.GOOGLE_OAUTH_CLIENT_SECRET = "client-secret";
    process.env.GOOGLE_OAUTH_REDIRECT_URI = "http://localhost:3000/auth/google/callback";

    channelsByYoutubeId = new Map<string, InMemoryChannel>();
    subscriptionsByUserAndChannel = new Set<string>();
    videosByYoutubeVideoId = new Map<string, InMemoryVideo>();
    channelSequence = 0;
    channelUpsertCalls = 0;
    subscriptionUpsertCalls = 0;
    videoUpsertCalls = 0;
    providerSubscriptionCalls = 0;
    providerVideoCalls = 0;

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
        getCurrentUser: (accessToken: string | undefined) => {
          if (!accessToken) {
            throw new UnauthorizedException("Access token is required");
          }
          if (accessToken !== "valid-access-token") {
            throw new UnauthorizedException("Access token is invalid or expired");
          }
          return TEST_USER;
        },
      })
      .overrideProvider(OAuthAccountsService)
      .useValue({
        getByProviderAccount: async (provider: OAuthProvider, providerAccountId: string) => {
          if (provider !== OAuthProvider.GOOGLE || providerAccountId !== TEST_USER.providerAccountId) {
            return null;
          }

          return {
            userId: "user-sync-1",
            provider,
            providerAccountId,
          };
        },
      })
      .overrideProvider(YOUTUBE_PROVIDER_CLIENT)
      .useValue({
        listSubscriptionsForUser: async () => {
          providerSubscriptionCalls += 1;
          return [
            {
              youtubeChannelId: "yt-channel-alpha",
              title: "Alpha Channel",
              handle: "@alpha",
              subscribedAt: new Date("2025-01-01T00:00:00.000Z"),
            },
            {
              youtubeChannelId: "yt-channel-beta",
              title: "Beta Channel",
              handle: "@beta",
              subscribedAt: new Date("2025-01-02T00:00:00.000Z"),
            },
          ];
        },
        listRecentVideosForChannel: async (_user: AuthUser, youtubeChannelId: string) => {
          providerVideoCalls += 1;
          return [
            {
              youtubeVideoId: `${youtubeChannelId}-video-1`,
              title: `Video from ${youtubeChannelId}`,
              description: "Thin-slice integration test video",
              thumbnailUrl: `https://cdn.example.com/${youtubeChannelId}.jpg`,
              publishedAt: new Date("2025-01-03T00:00:00.000Z"),
              durationSeconds: 180,
              canonicalUrl: `https://youtube.com/watch?v=${youtubeChannelId}-video-1`,
              isLive: false,
              isPremiere: false,
            },
          ];
        },
      })
      .overrideProvider(YoutubeChannelsService)
      .useValue({
        upsertByYoutubeChannelId: async (input: {
          youtubeChannelId: string;
          title: string;
          handle?: string | null;
        }) => {
          channelUpsertCalls += 1;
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

          channelSequence += 1;
          const created: InMemoryChannel = {
            id: `channel-${channelSequence}`,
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
        upsertByUserAndChannel: async (input: { userId: string; channelId: string }) => {
          subscriptionUpsertCalls += 1;
          const key = `${input.userId}:${input.channelId}`;
          subscriptionsByUserAndChannel.add(key);
          return {
            id: key,
            userId: input.userId,
            channelId: input.channelId,
          };
        },
      })
      .overrideProvider(YoutubeVideosService)
      .useValue({
        getByYoutubeVideoId: async (youtubeVideoId: string) => videosByYoutubeVideoId.get(youtubeVideoId) ?? null,
        upsertByYoutubeVideoId: async (input: { youtubeVideoId: string; channelId: string }) => {
          videoUpsertCalls += 1;
          const stored: InMemoryVideo = {
            youtubeVideoId: input.youtubeVideoId,
            channelId: input.channelId,
          };
          videosByYoutubeVideoId.set(input.youtubeVideoId, stored);
          return {
            id: input.youtubeVideoId,
            ...stored,
          };
        },
      })
      .compile();

    app = moduleRef.createNestApplication();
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

  it("POST /api/subscriptions/sync returns sync+ingest summary for authenticated requests", async () => {
    const response = await api.post("/api/subscriptions/sync").set("Authorization", "Bearer valid-access-token");

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({
      outcome: "accepted",
      channelsDiscovered: 2,
      channelsUpserted: 2,
      subscriptionsUpserted: 2,
      ingest: {
        channelsProcessed: 2,
        videosUpserted: 2,
        videosNew: 2,
      },
      degradedDependencies: [],
    });
    expect(typeof response.body.syncedAt).toBe("string");
    expect(typeof response.body.correlationId).toBe("string");
    expect(Number.isNaN(new Date(response.body.syncedAt).getTime())).toBe(false);

    expect(channelsByYoutubeId.size).toBe(2);
    expect(subscriptionsByUserAndChannel.size).toBe(2);
    expect(videosByYoutubeVideoId.size).toBe(2);

    expect(response.text).not.toContain("accessTokenEncrypted");
    expect(response.text).not.toContain("refreshTokenEncrypted");
    expect(response.text).not.toContain("refresh_token");
  });

  it("POST /api/subscriptions/sync is idempotent for repeated sync requests", async () => {
    const firstResponse = await api.post("/api/subscriptions/sync").set("Authorization", "Bearer valid-access-token");
    const secondResponse = await api.post("/api/subscriptions/sync").set("Authorization", "Bearer valid-access-token");

    expect(firstResponse.status).toBe(200);
    expect(secondResponse.status).toBe(200);
    expect(firstResponse.body.outcome).toBe("accepted");
    expect(secondResponse.body.outcome).toBe("deferred");
    expect(firstResponse.body.ingest.videosNew).toBe(2);
    expect(secondResponse.body.ingest.videosNew).toBe(0);
    expect(channelsByYoutubeId.size).toBe(2);
    expect(subscriptionsByUserAndChannel.size).toBe(2);
    expect(videosByYoutubeVideoId.size).toBe(2);
    expect(providerSubscriptionCalls).toBe(1);
    expect(providerVideoCalls).toBe(2);
  });

  it("POST /api/subscriptions/sync rejects unauthenticated requests without mutations", async () => {
    const response = await api.post("/api/subscriptions/sync");

    expect(response.status).toBe(401);
    expect(response.body).toEqual({
      message: "Access token is required",
      error: "Unauthorized",
      statusCode: 401,
    });

    expect(channelsByYoutubeId.size).toBe(0);
    expect(subscriptionsByUserAndChannel.size).toBe(0);
    expect(videosByYoutubeVideoId.size).toBe(0);
    expect(channelUpsertCalls).toBe(0);
    expect(subscriptionUpsertCalls).toBe(0);
    expect(videoUpsertCalls).toBe(0);
    expect(providerSubscriptionCalls).toBe(0);
    expect(providerVideoCalls).toBe(0);
  });
});
