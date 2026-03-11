import { Inject, Injectable, UnauthorizedException } from "@nestjs/common";
import { OAuthProvider, SubscriptionStatus } from "#prisma/client";
import { randomUUID } from "node:crypto";
import type { AuthUser } from "../auth/session/session.service";
import type { DegradedDependency, SyncSubscriptionsResponse } from "../contracts/api.contracts";
import { OAuthAccountsService } from "../oauth-accounts/oauth-accounts.service";
import {
  YOUTUBE_PROVIDER_CLIENT,
  type ProviderSubscription,
  type YoutubeProviderClient,
} from "../providers/youtube-provider.client";
import { VideoIngestService } from "../youtube-videos/video-ingest.service";
import { YoutubeChannelsService } from "../youtube-channels/youtube-channels.service";
import { YoutubeChannelSubscriptionsService } from "./youtube-channel-subscriptions.service";

@Injectable()
export class SubscriptionsSyncService {
  private static readonly DEFER_WINDOW_MS = 30_000;

  private readonly inFlightSyncByUserId = new Map<string, Promise<SyncSubscriptionsResponse>>();

  private readonly lastCompletedSyncAtByUserId = new Map<string, number>();

  constructor(
    @Inject(YOUTUBE_PROVIDER_CLIENT)
    private readonly youtubeProviderClient: YoutubeProviderClient,
    @Inject(OAuthAccountsService)
    private readonly oauthAccountsService: OAuthAccountsService,
    @Inject(YoutubeChannelsService)
    private readonly youtubeChannelsService: YoutubeChannelsService,
    @Inject(YoutubeChannelSubscriptionsService)
    private readonly youtubeChannelSubscriptionsService: YoutubeChannelSubscriptionsService,
    @Inject(VideoIngestService)
    private readonly videoIngestService: VideoIngestService,
  ) {}

  async syncForUser(user: AuthUser): Promise<SyncSubscriptionsResponse> {
    const account = await this.oauthAccountsService.getByProviderAccount(OAuthProvider.GOOGLE, user.providerAccountId);
    if (!account) {
      throw new UnauthorizedException("Authenticated user does not have a linked OAuth account");
    }

    const userId = account.userId;
    const now = Date.now();

    const inFlightSync = this.inFlightSyncByUserId.get(userId);
    if (inFlightSync) {
      const completedSync = await inFlightSync;
      return this.buildSyncOutcome(completedSync, "deduplicated");
    }

    const lastCompletedSyncAt = this.lastCompletedSyncAtByUserId.get(userId);
    if (lastCompletedSyncAt && now - lastCompletedSyncAt < SubscriptionsSyncService.DEFER_WINDOW_MS) {
      return {
        syncedAt: new Date().toISOString(),
        outcome: "deferred",
        correlationId: randomUUID(),
        channelsDiscovered: 0,
        channelsUpserted: 0,
        subscriptionsUpserted: 0,
        ingest: {
          channelsProcessed: 0,
          videosUpserted: 0,
          videosNew: 0,
        },
        degradedDependencies: [],
      };
    }

    const syncPromise = this.runAcceptedSync(user, userId);
    this.inFlightSyncByUserId.set(userId, syncPromise);

    try {
      const response = await syncPromise;
      this.lastCompletedSyncAtByUserId.set(userId, Date.now());
      return response;
    } finally {
      this.inFlightSyncByUserId.delete(userId);
    }
  }

  private buildSyncOutcome(base: SyncSubscriptionsResponse, outcome: SyncSubscriptionsResponse["outcome"]): SyncSubscriptionsResponse {
    return {
      ...base,
      syncedAt: new Date().toISOString(),
      outcome,
      correlationId: randomUUID(),
    };
  }

  private async runAcceptedSync(user: AuthUser, userId: string): Promise<SyncSubscriptionsResponse> {

    const degradedDependencies = new Set<DegradedDependency>();
    let subscriptions: ProviderSubscription[];

    try {
      subscriptions = await this.youtubeProviderClient.listSubscriptionsForUser(user);
    } catch {
      subscriptions = [];
      degradedDependencies.add("youtube");
    }

    let channelsUpserted = 0;
    let subscriptionsUpserted = 0;
    const upsertedChannels: Array<{ id: string; youtubeChannelId: string }> = [];

    for (const subscription of subscriptions) {
      const channel = await this.youtubeChannelsService.upsertByYoutubeChannelId({
        youtubeChannelId: subscription.youtubeChannelId,
        title: subscription.title,
        handle: subscription.handle ?? null,
        isActive: true,
        lastSyncedAt: new Date(),
      });
      channelsUpserted += 1;

      await this.youtubeChannelSubscriptionsService.upsertByUserAndChannel({
        userId,
        channelId: channel.id,
        subscriptionStatus: SubscriptionStatus.ACTIVE,
        subscribedAt: subscription.subscribedAt ?? null,
        lastSeenAt: new Date(),
      });
      subscriptionsUpserted += 1;

      upsertedChannels.push({
        id: channel.id,
        youtubeChannelId: channel.youtubeChannelId,
      });
    }

    const ingest = await this.videoIngestService.ingestRecentForChannels(user, upsertedChannels);
    for (const dependency of ingest.degradedDependencies) {
      degradedDependencies.add(dependency);
    }

    return {
      syncedAt: new Date().toISOString(),
      outcome: "accepted",
      correlationId: randomUUID(),
      channelsDiscovered: subscriptions.length,
      channelsUpserted,
      subscriptionsUpserted,
      ingest: {
        channelsProcessed: ingest.channelsProcessed,
        videosUpserted: ingest.videosUpserted,
        videosNew: ingest.videosNew,
      },
      degradedDependencies: [...degradedDependencies],
    };
  }
}
