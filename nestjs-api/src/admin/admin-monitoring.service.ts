import { Inject, Injectable } from "@nestjs/common";
import { OAuthProvider, ProcessingLifecycleStatus, SubscriptionStatus } from "#prisma/client";
import type {
  AdminFailureInventoryResponse,
  AdminReconciliationResponse,
  DegradedDependency,
  ReconciliationDriftItem,
} from "../contracts/api.contracts";
import { OAuthAccountsService } from "../oauth-accounts/oauth-accounts.service";
import { YOUTUBE_PROVIDER_CLIENT, type YoutubeProviderClient } from "../providers/youtube-provider.client";
import { YoutubeChannelSubscriptionsService } from "../youtube-channel-subscriptions/youtube-channel-subscriptions.service";
import { type FailureInventoryWindow, AdminMonitoringRepository } from "./admin-monitoring.repository";

const DEFAULT_FAILURE_WINDOW_HOURS = 24;
const DEFAULT_LIMIT = 50;
const MAX_LIMIT = 200;

@Injectable()
export class AdminMonitoringService {
  constructor(
    @Inject(AdminMonitoringRepository)
    private readonly adminMonitoringRepository: AdminMonitoringRepository,
    @Inject(OAuthAccountsService)
    private readonly oauthAccountsService: OAuthAccountsService,
    @Inject(YoutubeChannelSubscriptionsService)
    private readonly youtubeChannelSubscriptionsService: YoutubeChannelSubscriptionsService,
    @Inject(YOUTUBE_PROVIDER_CLIENT)
    private readonly youtubeProviderClient: YoutubeProviderClient,
  ) {}

  async getFailureInventory(input: { from?: Date; to?: Date; limit?: number }): Promise<AdminFailureInventoryResponse> {
    const window = this.toFailureWindow(input);
    const records = await this.adminMonitoringRepository.listFailureInventory(window);

    return {
      from: window.from.toISOString(),
      to: window.to.toISOString(),
      items: records.map((record) => ({
        videoId: record.videoId,
        youtubeVideoId: record.youtubeVideoId,
        channelId: record.channelId,
        channelTitle: record.channelTitle,
        lifecycleStatus: toContractLifecycleStatus(record.lifecycleStatus),
        failureReason: record.analysisError ?? record.latestFailedJob?.error ?? "unknown_failure",
        failedAt: record.updatedAt.toISOString(),
        ...(record.latestFailedJob
          ? {
              latestFailedJob: {
                jobId: record.latestFailedJob.jobId,
                jobType: record.latestFailedJob.jobType,
                error: record.latestFailedJob.error,
                finishedAt: record.latestFailedJob.finishedAt?.toISOString() ?? null,
              },
            }
          : {}),
      })),
    };
  }

  async getReconciliationDriftReport(): Promise<AdminReconciliationResponse> {
    const googleAccounts = await this.oauthAccountsService.getByProvider(OAuthProvider.GOOGLE);
    const driftItems: ReconciliationDriftItem[] = [];
    const degradedDependencies = new Set<DegradedDependency>();
    const driftedUsers = new Set<string>();

    for (const account of googleAccounts) {
      const persisted = await this.youtubeChannelSubscriptionsService.getByUserWithChannel(account.userId);
      const activePersistedChannelIds = new Set(
        persisted
          .filter((subscription) => subscription.subscriptionStatus === SubscriptionStatus.ACTIVE)
          .map((subscription) => subscription.channel.youtubeChannelId),
      );

      let providerChannelIds: Set<string>;

      try {
        const providerSubscriptions = await this.youtubeProviderClient.listSubscriptionsForUser({
          providerAccountId: account.providerAccountId,
          email: "admin-reconciliation@placeholder.local",
          name: "Admin Reconciliation",
        });
        providerChannelIds = new Set(providerSubscriptions.map((subscription) => subscription.youtubeChannelId));
      } catch {
        degradedDependencies.add("youtube");
        continue;
      }

      for (const providerChannelId of providerChannelIds) {
        if (activePersistedChannelIds.has(providerChannelId)) {
          continue;
        }

        driftedUsers.add(account.userId);
        driftItems.push({
          userId: account.userId,
          providerAccountId: account.providerAccountId,
          youtubeChannelId: providerChannelId,
          driftType: "missing_in_db",
        });
      }

      for (const persistedChannelId of activePersistedChannelIds) {
        if (providerChannelIds.has(persistedChannelId)) {
          continue;
        }

        driftedUsers.add(account.userId);
        driftItems.push({
          userId: account.userId,
          providerAccountId: account.providerAccountId,
          youtubeChannelId: persistedChannelId,
          driftType: "stale_in_db",
        });
      }
    }

    return {
      checkedUsers: googleAccounts.length,
      driftedUsers: driftedUsers.size,
      items: driftItems,
      degradedDependencies: [...degradedDependencies],
    };
  }

  private toFailureWindow(input: { from?: Date; to?: Date; limit?: number }): FailureInventoryWindow {
    const to = input.to ?? new Date();
    const from = input.from ?? new Date(to.getTime() - DEFAULT_FAILURE_WINDOW_HOURS * 60 * 60 * 1000);
    const limit = this.normalizeLimit(input.limit);

    return {
      from,
      to,
      limit,
    };
  }

  private normalizeLimit(limit: number | undefined): number {
    if (!limit || Number.isNaN(limit) || limit < 1) {
      return DEFAULT_LIMIT;
    }

    return Math.min(limit, MAX_LIMIT);
  }
}

function toContractLifecycleStatus(status: ProcessingLifecycleStatus): "queued" | "processing" | "completed" | "failed" {
  if (status === ProcessingLifecycleStatus.QUEUED) {
    return "queued";
  }
  if (status === ProcessingLifecycleStatus.PROCESSING) {
    return "processing";
  }
  if (status === ProcessingLifecycleStatus.COMPLETED) {
    return "completed";
  }
  return "failed";
}
