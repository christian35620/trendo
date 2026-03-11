import { Inject, Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { OAuthProvider, SubscriptionStatus, type YoutubeChannel } from "#prisma/client";
import type { AuthUser } from "../auth/session/session.service";
import type { MonitoringChannel, MonitoringSubscriptionStatus } from "../contracts/api.contracts";
import { OAuthAccountsService } from "../oauth-accounts/oauth-accounts.service";
import { YoutubeChannelSubscriptionsService } from "../youtube-channel-subscriptions/youtube-channel-subscriptions.service";
import {
  type UpdateYoutubeChannelInput,
  type UpsertYoutubeChannelInput,
  type UserMonitoredChannelRecord,
  YoutubeChannelsRepository,
} from "./youtube-channels.repository";

@Injectable()
export class YoutubeChannelsService {
  // Feature services should depend on this domain service, not Prisma directly.
  constructor(
    private readonly youtubeChannelsRepository: YoutubeChannelsRepository,
    @Inject(OAuthAccountsService)
    private readonly oauthAccountsService: OAuthAccountsService,
    @Inject(YoutubeChannelSubscriptionsService)
    private readonly youtubeChannelSubscriptionsService: YoutubeChannelSubscriptionsService,
  ) {}

  getById(id: string): Promise<YoutubeChannel | null> {
    return this.youtubeChannelsRepository.findById(id);
  }

  getByYoutubeChannelId(youtubeChannelId: string): Promise<YoutubeChannel | null> {
    return this.youtubeChannelsRepository.findByYoutubeChannelId(youtubeChannelId);
  }

  upsertByYoutubeChannelId(input: UpsertYoutubeChannelInput): Promise<YoutubeChannel> {
    return this.youtubeChannelsRepository.upsertByYoutubeChannelId(input);
  }

  async listMonitoredChannelsForUser(user: AuthUser): Promise<MonitoringChannel[]> {
    const userId = await this.resolveUserId(user);
    const records = await this.youtubeChannelsRepository.listMonitoredByUserId(userId);
    return records.map((record) => this.toMonitoringChannel(record));
  }

  async getMonitoredChannelForUser(user: AuthUser, youtubeChannelId: string): Promise<MonitoringChannel> {
    const userId = await this.resolveUserId(user);
    const record = await this.youtubeChannelsRepository.findMonitoredByUserAndYoutubeChannelId(userId, youtubeChannelId);
    if (!record) {
      throw new NotFoundException("Monitoring target not found");
    }

    return this.toMonitoringChannel(record);
  }

  async createMonitoringTargetForUser(
    user: AuthUser,
    input: { youtubeChannelId: string; title: string; handle?: string | null; isActive?: boolean },
  ): Promise<MonitoringChannel> {
    const userId = await this.resolveUserId(user);
    const isActive = input.isActive ?? true;

    const channel = await this.youtubeChannelsRepository.upsertByYoutubeChannelId({
      youtubeChannelId: input.youtubeChannelId,
      title: input.title,
      handle: input.handle,
      isActive,
    });

    await this.youtubeChannelSubscriptionsService.upsertByUserAndChannel({
      userId,
      channelId: channel.id,
      subscriptionStatus: isActive ? SubscriptionStatus.ACTIVE : SubscriptionStatus.PAUSED,
      subscribedAt: isActive ? new Date() : null,
      lastSeenAt: new Date(),
    });

    return this.getMonitoredChannelForUser(user, input.youtubeChannelId);
  }

  async updateMonitoringTargetForUser(
    user: AuthUser,
    youtubeChannelId: string,
    input: { title?: string; handle?: string | null },
  ): Promise<MonitoringChannel> {
    const userId = await this.resolveUserId(user);
    await this.ensureOwnership(userId, youtubeChannelId);

    const updateInput: UpdateYoutubeChannelInput = {
      ...(input.title !== undefined ? { title: input.title } : {}),
      ...(input.handle !== undefined ? { handle: input.handle } : {}),
    };
    await this.youtubeChannelsRepository.updateByYoutubeChannelId(youtubeChannelId, updateInput);

    return this.getMonitoredChannelForUser(user, youtubeChannelId);
  }

  async setMonitoringActivationForUser(user: AuthUser, youtubeChannelId: string, isActive: boolean): Promise<MonitoringChannel> {
    const userId = await this.resolveUserId(user);
    const record = await this.ensureOwnership(userId, youtubeChannelId);

    await this.youtubeChannelsRepository.updateByYoutubeChannelId(youtubeChannelId, {
      isActive,
    });
    await this.youtubeChannelSubscriptionsService.upsertByUserAndChannel({
      userId,
      channelId: record.id,
      subscriptionStatus: isActive ? SubscriptionStatus.ACTIVE : SubscriptionStatus.PAUSED,
      subscribedAt: isActive ? record.subscribedAt ?? new Date() : record.subscribedAt,
      lastSeenAt: new Date(),
    });

    return this.getMonitoredChannelForUser(user, youtubeChannelId);
  }

  private async resolveUserId(user: AuthUser): Promise<string> {
    const account = await this.oauthAccountsService.getByProviderAccount(OAuthProvider.GOOGLE, user.providerAccountId);
    if (!account) {
      throw new UnauthorizedException("Authenticated user does not have a linked OAuth account");
    }

    return account.userId;
  }

  private toMonitoringChannel(record: UserMonitoredChannelRecord): MonitoringChannel {
    return {
      id: record.id,
      youtubeChannelId: record.youtubeChannelId,
      title: record.title,
      handle: record.handle,
      isActive: record.isActive,
      lastSyncedAt: record.lastSyncedAt?.toISOString() ?? null,
      subscription: {
        status: this.toMonitoringSubscriptionStatus(record.subscriptionStatus),
        subscribedAt: record.subscribedAt?.toISOString() ?? null,
        lastSeenAt: record.lastSeenAt.toISOString(),
      },
    };
  }

  private async ensureOwnership(userId: string, youtubeChannelId: string): Promise<UserMonitoredChannelRecord> {
    const record = await this.youtubeChannelsRepository.findMonitoredByUserAndYoutubeChannelId(userId, youtubeChannelId);
    if (!record) {
      throw new NotFoundException("Monitoring target not found");
    }

    return record;
  }

  private toMonitoringSubscriptionStatus(status: SubscriptionStatus): MonitoringSubscriptionStatus {
    if (status === SubscriptionStatus.ACTIVE) {
      return "active";
    }
    if (status === SubscriptionStatus.PAUSED) {
      return "paused";
    }
    return "canceled";
  }
}
