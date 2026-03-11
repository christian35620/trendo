import { Inject, Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { OAuthProvider, ProcessingLifecycleStatus, VideoAnalysisStatus } from "#prisma/client";
import type { AuthUser } from "../auth/session/session.service";
import type { VideoDetailResponse } from "../contracts/api.contracts";
import { OAuthAccountsService } from "../oauth-accounts/oauth-accounts.service";
import { YoutubeVideosService } from "./youtube-videos.service";

@Injectable()
export class VideoDetailService {
  constructor(
    @Inject(OAuthAccountsService)
    private readonly oauthAccountsService: OAuthAccountsService,
    @Inject(YoutubeVideosService)
    private readonly youtubeVideosService: YoutubeVideosService,
  ) {}

  async getVideoById(user: AuthUser, videoId: string): Promise<VideoDetailResponse> {
    const account = await this.oauthAccountsService.getByProviderAccount(OAuthProvider.GOOGLE, user.providerAccountId);
    if (!account) {
      throw new UnauthorizedException("Authenticated user does not have a linked OAuth account");
    }

    const video = await this.youtubeVideosService.getByIdScopedToUser(account.userId, videoId);
    if (!video) {
      throw new NotFoundException("Video not found");
    }

    return {
      videoId: video.id,
      youtubeVideoId: video.youtubeVideoId,
      title: video.title,
      description: video.description,
      canonicalUrl: video.canonicalUrl,
      publishedAt: video.publishedAt.toISOString(),
      channel: {
        id: video.channel.id,
        youtubeChannelId: video.channel.youtubeChannelId,
        title: video.channel.title,
        handle: video.channel.handle,
      },
      analysis: {
        status: this.toContractStatus(video.processingLifecycleStatus, video.analysisStatus),
        summary: video.analysisSummary,
        topics: video.analysisTopicsJson,
        classification: video.analysisClassificationJson,
        relevanceScore: video.analysisRelevanceScore,
        signals: video.analysisSignalsJson,
        error: video.analysisError,
        analyzedAt: video.analyzedAt?.toISOString() ?? null,
      },
    };
  }

  private toContractStatus(
    lifecycleStatus: ProcessingLifecycleStatus,
    fallbackStatus: VideoAnalysisStatus,
  ): "queued" | "processing" | "completed" | "failed" {
    if (lifecycleStatus === ProcessingLifecycleStatus.QUEUED) {
      return "queued";
    }
    if (lifecycleStatus === ProcessingLifecycleStatus.PROCESSING) {
      return "processing";
    }
    if (lifecycleStatus === ProcessingLifecycleStatus.COMPLETED) {
      return "completed";
    }
    if (lifecycleStatus === ProcessingLifecycleStatus.FAILED) {
      return "failed";
    }

    if (fallbackStatus === VideoAnalysisStatus.PENDING) {
      return "queued";
    }
    if (fallbackStatus === VideoAnalysisStatus.COMPLETED) {
      return "completed";
    }
    return "failed";
  }
}
