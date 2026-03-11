import type { AuthUser } from "../auth/session/session.service";

export const YOUTUBE_PROVIDER_CLIENT = Symbol("YOUTUBE_PROVIDER_CLIENT");

export type ProviderSubscription = {
  youtubeChannelId: string;
  title: string;
  handle?: string | null;
  subscribedAt?: Date | null;
};

export type ProviderVideo = {
  youtubeVideoId: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  publishedAt: Date;
  durationSeconds: number;
  canonicalUrl: string;
  isLive?: boolean | null;
  isPremiere?: boolean | null;
};

export interface YoutubeProviderClient {
  listSubscriptionsForUser(user: AuthUser): Promise<ProviderSubscription[]>;
  listRecentVideosForChannel(user: AuthUser, youtubeChannelId: string): Promise<ProviderVideo[]>;
}
