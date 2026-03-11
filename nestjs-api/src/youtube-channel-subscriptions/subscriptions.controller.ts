import { Controller, HttpCode, Inject, Post, UseGuards } from "@nestjs/common";
import { AuthSessionGuard } from "../auth/auth-session.guard";
import { AuthUserContext } from "../auth/auth-user.decorator";
import type { AuthUser } from "../auth/session/session.service";
import type { SyncSubscriptionsResponse } from "../contracts/api.contracts";
import { SubscriptionsSyncService } from "./subscriptions-sync.service";

@Controller("api/subscriptions")
@UseGuards(AuthSessionGuard)
export class SubscriptionsController {
  constructor(
    @Inject(SubscriptionsSyncService)
    private readonly subscriptionsSyncService: SubscriptionsSyncService,
  ) {}

  @Post("sync")
  @HttpCode(200)
  async sync(@AuthUserContext() user: AuthUser): Promise<SyncSubscriptionsResponse> {
    return await this.subscriptionsSyncService.syncForUser(user);
  }
}
