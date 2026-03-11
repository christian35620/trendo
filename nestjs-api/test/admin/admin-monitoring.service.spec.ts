import { OAuthProvider, ProcessingLifecycleStatus, SubscriptionStatus } from "#prisma/client";
import { describe, expect, it, vi } from "vitest";
import { AdminMonitoringService } from "../../src/admin/admin-monitoring.service";

describe("AdminMonitoringService", () => {
  it("returns failure inventory with lifecycle mapping and latest failed job metadata", async () => {
    const service = new AdminMonitoringService(
      {
        listFailureInventory: vi.fn(async () => [
          {
            videoId: "video-1",
            youtubeVideoId: "yt-video-1",
            channelId: "channel-1",
            channelTitle: "Channel One",
            lifecycleStatus: ProcessingLifecycleStatus.FAILED,
            analysisError: null,
            updatedAt: new Date("2025-01-05T12:00:00.000Z"),
            latestFailedJob: {
              jobId: "job-1",
              jobType: "video_analysis" as const,
              error: "analysis timed out",
              finishedAt: new Date("2025-01-05T12:01:00.000Z"),
            },
          },
        ]),
      } as never,
      {
        getByProvider: vi.fn(),
      } as never,
      {
        getByUserWithChannel: vi.fn(),
      } as never,
      {
        listSubscriptionsForUser: vi.fn(),
      } as never,
    );

    const response = await service.getFailureInventory({
      from: new Date("2025-01-05T00:00:00.000Z"),
      to: new Date("2025-01-06T00:00:00.000Z"),
      limit: 10,
    });

    expect(response).toEqual({
      from: "2025-01-05T00:00:00.000Z",
      to: "2025-01-06T00:00:00.000Z",
      items: [
        {
          videoId: "video-1",
          youtubeVideoId: "yt-video-1",
          channelId: "channel-1",
          channelTitle: "Channel One",
          lifecycleStatus: "failed",
          failureReason: "analysis timed out",
          failedAt: "2025-01-05T12:00:00.000Z",
          latestFailedJob: {
            jobId: "job-1",
            jobType: "video_analysis",
            error: "analysis timed out",
            finishedAt: "2025-01-05T12:01:00.000Z",
          },
        },
      ],
    });
  });

  it("reports reconciliation drift and degraded dependencies from provider failures", async () => {
    const listSubscriptionsForUser = vi
      .fn()
      .mockResolvedValueOnce([
        {
          youtubeChannelId: "yt-present-provider",
          title: "Provider Channel",
          handle: "@provider",
          subscribedAt: new Date("2025-01-01T00:00:00.000Z"),
        },
      ])
      .mockRejectedValueOnce(new Error("provider unavailable"));

    const service = new AdminMonitoringService(
      {
        listFailureInventory: vi.fn(),
      } as never,
      {
        getByProvider: vi.fn(async (provider: OAuthProvider) => {
          if (provider !== OAuthProvider.GOOGLE) {
            return [];
          }

          return [
            {
              userId: "user-1",
              provider,
              providerAccountId: "acct-1",
            },
            {
              userId: "user-2",
              provider,
              providerAccountId: "acct-2",
            },
          ];
        }),
      } as never,
      {
        getByUserWithChannel: vi
          .fn()
          .mockResolvedValueOnce([
            {
              userId: "user-1",
              channelId: "channel-1",
              subscriptionStatus: SubscriptionStatus.ACTIVE,
              channel: { youtubeChannelId: "yt-only-db" },
            },
          ])
          .mockResolvedValueOnce([
            {
              userId: "user-2",
              channelId: "channel-2",
              subscriptionStatus: SubscriptionStatus.ACTIVE,
              channel: { youtubeChannelId: "yt-user-2" },
            },
          ]),
      } as never,
      {
        listSubscriptionsForUser,
      } as never,
    );

    const report = await service.getReconciliationDriftReport();

    expect(report.checkedUsers).toBe(2);
    expect(report.driftedUsers).toBe(1);
    expect(report.items).toEqual([
      {
        userId: "user-1",
        providerAccountId: "acct-1",
        youtubeChannelId: "yt-present-provider",
        driftType: "missing_in_db",
      },
      {
        userId: "user-1",
        providerAccountId: "acct-1",
        youtubeChannelId: "yt-only-db",
        driftType: "stale_in_db",
      },
    ]);
    expect(report.degradedDependencies).toEqual(["youtube"]);
    expect(listSubscriptionsForUser).toHaveBeenCalledTimes(2);
  });
});
