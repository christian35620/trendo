import { Injectable } from "@nestjs/common";
import { OAuthProvider } from "#prisma/client";
import { OAuthAccountsService } from "../oauth-accounts/oauth-accounts.service";
import { UsersService } from "../users/users.service";
import type { GoogleProfile } from "./providers/google-oauth.service";
import type { AuthUser } from "./session/session.service";

@Injectable()
export class AuthIdentityService {
  constructor(
    private readonly usersService: UsersService,
    private readonly oauthAccountsService: OAuthAccountsService,
  ) {}

  async resolveOrCreateFromGoogle(profile: GoogleProfile): Promise<AuthUser> {
    const user = await this.usersService.upsertByEmail({
      email: profile.email,
      name: profile.name,
      avatarUrl: profile.avatarUrl ?? null,
    });

    const oauthAccount = await this.oauthAccountsService.upsertByProviderAccount({
      userId: user.id,
      provider: OAuthProvider.GOOGLE,
      providerAccountId: profile.providerAccountId,
    });

    return {
      providerAccountId: oauthAccount.providerAccountId,
      email: user.email,
      name: user.name,
    };
  }
}
