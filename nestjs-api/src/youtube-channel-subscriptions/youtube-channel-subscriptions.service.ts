import { Injectable } from "@nestjs/common";
import { type YoutubeChannelSubscription } from "#prisma/client";
import {
  type UpsertYoutubeChannelSubscriptionInput,
  type UserChannelSubscriptionWithChannel,
  YoutubeChannelSubscriptionsRepository,
} from "./youtube-channel-subscriptions.repository";

@Injectable()
export class YoutubeChannelSubscriptionsService {
  // Feature services should depend on this domain service, not Prisma directly.
  constructor(private readonly subscriptionsRepository: YoutubeChannelSubscriptionsRepository) {}

  getByUserAndChannel(userId: string, channelId: string): Promise<YoutubeChannelSubscription | null> {
    return this.subscriptionsRepository.findByUserAndChannel(userId, channelId);
  }

  getByUser(userId: string): Promise<YoutubeChannelSubscription[]> {
    return this.subscriptionsRepository.listByUser(userId);
  }

  getByUserWithChannel(userId: string): Promise<UserChannelSubscriptionWithChannel[]> {
    return this.subscriptionsRepository.listByUserWithChannel(userId);
  }

  upsertByUserAndChannel(input: UpsertYoutubeChannelSubscriptionInput): Promise<YoutubeChannelSubscription> {
    return this.subscriptionsRepository.upsertByUserAndChannel(input);
  }
}
