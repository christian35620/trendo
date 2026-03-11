import { Injectable, UnauthorizedException } from "@nestjs/common";
import { GoogleOAuthService } from "./providers/google-oauth.service";
import { OAuthStateStore } from "./oauth-state.store";
import { SessionService, type AuthSession, type AuthUser } from "./session/session.service";
import { AuthIdentityService } from "./auth-identity.service";

export type CallbackResult = {
  user: AuthUser;
  session: AuthSession;
};

@Injectable()
export class AuthService {
  constructor(
    private readonly googleOAuthService: GoogleOAuthService,
    private readonly oauthStateStore: OAuthStateStore,
    private readonly sessionService: SessionService,
    private readonly authIdentityService: AuthIdentityService,
  ) {}

  startGoogleOAuth(): { state: string; authorizationUrl: string } {
    const state = this.oauthStateStore.createState();
    return {
      state,
      authorizationUrl: this.googleOAuthService.buildAuthorizationUrl(state),
    };
  }

  async handleGoogleOAuthCallback(code: string | undefined, state: string | undefined): Promise<CallbackResult> {
    if (!code || !state) {
      throw new UnauthorizedException("Missing callback parameters");
    }

    const isStateValid = this.oauthStateStore.consumeState(state);
    if (!isStateValid) {
      throw new UnauthorizedException("OAuth callback state is invalid");
    }

    const profile = await this.googleOAuthService.exchangeCodeForProfile(code);
    const user = await this.authIdentityService.resolveOrCreateFromGoogle(profile);
    const session = this.sessionService.issueSessionFromValidatedCallback(true, user);

    return {
      user,
      session,
    };
  }

  getCurrentUser(accessToken: string | undefined): AuthUser {
    return this.sessionService.resolveUserFromAccessToken(accessToken);
  }

  refreshSession(refreshToken: string | undefined): AuthSession {
    return this.sessionService.refreshSession(refreshToken);
  }

  logout(refreshToken: string | undefined): void {
    this.sessionService.revokeSessionByRefreshToken(refreshToken);
  }
}
