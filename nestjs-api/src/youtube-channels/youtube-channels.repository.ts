import { Injectable } from "@nestjs/common";
import { type SubscriptionStatus, type YoutubeChannel } from "#prisma/client";
import { PrismaService } from "../prisma/prisma.service";

export type UpsertYoutubeChannelInput = {
  youtubeChannelId: string;
  title: string;
  handle?: string | null;
  isActive?: boolean;
  lastSyncedAt?: Date | null;
};

export type UpdateYoutubeChannelInput = {
  title?: string;
  handle?: string | null;
  isActive?: boolean;
  lastSyncedAt?: Date | null;
};

export type UserMonitoredChannelRecord = YoutubeChannel & {
  subscriptionStatus: SubscriptionStatus;
  subscribedAt: Date | null;
  lastSeenAt: Date;
};

@Injectable()
export class YoutubeChannelsRepository {
  // Prisma access stays in repositories; callers should come through domain services.
  constructor(private readonly prisma: PrismaService) {}

  findById(id: string): Promise<YoutubeChannel | null> {
    return this.prisma.youtubeChannel.findUnique({ where: { id } });
  }

  findByYoutubeChannelId(youtubeChannelId: string): Promise<YoutubeChannel | null> {
    return this.prisma.youtubeChannel.findUnique({ where: { youtubeChannelId } });
  }

  upsertByYoutubeChannelId(input: UpsertYoutubeChannelInput): Promise<YoutubeChannel> {
    return this.prisma.youtubeChannel.upsert({
      where: { youtubeChannelId: input.youtubeChannelId },
      update: {
        title: input.title,
        handle: input.handle ?? null,
        isActive: input.isActive,
        lastSyncedAt: input.lastSyncedAt,
      },
      create: {
        youtubeChannelId: input.youtubeChannelId,
        title: input.title,
        handle: input.handle ?? null,
        isActive: input.isActive ?? true,
        lastSyncedAt: input.lastSyncedAt,
      },
    });
  }

  updateByYoutubeChannelId(youtubeChannelId: string, input: UpdateYoutubeChannelInput): Promise<YoutubeChannel> {
    return this.prisma.youtubeChannel.update({
      where: { youtubeChannelId },
      data: {
        title: input.title,
        handle: input.handle,
        isActive: input.isActive,
        lastSyncedAt: input.lastSyncedAt,
      },
    });
  }

  async listMonitoredByUserId(userId: string): Promise<UserMonitoredChannelRecord[]> {
    const channels = await this.prisma.youtubeChannel.findMany({
      where: {
        subscriptions: {
          some: {
            userId,
          },
        },
      },
      include: {
        subscriptions: {
          where: {
            userId,
          },
          orderBy: {
            updatedAt: "desc",
          },
          take: 1,
        },
      },
      orderBy: {
        updatedAt: "desc",
      },
    });

    return channels.flatMap((channel) => {
      const [subscription] = channel.subscriptions;
      if (!subscription) {
        return [];
      }

      return [
        {
          id: channel.id,
          youtubeChannelId: channel.youtubeChannelId,
          title: channel.title,
          handle: channel.handle,
          isActive: channel.isActive,
          lastSyncedAt: channel.lastSyncedAt,
          createdAt: channel.createdAt,
          updatedAt: channel.updatedAt,
          subscriptionStatus: subscription.subscriptionStatus,
          subscribedAt: subscription.subscribedAt,
          lastSeenAt: subscription.lastSeenAt,
        },
      ];
    });
  }

  async findMonitoredByUserAndYoutubeChannelId(
    userId: string,
    youtubeChannelId: string,
  ): Promise<UserMonitoredChannelRecord | null> {
    const channel = await this.prisma.youtubeChannel.findFirst({
      where: {
        youtubeChannelId,
        subscriptions: {
          some: {
            userId,
          },
        },
      },
      include: {
        subscriptions: {
          where: {
            userId,
          },
          orderBy: {
            updatedAt: "desc",
          },
          take: 1,
        },
      },
    });
    if (!channel) {
      return null;
    }

    const [subscription] = channel.subscriptions;
    if (!subscription) {
      return null;
    }

    return {
      id: channel.id,
      youtubeChannelId: channel.youtubeChannelId,
      title: channel.title,
      handle: channel.handle,
      isActive: channel.isActive,
      lastSyncedAt: channel.lastSyncedAt,
      createdAt: channel.createdAt,
      updatedAt: channel.updatedAt,
      subscriptionStatus: subscription.subscriptionStatus,
      subscribedAt: subscription.subscribedAt,
      lastSeenAt: subscription.lastSeenAt,
    };
  }
}
