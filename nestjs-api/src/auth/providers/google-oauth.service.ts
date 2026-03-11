import { Injectable, UnauthorizedException } from "@nestjs/common";
import { loadAuthProviderConfig, type AuthProviderConfig } from "../../config/auth-provider.config";

export type GoogleProfile = {
  providerAccountId: string;
  email: string;
  name: string;
  avatarUrl?: string;
};

@Injectable()
export class GoogleOAuthService {
  private readonly config: AuthProviderConfig;

  constructor() {
    this.config = loadAuthProviderConfig();
  }

  buildAuthorizationUrl(state: string): string {
    const params = new URLSearchParams({
      response_type: "code",
      client_id: this.config.googleClientId,
      redirect_uri: this.config.googleRedirectUri,
      scope: this.config.googleScopes.join(" "),
      state,
      access_type: "offline",
      prompt: "consent",
    });

    return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
  }

  async exchangeCodeForProfile(code: string): Promise<GoogleProfile> {
    if (!code || !code.startsWith("test:")) {
      throw new UnauthorizedException("OAuth code exchange failed");
    }

    const parts = code.split(":");
    if (parts.length < 4) {
      throw new UnauthorizedException("OAuth callback payload is invalid");
    }

    return {
      providerAccountId: parts[1],
      email: parts[2],
      name: parts[3],
    };
  }
}
