import { Module } from "@nestjs/common";
import { OAuthAccountsRepository } from "../oauth-accounts/oauth-accounts.repository";
import { OAuthAccountsService } from "../oauth-accounts/oauth-accounts.service";
import { PrismaModule } from "../prisma/prisma.module";
import { UsersRepository } from "../users/users.repository";
import { UsersService } from "../users/users.service";
import { AuthController } from "./auth.controller";
import { AuthIdentityService } from "./auth-identity.service";
import { AuthService } from "./auth.service";
import { GoogleOAuthService } from "./providers/google-oauth.service";
import { OAuthStateStore } from "./oauth-state.store";
import { SessionService } from "./session/session.service";

@Module({
  imports: [PrismaModule],
  controllers: [AuthController],
  providers: [
    AuthService,
    GoogleOAuthService,
    OAuthStateStore,
    SessionService,
    AuthIdentityService,
    UsersRepository,
    UsersService,
    OAuthAccountsRepository,
    OAuthAccountsService,
  ],
  exports: [AuthService],
})
export class AuthModule {}
