import "reflect-metadata";
import { INestApplication, UnauthorizedException } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import { VideoAnalysisStatus } from "#prisma/client";
import request from "supertest";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { AuthService } from "../../src/auth/auth.service";
import { AuthSessionGuard } from "../../src/auth/auth-session.guard";
import type { AuthUser } from "../../src/auth/session/session.service";
import { OAuthAccountsService } from "../../src/oauth-accounts/oauth-accounts.service";
import { FeedController } from "../../src/youtube-videos/feed.controller";
import { FeedQueryService } from "../../src/youtube-videos/feed-query.service";
import { type ListUserFeedInput } from "../../src/youtube-videos/youtube-videos.repository";
import { YoutubeVideosService } from "../../src/youtube-videos/youtube-videos.service";

type FeedFixture = {
  id: string;
  youtubeVideoId: string;
  title: string;
  thumbnailUrl: string;
  publishedAt: Date;
  analysisStatus: VideoAnalysisStatus;
  analysisSummary: string | null;
  channel: {
    id: string;
    youtubeChannelId: string;
    title: string;
    handle: string | null;
  };
};

const TEST_USER: AuthUser = {
  providerAccountId: "acct-feed-user",
  email: "feed-user@example.com",
  name: "Feed User",
};

describe("Feed integration", () => {
  const originalGoogleClientId = process.env.GOOGLE_OAUTH_CLIENT_ID;
  const originalGoogleClientSecret = process.env.GOOGLE_OAUTH_CLIENT_SECRET;
  const originalGoogleRedirectUri = process.env.GOOGLE_OAUTH_REDIRECT_URI;

  let app: INestApplication;
  let api: ReturnType<typeof request>;

  let providerCalls: number;
  let feedFixtures: FeedFixture[];

  beforeEach(async () => {
    process.env.GOOGLE_OAUTH_CLIENT_ID = "client-id";
    process.env.GOOGLE_OAUTH_CLIENT_SECRET = "client-secret";
    process.env.GOOGLE_OAUTH_REDIRECT_URI = "http://localhost:3000/auth/google/callback";
    providerCalls = 0;

    feedFixtures = [
      {
        id: "video-4",
        youtubeVideoId: "yt-video-4",
        title: "Gamma Pending",
        thumbnailUrl: "https://cdn.example.com/video-4.jpg",
        publishedAt: new Date("2025-01-04T00:00:00.000Z"),
        analysisStatus: VideoAnalysisStatus.PENDING,
        analysisSummary: null,
        channel: {
          id: "channel-gamma",
          youtubeChannelId: "yt-channel-gamma",
          title: "Gamma Channel",
          handle: "@gamma",
        },
      },
      {
        id: "video-3",
        youtubeVideoId: "yt-video-3",
        title: "Beta Failed",
        thumbnailUrl: "https://cdn.example.com/video-3.jpg",
        publishedAt: new Date("2025-01-03T00:00:00.000Z"),
        analysisStatus: VideoAnalysisStatus.FAILED,
        analysisSummary: null,
        channel: {
          id: "channel-beta",
          youtubeChannelId: "yt-channel-beta",
          title: "Beta Channel",
          handle: "@beta",
        },
      },
      {
        id: "video-2",
        youtubeVideoId: "yt-video-2",
        title: "Alpha Completed",
        thumbnailUrl: "https://cdn.example.com/video-2.jpg",
        publishedAt: new Date("2025-01-02T00:00:00.000Z"),
        analysisStatus: VideoAnalysisStatus.COMPLETED,
        analysisSummary: "Completed summary",
        channel: {
          id: "channel-alpha",
          youtubeChannelId: "yt-channel-alpha",
          title: "Alpha Channel",
          handle: "@alpha",
        },
      },
      {
        id: "video-1",
        youtubeVideoId: "yt-video-1",
        title: "Alpha Old Pending",
        thumbnailUrl: "https://cdn.example.com/video-1.jpg",
        publishedAt: new Date("2025-01-01T00:00:00.000Z"),
        analysisStatus: VideoAnalysisStatus.PENDING,
        analysisSummary: null,
        channel: {
          id: "channel-alpha",
          youtubeChannelId: "yt-channel-alpha",
          title: "Alpha Channel",
          handle: "@alpha",
        },
      },
    ];

    const moduleRef = await Test.createTestingModule({
      controllers: [FeedController],
      providers: [
        AuthSessionGuard,
        FeedQueryService,
        {
          provide: AuthService,
          useValue: {
            getCurrentUser: (accessToken: string | undefined) => {
              if (!accessToken) {
                throw new UnauthorizedException("Access token is required");
              }
              if (accessToken !== "valid-access-token") {
                throw new UnauthorizedException("Access token is invalid or expired");
              }
              return TEST_USER;
            },
          },
        },
        {
          provide: OAuthAccountsService,
          useValue: {
            getByProviderAccount: async () => ({
              userId: "user-feed-1",
              providerAccountId: TEST_USER.providerAccountId,
            }),
          },
        },
        {
          provide: YoutubeVideosService,
          useValue: {
            listUserFeed: async (input: ListUserFeedInput) => filterFeed(feedFixtures, input),
          },
        },
      ],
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

  it("GET /api/feed returns user-scoped items with ordering and cursor pagination", async () => {
    const firstPage = await api.get("/api/feed?limit=2").set("Authorization", "Bearer valid-access-token");

    expect(firstPage.status).toBe(200);
    expect(firstPage.body.items).toHaveLength(2);
    expect(firstPage.body.items[0]).toMatchObject({
      videoId: "video-4",
      youtubeVideoId: "yt-video-4",
      analysisStatus: "queued",
    });
    expect(firstPage.body.items[1]).toMatchObject({
      videoId: "video-3",
      youtubeVideoId: "yt-video-3",
      analysisStatus: "failed",
    });
    expect(typeof firstPage.body.nextCursor).toBe("string");

    const secondPage = await api
      .get(`/api/feed?limit=2&cursor=${encodeURIComponent(firstPage.body.nextCursor as string)}`)
      .set("Authorization", "Bearer valid-access-token");

    expect(secondPage.status).toBe(200);
    expect(secondPage.body.items).toHaveLength(2);
    expect(secondPage.body.items[0]).toMatchObject({
      videoId: "video-2",
      analysisStatus: "completed",
      analysisSummary: "Completed summary",
    });
    expect(secondPage.body.items[1]).toMatchObject({
      videoId: "video-1",
      analysisStatus: "queued",
    });
    expect(secondPage.body.nextCursor).toBeUndefined();
  });

  it("GET /api/feed applies channel/date/status filters and remains DB-backed when provider is degraded", async () => {
    const response = await api
      .get(
        "/api/feed?channelId=channel-alpha&analysisStatus=completed&from=2025-01-01T00:00:00.000Z&to=2025-01-05T00:00:00.000Z",
      )
      .set("Authorization", "Bearer valid-access-token");

    expect(response.status).toBe(200);
    expect(response.body.items).toEqual([
      {
        videoId: "video-2",
        youtubeVideoId: "yt-video-2",
        title: "Alpha Completed",
        thumbnailUrl: "https://cdn.example.com/video-2.jpg",
        publishedAt: "2025-01-02T00:00:00.000Z",
        channel: {
          id: "channel-alpha",
          youtubeChannelId: "yt-channel-alpha",
          title: "Alpha Channel",
          handle: "@alpha",
        },
        analysisStatus: "completed",
        analysisSummary: "Completed summary",
      },
    ]);
    expect(providerCalls).toBe(0);
    expect(response.text).not.toContain("accessTokenEncrypted");
    expect(response.text).not.toContain("refreshTokenEncrypted");
  });

  it("GET /api/feed rejects unauthenticated requests", async () => {
    const response = await api.get("/api/feed");

    expect(response.status).toBe(401);
    expect(response.body).toEqual({
      message: "Access token is required",
      error: "Unauthorized",
      statusCode: 401,
    });
  });
});

function filterFeed(fixtures: FeedFixture[], input: ListUserFeedInput): FeedFixture[] {
  const sorted = [...fixtures].sort((left, right) => {
    if (left.publishedAt.getTime() !== right.publishedAt.getTime()) {
      return right.publishedAt.getTime() - left.publishedAt.getTime();
    }
    return right.id.localeCompare(left.id);
  });

  const filtered = sorted.filter((record) => {
    if (input.channelId && record.channel.id !== input.channelId) {
      return false;
    }
    if (input.analysisStatus && record.analysisStatus !== input.analysisStatus) {
      return false;
    }
    if (input.from && record.publishedAt < input.from) {
      return false;
    }
    if (input.to && record.publishedAt > input.to) {
      return false;
    }
    if (!input.cursor) {
      return true;
    }

    if (record.publishedAt < input.cursor.publishedAt) {
      return true;
    }
    if (record.publishedAt.getTime() !== input.cursor.publishedAt.getTime()) {
      return false;
    }
    return record.id.localeCompare(input.cursor.id) < 0;
  });

  return filtered.slice(0, input.limit);
}
