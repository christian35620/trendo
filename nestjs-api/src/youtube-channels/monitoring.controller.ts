import { BadRequestException, Body, Controller, Get, Inject, Param, Patch, Post, UseGuards } from "@nestjs/common";
import { AuthSessionGuard } from "../auth/auth-session.guard";
import { AuthUserContext } from "../auth/auth-user.decorator";
import type { AuthUser } from "../auth/session/session.service";
import type { MonitoringChannel, MonitoringChannelsResponse } from "../contracts/api.contracts";
import { YoutubeChannelsService } from "./youtube-channels.service";

@Controller("api/channels/monitoring")
@UseGuards(AuthSessionGuard)
export class MonitoringController {
  constructor(@Inject(YoutubeChannelsService) private readonly youtubeChannelsService: YoutubeChannelsService) {}

  @Post()
  createMonitoringTarget(@AuthUserContext() user: AuthUser, @Body() body: unknown): Promise<MonitoringChannel> {
    const input = parseCreateBody(body);
    return this.youtubeChannelsService.createMonitoringTargetForUser(user, input);
  }

  @Get()
  async listMonitoringTargets(@AuthUserContext() user: AuthUser): Promise<MonitoringChannelsResponse> {
    const items = await this.youtubeChannelsService.listMonitoredChannelsForUser(user);
    return { items };
  }

  @Get(":youtubeChannelId")
  getMonitoringTarget(
    @AuthUserContext() user: AuthUser,
    @Param("youtubeChannelId") youtubeChannelId: string,
  ): Promise<MonitoringChannel> {
    return this.youtubeChannelsService.getMonitoredChannelForUser(user, youtubeChannelId);
  }

  @Patch(":youtubeChannelId")
  updateMonitoringTarget(
    @AuthUserContext() user: AuthUser,
    @Param("youtubeChannelId") youtubeChannelId: string,
    @Body() body: unknown,
  ): Promise<MonitoringChannel> {
    const input = parseUpdateBody(body);
    return this.youtubeChannelsService.updateMonitoringTargetForUser(user, youtubeChannelId, input);
  }

  @Patch(":youtubeChannelId/activation")
  setMonitoringActivation(
    @AuthUserContext() user: AuthUser,
    @Param("youtubeChannelId") youtubeChannelId: string,
    @Body() body: unknown,
  ): Promise<MonitoringChannel> {
    const input = parseActivationBody(body);
    return this.youtubeChannelsService.setMonitoringActivationForUser(user, youtubeChannelId, input.isActive);
  }
}

type CreateMonitoringBody = {
  youtubeChannelId: string;
  title: string;
  handle?: string | null;
  isActive?: boolean;
};

type UpdateMonitoringBody = {
  title?: string;
  handle?: string | null;
};

type ActivationBody = {
  isActive: boolean;
};

function parseCreateBody(body: unknown): CreateMonitoringBody {
  if (!isRecord(body)) {
    throw new BadRequestException("Body must be an object");
  }

  const youtubeChannelId = asNonEmptyString(body.youtubeChannelId, "youtubeChannelId");
  const title = asNonEmptyString(body.title, "title");
  const handle = asNullableString(body.handle, "handle");

  if (body.isActive !== undefined && typeof body.isActive !== "boolean") {
    throw new BadRequestException("isActive must be a boolean");
  }

  return {
    youtubeChannelId,
    title,
    handle,
    isActive: body.isActive as boolean | undefined,
  };
}

function parseUpdateBody(body: unknown): UpdateMonitoringBody {
  if (!isRecord(body)) {
    throw new BadRequestException("Body must be an object");
  }

  const title = body.title === undefined ? undefined : asNonEmptyString(body.title, "title");
  const handle = body.handle === undefined ? undefined : asNullableString(body.handle, "handle");
  if (title === undefined && handle === undefined) {
    throw new BadRequestException("Provide at least one field to update");
  }

  return {
    title,
    handle,
  };
}

function parseActivationBody(body: unknown): ActivationBody {
  if (!isRecord(body)) {
    throw new BadRequestException("Body must be an object");
  }
  if (typeof body.isActive !== "boolean") {
    throw new BadRequestException("isActive must be a boolean");
  }

  return {
    isActive: body.isActive,
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function asNonEmptyString(value: unknown, field: string): string {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new BadRequestException(`${field} must be a non-empty string`);
  }

  return value.trim();
}

function asNullableString(value: unknown, field: string): string | null {
  if (value === null || value === undefined) {
    return null;
  }
  if (typeof value !== "string") {
    throw new BadRequestException(`${field} must be a string or null`);
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}
