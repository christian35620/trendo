import {
  CanActivate,
  ForbiddenException,
  Inject,
  Injectable,
  type ExecutionContext,
  UnauthorizedException,
} from "@nestjs/common";
import { OAuthProvider, UserRole } from "#prisma/client";
import type { Request } from "express";
import type { AuthUser } from "../auth/session/session.service";
import { OAuthAccountsService } from "../oauth-accounts/oauth-accounts.service";
import { UsersService } from "../users/users.service";

type RequestWithAuthUser = Request & {
  authUser?: AuthUser;
};

@Injectable()
export class AdminSessionGuard implements CanActivate {
  constructor(
    @Inject(OAuthAccountsService)
    private readonly oauthAccountsService: OAuthAccountsService,
    @Inject(UsersService)
    private readonly usersService: UsersService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<RequestWithAuthUser>();
    const authUser = request.authUser;
    if (!authUser) {
      throw new UnauthorizedException("Access token is required");
    }

    const account = await this.oauthAccountsService.getByProviderAccount(OAuthProvider.GOOGLE, authUser.providerAccountId);
    if (!account) {
      throw new UnauthorizedException("Authenticated user does not have a linked OAuth account");
    }

    const user = await this.usersService.getById(account.userId);
    if (!user) {
      throw new UnauthorizedException("Authenticated user does not exist");
    }

    if (user.role !== UserRole.ADMIN) {
      throw new ForbiddenException("Admin access is required");
    }

    return true;
  }
}
