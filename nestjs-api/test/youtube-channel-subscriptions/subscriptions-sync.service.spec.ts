import { OAuthProvider, SubscriptionStatus } from "#prisma/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { AuthUser } from "../../src/auth/session/session.service";
import type { DegradedDependency } from "../../src/contracts/api.contracts";
import type { ProviderSubscription } from "../../src/providers/youtube-provider.client";
import { SubscriptionsSyncService } from "../../src/youtube-channel-subscriptions/subscriptions-sync.service";

const TEST_USER: AuthUser = {
  providerAccountId: "provider-account-1",
  email: "sync@example.com",
  name: "Sync User",
};

const TEST_PROVIDER_SUBSCRIPTIONS: ProviderSubscription[] = [
  {
    youtubeChannelId: "yt-channel-alpha",
    title: "Alpha Channel",
    handle: "@alpha",
    subscribedAt: new Date("2025-01-01T00:00:00.000Z"),
  },
];

type ServiceDependencies = {
  oauthAccountsService: { getByProviderAccount: ReturnType<typeof vi.fn> };
  youtubeProviderClient: { listSubscriptionsForUser: ReturnType<typeof vi.fn> };
  youtubeChannelsService: { upsertByYoutubeChannelId: ReturnType<typeof vi.fn> };
  youtubeChannelSubscriptionsService: { upsertByUserAndChannel: ReturnType<typeof vi.fn> };
  videoIngestService: { ingestRecentForChannels: ReturnType<typeof vi.fn> };
};

function createService(overrides?: Partial<ServiceDependencies>) {
  const deps: ServiceDependencies = {
    oauthAccountsService: {
      getByProviderAccount: vi.fn(async () => ({
        userId: "user-1",
        provider: OAuthProvider.GOOGLE,
        providerAccountId: TEST_USER.providerAccountId,
      })),
    },
    youtubeProviderClient: {
      listSubscriptionsForUser: vi.fn(async () => TEST_PROVIDER_SUBSCRIPTIONS),
    },
    youtubeChannelsService: {
      upsertByYoutubeChannelId: vi.fn(async (input: { youtubeChannelId: string; title: string; handle: string | null }) => ({
        id: `channel-${input.youtubeChannelId}`,
        youtubeChannelId: input.youtubeChannelId,
        title: input.title,
        handle: input.handle,
      })),
    },
    youtubeChannelSubscriptionsService: {
      upsertByUserAndChannel: vi.fn(async (input: { userId: string; channelId: string }) => ({
        id: `${input.userId}:${input.channelId}`,
        userId: input.userId,
        channelId: input.channelId,
        subscriptionStatus: SubscriptionStatus.ACTIVE,
      })),
    },
    videoIngestService: {
      ingestRecentForChannels: vi.fn(async () => ({
        channelsProcessed: 1,
        videosUpserted: 2,
        videosNew: 2,
        degradedDependencies: [] as DegradedDependency[],
      })),
    },
  };

  const merged: ServiceDependencies = {
    ...deps,
    ...overrides,
  };

  const service = new SubscriptionsSyncService(
    merged.youtubeProviderClient as never,
    merged.oauthAccountsService as never,
    merged.youtubeChannelsService as never,
    merged.youtubeChannelSubscriptionsService as never,
    merged.videoIngestService as never,
  );

  return {
    service,
    deps: merged,
  };
}

describe("SubscriptionsSyncService", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("returns accepted outcome for first sync trigger", async () => {
    const { service, deps } = createService();

    const response = await service.syncForUser(TEST_USER);

    expect(response.outcome).toBe("accepted");
    expect(response.channelsDiscovered).toBe(1);
    expect(response.channelsUpserted).toBe(1);
    expect(response.subscriptionsUpserted).toBe(1);
    expect(response.ingest).toEqual({
      channelsProcessed: 1,
      videosUpserted: 2,
      videosNew: 2,
    });
    expect(typeof response.correlationId).toBe("string");
    expect(deps.youtubeProviderClient.listSubscriptionsForUser).toHaveBeenCalledTimes(1);
  });

  it("returns deferred outcome during defer window without provider work", async () => {
    const dateNowSpy = vi.spyOn(Date, "now");
    let nowCall = 0;
    dateNowSpy.mockImplementation(() => {
      nowCall += 1;
      if (nowCall === 1) {
        return 1_000;
      }
      if (nowCall === 2) {
        return 1_010;
      }
      return 1_020;
    });

    const { service, deps } = createService();

    const firstResponse = await service.syncForUser(TEST_USER);
    const secondResponse = await service.syncForUser(TEST_USER);

    expect(firstResponse.outcome).toBe("accepted");
    expect(secondResponse.outcome).toBe("deferred");
    expect(secondResponse.channelsDiscovered).toBe(0);
    expect(secondResponse.ingest).toEqual({
      channelsProcessed: 0,
      videosUpserted: 0,
      videosNew: 0,
    });
    expect(deps.youtubeProviderClient.listSubscriptionsForUser).toHaveBeenCalledTimes(1);
  });

  it("returns deduplicated for concurrent duplicate sync trigger", async () => {
    let releaseSubscriptions: (value: ProviderSubscription[]) => void = () => undefined;
    const subscriptionsPromise = new Promise<ProviderSubscription[]>((resolve) => {
      releaseSubscriptions = resolve;
    });

    const { service, deps } = createService({
      youtubeProviderClient: {
        listSubscriptionsForUser: vi.fn(async () => await subscriptionsPromise),
      },
    });

    const firstSyncPromise = service.syncForUser(TEST_USER);
    const secondSyncPromise = service.syncForUser(TEST_USER);

    releaseSubscriptions(TEST_PROVIDER_SUBSCRIPTIONS);

    const [firstResponse, secondResponse] = await Promise.all([firstSyncPromise, secondSyncPromise]);

    expect(firstResponse.outcome).toBe("accepted");
    expect(secondResponse.outcome).toBe("deduplicated");
    expect(deps.youtubeProviderClient.listSubscriptionsForUser).toHaveBeenCalledTimes(1);
  });

  it("maps degraded dependencies from provider and ingest outcomes", async () => {
    const { service } = createService({
      youtubeProviderClient: {
        listSubscriptionsForUser: vi.fn(async () => {
          throw new Error("provider unavailable");
        }),
      },
      videoIngestService: {
        ingestRecentForChannels: vi.fn(async () => ({
          channelsProcessed: 0,
          videosUpserted: 0,
          videosNew: 0,
          degradedDependencies: ["python"] as DegradedDependency[],
        })),
      },
    });

    const response = await service.syncForUser(TEST_USER);

    expect(response.outcome).toBe("accepted");
    expect(new Set(response.degradedDependencies)).toEqual(new Set(["youtube", "python"]));
  });
});
