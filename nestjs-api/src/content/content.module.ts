import { Module } from "@nestjs/common";
import { AdminMonitoringController } from "../admin/admin-monitoring.controller";
import { AdminMonitoringRepository } from "../admin/admin-monitoring.repository";
import { AdminMonitoringService } from "../admin/admin-monitoring.service";
import { AdminSessionGuard } from "../admin/admin-session.guard";
import { AuthModule } from "../auth/auth.module";
import { AuthSessionGuard } from "../auth/auth-session.guard";
import { OAuthAccountsRepository } from "../oauth-accounts/oauth-accounts.repository";
import { OAuthAccountsService } from "../oauth-accounts/oauth-accounts.service";
import { YOUTUBE_PROVIDER_CLIENT } from "../providers/youtube-provider.client";
import { YoutubeProviderMock } from "../providers/youtube-provider.mock";
import { SubscriptionsController } from "../youtube-channel-subscriptions/subscriptions.controller";
import { SubscriptionsSyncService } from "../youtube-channel-subscriptions/subscriptions-sync.service";
import { YoutubeChannelSubscriptionsRepository } from "../youtube-channel-subscriptions/youtube-channel-subscriptions.repository";
import { YoutubeChannelSubscriptionsService } from "../youtube-channel-subscriptions/youtube-channel-subscriptions.service";
import { MonitoringController } from "../youtube-channels/monitoring.controller";
import { YoutubeChannelsRepository } from "../youtube-channels/youtube-channels.repository";
import { YoutubeChannelsService } from "../youtube-channels/youtube-channels.service";
import { FeedController } from "../youtube-videos/feed.controller";
import { FeedQueryService } from "../youtube-videos/feed-query.service";
import { VideoDetailService } from "../youtube-videos/video-detail.service";
import { VideoIngestService } from "../youtube-videos/video-ingest.service";
import { VideosController } from "../youtube-videos/videos.controller";
import { YoutubeVideosRepository } from "../youtube-videos/youtube-videos.repository";
import { YoutubeVideosService } from "../youtube-videos/youtube-videos.service";
import { UsersRepository } from "../users/users.repository";
import { UsersService } from "../users/users.service";

@Module({
  imports: [AuthModule],
  controllers: [SubscriptionsController, MonitoringController, AdminMonitoringController, FeedController, VideosController],
  providers: [
    YoutubeProviderMock,
    {
      provide: YOUTUBE_PROVIDER_CLIENT,
      useExisting: YoutubeProviderMock,
    },
    SubscriptionsSyncService,
    VideoIngestService,
    FeedQueryService,
    VideoDetailService,
    AuthSessionGuard,
    AdminSessionGuard,
    AdminMonitoringRepository,
    AdminMonitoringService,
    OAuthAccountsRepository,
    OAuthAccountsService,
    UsersRepository,
    UsersService,
    YoutubeChannelsRepository,
    YoutubeChannelsService,
    YoutubeChannelSubscriptionsRepository,
    YoutubeChannelSubscriptionsService,
    YoutubeVideosRepository,
    YoutubeVideosService,
  ],
})
export class ContentModule {}
