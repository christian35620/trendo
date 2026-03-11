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
import { VideoDetailService } from "../../src/youtube-videos/video-detail.service";
import { VideosController } from "../../src/youtube-videos/videos.controller";
import { YoutubeVideosService } from "../../src/youtube-videos/youtube-videos.service";

type DetailFixture = {
  id: string;
  youtubeVideoId: string;
  title: string;
  description: string;
  canonicalUrl: string;
  publishedAt: Date;
  analysisStatus: VideoAnalysisStatus;
  analysisSummary: string | null;
  analysisTopicsJson: unknown;
  analysisClassificationJson: unknown;
  analysisRelevanceScore: number | null;
  analysisSignalsJson: unknown;
  analysisError: string | null;
  analyzedAt: Date | null;
  channel: {
    id: string;
    youtubeChannelId: string;
    title: string;
    handle: string | null;
  };
};

const TEST_USER: AuthUser = {
  providerAccountId: "acct-detail-user",
  email: "detail-user@example.com",
  name: "Detail User",
};

describe("Video detail integration", () => {
  const originalGoogleClientId = process.env.GOOGLE_OAUTH_CLIENT_ID;
  const originalGoogleClientSecret = process.env.GOOGLE_OAUTH_CLIENT_SECRET;
  const originalGoogleRedirectUri = process.env.GOOGLE_OAUTH_REDIRECT_URI;

  let app: INestApplication;
  let api: ReturnType<typeof request>;

  let scopedVideosByUserId: Map<string, DetailFixture>;

  beforeEach(async () => {
    process.env.GOOGLE_OAUTH_CLIENT_ID = "client-id";
    process.env.GOOGLE_OAUTH_CLIENT_SECRET = "client-secret";
    process.env.GOOGLE_OAUTH_REDIRECT_URI = "http://localhost:3000/auth/google/callback";

    scopedVideosByUserId = new Map<string, DetailFixture>([
      [
        "video-visible",
        {
          id: "video-visible",
          youtubeVideoId: "yt-video-visible",
          title: "Scoped Video",
          description: "Visible to authenticated user",
          canonicalUrl: "https://youtube.com/watch?v=yt-video-visible",
          publishedAt: new Date("2025-01-02T00:00:00.000Z"),
          analysisStatus: VideoAnalysisStatus.COMPLETED,
          analysisSummary: "Summary text",
          analysisTopicsJson: [{ topic: "ai" }],
          analysisClassificationJson: { category: "education" },
          analysisRelevanceScore: 0.82,
          analysisSignalsJson: { mentions: 8 },
          analysisError: null,
          analyzedAt: new Date("2025-01-03T00:00:00.000Z"),
          channel: {
            id: "channel-visible",
            youtubeChannelId: "yt-channel-visible",
            title: "Visible Channel",
            handle: "@visible",
          },
        },
      ],
    ]);

    const moduleRef = await Test.createTestingModule({
      controllers: [VideosController],
      providers: [
        AuthSessionGuard,
        VideoDetailService,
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
              userId: "user-detail-1",
              providerAccountId: TEST_USER.providerAccountId,
            }),
          },
        },
        {
          provide: YoutubeVideosService,
          useValue: {
            getByIdScopedToUser: async (userId: string, videoId: string) => {
              if (userId !== "user-detail-1") {
                return null;
              }
              return scopedVideosByUserId.get(videoId) ?? null;
            },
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

  it("GET /api/videos/:videoId returns persisted detail for authorized scope", async () => {
    const response = await api
      .get("/api/videos/video-visible")
      .set("Authorization", "Bearer valid-access-token");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      videoId: "video-visible",
      youtubeVideoId: "yt-video-visible",
      title: "Scoped Video",
      description: "Visible to authenticated user",
      canonicalUrl: "https://youtube.com/watch?v=yt-video-visible",
      publishedAt: "2025-01-02T00:00:00.000Z",
      channel: {
        id: "channel-visible",
        youtubeChannelId: "yt-channel-visible",
        title: "Visible Channel",
        handle: "@visible",
      },
      analysis: {
        status: "completed",
        summary: "Summary text",
        topics: [{ topic: "ai" }],
        classification: { category: "education" },
        relevanceScore: 0.82,
        signals: { mentions: 8 },
        error: null,
        analyzedAt: "2025-01-03T00:00:00.000Z",
      },
    });
    expect(response.text).not.toContain("accessTokenEncrypted");
    expect(response.text).not.toContain("refreshTokenEncrypted");
  });

  it("GET /api/videos/:videoId returns not found for out-of-scope videos without metadata leakage", async () => {
    const response = await api
      .get("/api/videos/video-hidden")
      .set("Authorization", "Bearer valid-access-token");

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      message: "Video not found",
      error: "Not Found",
      statusCode: 404,
    });
    expect(response.text).not.toContain("Scoped Video");
    expect(response.text).not.toContain("yt-video-visible");
  });

  it("GET /api/videos/:videoId rejects unauthenticated requests", async () => {
    const response = await api.get("/api/videos/video-visible");

    expect(response.status).toBe(401);
    expect(response.body).toEqual({
      message: "Access token is required",
      error: "Unauthorized",
      statusCode: 401,
    });
  });
});
