import { Inject, Injectable } from "@nestjs/common";
import { VideoAnalysisStatus } from "#prisma/client";
import type { AuthUser } from "../auth/session/session.service";
import type { DegradedDependency, SyncIngestSummary } from "../contracts/api.contracts";
import { YOUTUBE_PROVIDER_CLIENT, type YoutubeProviderClient } from "../providers/youtube-provider.client";
import { YoutubeVideosService } from "./youtube-videos.service";

export type IngestChannel = {
  id: string;
  youtubeChannelId: string;
};

export type IngestResult = SyncIngestSummary & {
  degradedDependencies: DegradedDependency[];
};

@Injectable()
export class VideoIngestService {
  constructor(
    @Inject(YOUTUBE_PROVIDER_CLIENT)
    private readonly youtubeProviderClient: YoutubeProviderClient,
    @Inject(YoutubeVideosService)
    private readonly youtubeVideosService: YoutubeVideosService,
  ) {}

  async ingestRecentForChannels(user: AuthUser, channels: IngestChannel[]): Promise<IngestResult> {
    let channelsProcessed = 0;
    let videosUpserted = 0;
    let videosNew = 0;
    const degradedDependencies = new Set<DegradedDependency>();

    for (const channel of channels) {
      let videos;
      try {
        videos = await this.youtubeProviderClient.listRecentVideosForChannel(user, channel.youtubeChannelId);
      } catch {
        degradedDependencies.add("youtube");
        continue;
      }

      channelsProcessed += 1;

      for (const video of videos) {
        const existing = await this.youtubeVideosService.getByYoutubeVideoId(video.youtubeVideoId);
        if (!existing) {
          videosNew += 1;
        }

        await this.youtubeVideosService.upsertByYoutubeVideoId({
          youtubeVideoId: video.youtubeVideoId,
          channelId: channel.id,
          title: video.title,
          description: video.description,
          thumbnailUrl: video.thumbnailUrl,
          publishedAt: video.publishedAt,
          durationSeconds: video.durationSeconds,
          canonicalUrl: video.canonicalUrl,
          isLive: video.isLive,
          isPremiere: video.isPremiere,
          detectedAt: new Date(),
          analysisStatus: VideoAnalysisStatus.PENDING,
        });
        videosUpserted += 1;
      }
    }

    return {
      channelsProcessed,
      videosUpserted,
      videosNew,
      degradedDependencies: [...degradedDependencies],
    };
  }
}
