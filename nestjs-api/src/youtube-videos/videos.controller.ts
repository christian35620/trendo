import { Controller, Get, Inject, Param, UseGuards } from "@nestjs/common";
import { AuthSessionGuard } from "../auth/auth-session.guard";
import { AuthUserContext } from "../auth/auth-user.decorator";
import type { AuthUser } from "../auth/session/session.service";
import type { VideoDetailResponse } from "../contracts/api.contracts";
import { VideoDetailService } from "./video-detail.service";

@Controller("api/videos")
@UseGuards(AuthSessionGuard)
export class VideosController {
  constructor(@Inject(VideoDetailService) private readonly videoDetailService: VideoDetailService) {}

  @Get(":videoId")
  getVideo(@AuthUserContext() user: AuthUser, @Param("videoId") videoId: string): Promise<VideoDetailResponse> {
    return this.videoDetailService.getVideoById(user, videoId);
  }
}
