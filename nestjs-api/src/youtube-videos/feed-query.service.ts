import { BadRequestException, Inject, Injectable, UnauthorizedException } from "@nestjs/common";
import { OAuthProvider, ProcessingLifecycleStatus, VideoAnalysisStatus } from "#prisma/client";
import type { AuthUser } from "../auth/session/session.service";
import type { FeedQueryInput, FeedResponse } from "../contracts/api.contracts";
import { OAuthAccountsService } from "../oauth-accounts/oauth-accounts.service";
import { YoutubeVideosService } from "./youtube-videos.service";

const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 50;

type ParsedCursor = {
  publishedAt: Date;
  id: string;
};

@Injectable()
export class FeedQueryService {
  constructor(
    @Inject(OAuthAccountsService)
    private readonly oauthAccountsService: OAuthAccountsService,
    @Inject(YoutubeVideosService)
    private readonly youtubeVideosService: YoutubeVideosService,
  ) {}

  async getFeedForUser(user: AuthUser, input: FeedQueryInput): Promise<FeedResponse> {
    const account = await this.oauthAccountsService.getByProviderAccount(OAuthProvider.GOOGLE, user.providerAccountId);
    if (!account) {
      throw new UnauthorizedException("Authenticated user does not have a linked OAuth account");
    }

    const normalizedLimit = this.normalizeLimit(input.limit);
    const cursor = input.cursor ? this.decodeCursor(input.cursor) : undefined;
    const records = await this.youtubeVideosService.listUserFeed({
      userId: account.userId,
      limit: normalizedLimit + 1,
      cursor,
      from: input.from,
      to: input.to,
      channelId: input.channelId,
      analysisStatus: this.toDbAnalysisStatus(input.analysisStatus),
      processingLifecycleStatus: this.toDbLifecycleStatus(input.analysisStatus),
    });

    const pageItems = records.slice(0, normalizedLimit);
    const hasMore = records.length > normalizedLimit;
    const lastItem = pageItems[pageItems.length - 1];

    return {
      items: pageItems.map((record) => ({
        videoId: record.id,
        youtubeVideoId: record.youtubeVideoId,
        title: record.title,
        thumbnailUrl: record.thumbnailUrl,
        publishedAt: record.publishedAt.toISOString(),
        channel: {
          id: record.channel.id,
          youtubeChannelId: record.channel.youtubeChannelId,
          title: record.channel.title,
          handle: record.channel.handle,
        },
        analysisStatus: this.toContractStatus(record.processingLifecycleStatus, record.analysisStatus),
        analysisSummary: record.analysisSummary,
      })),
      ...(hasMore && lastItem
        ? {
            nextCursor: this.encodeCursor({
              publishedAt: lastItem.publishedAt,
              id: lastItem.id,
            }),
          }
        : {}),
    };
  }

  private normalizeLimit(limit: number | undefined): number {
    if (!limit || Number.isNaN(limit) || limit < 1) {
      return DEFAULT_LIMIT;
    }

    return Math.min(limit, MAX_LIMIT);
  }

  private toDbAnalysisStatus(status: FeedQueryInput["analysisStatus"]): VideoAnalysisStatus | undefined {
    if (!status) {
      return undefined;
    }

    if (status === "pending") {
      return VideoAnalysisStatus.PENDING;
    }
    if (status === "completed") {
      return VideoAnalysisStatus.COMPLETED;
    }
    if (status === "failed") {
      return VideoAnalysisStatus.FAILED;
    }
    return undefined;
  }

  private toDbLifecycleStatus(status: FeedQueryInput["analysisStatus"]): ProcessingLifecycleStatus | undefined {
    if (!status) {
      return undefined;
    }

    if (status === "pending" || status === "queued") {
      return ProcessingLifecycleStatus.QUEUED;
    }
    if (status === "processing") {
      return ProcessingLifecycleStatus.PROCESSING;
    }
    if (status === "completed") {
      return ProcessingLifecycleStatus.COMPLETED;
    }
    if (status === "failed") {
      return ProcessingLifecycleStatus.FAILED;
    }

    return undefined;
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

  private encodeCursor(cursor: ParsedCursor): string {
    return Buffer.from(JSON.stringify({ publishedAt: cursor.publishedAt.toISOString(), id: cursor.id }), "utf8").toString(
      "base64url",
    );
  }

  private decodeCursor(cursor: string): ParsedCursor {
    try {
      const decoded = JSON.parse(Buffer.from(cursor, "base64url").toString("utf8")) as {
        publishedAt?: string;
        id?: string;
      };
      if (!decoded.publishedAt || !decoded.id) {
        throw new BadRequestException("Invalid cursor");
      }

      const publishedAt = new Date(decoded.publishedAt);
      if (Number.isNaN(publishedAt.getTime())) {
        throw new BadRequestException("Invalid cursor");
      }

      return {
        publishedAt,
        id: decoded.id,
      };
    } catch {
      throw new BadRequestException("Invalid cursor");
    }
  }
}
