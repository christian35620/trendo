import { Controller, Get, Headers, HttpCode, Post, Query, Res } from "@nestjs/common";
import type { Response } from "express";
import { AuthService } from "./auth.service";

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get("google/start")
  start(@Res() response: Response) {
    const { state, authorizationUrl } = this.authService.startGoogleOAuth();
    response.cookie("oauth_state", state, {
      httpOnly: true,
      sameSite: "lax",
      secure: true,
    });

    return response.redirect(authorizationUrl);
  }

  @Get("google/callback")
  @HttpCode(200)
  async callback(
    @Query("code") code: string | undefined,
    @Query("state") state: string | undefined,
    @Res() response: Response,
  ) {
    const result = await this.authService.handleGoogleOAuthCallback(code, state);
    this.setRefreshTokenCookie(response, result.session.refreshToken, result.session.refreshTokenExpiresAt);

    return response.json({
      user: result.user,
      accessToken: result.session.accessToken,
      accessTokenExpiresAt: result.session.accessTokenExpiresAt,
    });
  }

  @Get("me")
  getCurrentUser(@Headers("authorization") authorizationHeader: string | undefined) {
    const accessToken = this.readBearerToken(authorizationHeader);
    const user = this.authService.getCurrentUser(accessToken);
    return { user };
  }

  @Post("refresh")
  @HttpCode(200)
  refresh(@Headers("cookie") cookieHeader: string | undefined, @Res() response: Response) {
    const refreshToken = this.readCookie(cookieHeader, "refresh_token");
    const session = this.authService.refreshSession(refreshToken);
    this.setRefreshTokenCookie(response, session.refreshToken, session.refreshTokenExpiresAt);

    return response.json({
      user: session.user,
      accessToken: session.accessToken,
      accessTokenExpiresAt: session.accessTokenExpiresAt,
    });
  }

  @Post("logout")
  @HttpCode(204)
  logout(@Headers("cookie") cookieHeader: string | undefined, @Res() response: Response) {
    const refreshToken = this.readCookie(cookieHeader, "refresh_token");
    this.authService.logout(refreshToken);
    response.clearCookie("refresh_token", {
      httpOnly: true,
      sameSite: "strict",
      secure: true,
      path: "/auth",
    });

    return response.send();
  }

  private setRefreshTokenCookie(response: Response, refreshToken: string, refreshTokenExpiresAt: string): void {
    response.cookie("refresh_token", refreshToken, {
      httpOnly: true,
      sameSite: "strict",
      secure: true,
      path: "/auth",
      expires: new Date(refreshTokenExpiresAt),
    });
  }

  private readBearerToken(authorizationHeader: string | undefined): string | undefined {
    if (!authorizationHeader) {
      return undefined;
    }

    const [scheme, token] = authorizationHeader.split(" ");
    if (scheme?.toLowerCase() !== "bearer" || !token) {
      return undefined;
    }

    return token;
  }

  private readCookie(cookieHeader: string | undefined, key: string): string | undefined {
    if (!cookieHeader) {
      return undefined;
    }

    const cookiePairs = cookieHeader.split(";");
    for (const pair of cookiePairs) {
      const [rawName, ...valueParts] = pair.trim().split("=");
      if (rawName === key) {
        return decodeURIComponent(valueParts.join("="));
      }
    }

    return undefined;
  }
}
