import { Injectable } from "@nestjs/common";
import { type SubscriptionStatus, type YoutubeChannelSubscription } from "#prisma/client";
import { PrismaService } from "../prisma/prisma.service";

export type UserChannelSubscriptionWithChannel = YoutubeChannelSubscription & {
  channel: {
    youtubeChannelId: string;
  };
};

export type UpsertYoutubeChannelSubscriptionInput = {
  userId: string;
  channelId: string;
  subscriptionStatus: SubscriptionStatus;
  subscribedAt?: Date | null;
  lastSeenAt?: Date;
};

@Injectable()
export class YoutubeChannelSubscriptionsRepository {
  // Prisma access stays in repositories; callers should come through domain services.
  constructor(private readonly prisma: PrismaService) {}

  findByUserAndChannel(userId: string, channelId: string): Promise<YoutubeChannelSubscription | null> {
    return this.prisma.youtubeChannelSubscription.findUnique({
      where: {
        userId_channelId: {
          userId,
          channelId,
        },
      },
    });
  }

  listByUser(userId: string): Promise<YoutubeChannelSubscription[]> {
    return this.prisma.youtubeChannelSubscription.findMany({
      where: { userId },
      orderBy: { updatedAt: "desc" },
    });
  }

  listByUserWithChannel(userId: string): Promise<UserChannelSubscriptionWithChannel[]> {
    return this.prisma.youtubeChannelSubscription.findMany({
      where: { userId },
      include: {
        channel: {
          select: {
            youtubeChannelId: true,
          },
        },
      },
      orderBy: { updatedAt: "desc" },
    });
  }

  upsertByUserAndChannel(input: UpsertYoutubeChannelSubscriptionInput): Promise<YoutubeChannelSubscription> {
    return this.prisma.youtubeChannelSubscription.upsert({
      where: {
        userId_channelId: {
          userId: input.userId,
          channelId: input.channelId,
        },
      },
      update: {
        subscriptionStatus: input.subscriptionStatus,
        subscribedAt: input.subscribedAt,
        lastSeenAt: input.lastSeenAt ?? new Date(),
      },
      create: {
        userId: input.userId,
        channelId: input.channelId,
        subscriptionStatus: input.subscriptionStatus,
        subscribedAt: input.subscribedAt,
        lastSeenAt: input.lastSeenAt ?? new Date(),
      },
    });
  }
}
