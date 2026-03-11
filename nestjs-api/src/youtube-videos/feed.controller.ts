import { BadRequestException, Controller, Get, Inject, Query, UseGuards } from "@nestjs/common";
import { AuthSessionGuard } from "../auth/auth-session.guard";
import { AuthUserContext } from "../auth/auth-user.decorator";
import type { AuthUser } from "../auth/session/session.service";
import type { FeedResponse } from "../contracts/api.contracts";
import { FeedQueryService } from "./feed-query.service";

@Controller("api/feed")
@UseGuards(AuthSessionGuard)
export class FeedController {
  constructor(@Inject(FeedQueryService) private readonly feedQueryService: FeedQueryService) {}

  @Get()
  getFeed(
    @AuthUserContext() user: AuthUser,
    @Query("limit") limit: string | undefined,
    @Query("cursor") cursor: string | undefined,
    @Query("from") from: string | undefined,
    @Query("to") to: string | undefined,
    @Query("channelId") channelId: string | undefined,
    @Query("analysisStatus")
    analysisStatus: "pending" | "queued" | "processing" | "completed" | "failed" | undefined,
  ): Promise<FeedResponse> {
    if (analysisStatus && !["pending", "queued", "processing", "completed", "failed"].includes(analysisStatus)) {
      throw new BadRequestException("analysisStatus must be one of: pending, queued, processing, completed, failed");
    }

    return this.feedQueryService.getFeedForUser(user, {
      limit: parseLimit(limit),
      cursor,
      from: parseIsoDate(from, "from"),
      to: parseIsoDate(to, "to"),
      channelId,
      analysisStatus,
    });
  }
}

function parseLimit(value: string | undefined): number | undefined {
  if (!value) {
    return undefined;
  }

  const parsed = Number.parseInt(value, 10);
  if (Number.isNaN(parsed)) {
    throw new BadRequestException("limit must be an integer");
  }

  return parsed;
}

function parseIsoDate(value: string | undefined, fieldName: string): Date | undefined {
  if (!value) {
    return undefined;
  }

  const parsedDate = new Date(value);
  if (Number.isNaN(parsedDate.getTime())) {
    throw new BadRequestException(`${fieldName} must be an ISO date`);
  }

  return parsedDate;
}
