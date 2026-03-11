import { Injectable } from "@nestjs/common";
import { type YoutubeVideo } from "#prisma/client";
import {
  type ListUserFeedInput,
  type UpsertYoutubeVideoInput,
  type UserScopedVideoRecord,
  YoutubeVideosRepository,
} from "./youtube-videos.repository";

@Injectable()
export class YoutubeVideosService {
  // Feature services should depend on this domain service, not Prisma directly.
  constructor(private readonly youtubeVideosRepository: YoutubeVideosRepository) {}

  getByYoutubeVideoId(youtubeVideoId: string): Promise<YoutubeVideo | null> {
    return this.youtubeVideosRepository.findByYoutubeVideoId(youtubeVideoId);
  }

  getLatestByChannelId(channelId: string, limit?: number): Promise<YoutubeVideo[]> {
    return this.youtubeVideosRepository.listLatestByChannelId(channelId, limit);
  }

  listUserFeed(input: ListUserFeedInput): Promise<UserScopedVideoRecord[]> {
    return this.youtubeVideosRepository.listUserFeed(input);
  }

  getByIdScopedToUser(userId: string, videoId: string): Promise<UserScopedVideoRecord | null> {
    return this.youtubeVideosRepository.findByIdScopedToUser(userId, videoId);
  }

  upsertByYoutubeVideoId(input: UpsertYoutubeVideoInput): Promise<YoutubeVideo> {
    return this.youtubeVideosRepository.upsertByYoutubeVideoId(input);
  }
}
