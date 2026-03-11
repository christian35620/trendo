import { Injectable, UnauthorizedException } from "@nestjs/common";
import { createHash, randomBytes } from "node:crypto";

export type AuthUser = {
  providerAccountId: string;
  email: string;
  name: string;
};

export type AuthSession = {
  accessToken: string;
  refreshToken: string;
  accessTokenExpiresAt: string;
  refreshTokenExpiresAt: string;
  user: AuthUser;
};

type RefreshTokenRecord = {
  sessionId: string;
  user: AuthUser;
  refreshTokenExpiresAtEpochMs: number;
};

type AccessTokenRecord = {
  sessionId: string;
  user: AuthUser;
  accessTokenExpiresAtEpochMs: number;
};

type ValidRefreshToken = {
  record: RefreshTokenRecord;
  hash: string;
};

@Injectable()
export class SessionService {
  private readonly refreshTokensByHash = new Map<string, RefreshTokenRecord>();
  private readonly accessTokens = new Map<string, AccessTokenRecord>();

  issueSessionFromValidatedCallback(isCallbackValidated: boolean, user: AuthUser): AuthSession {
    if (!isCallbackValidated) {
      throw new UnauthorizedException("Callback state validation failed");
    }

    return this.issueSessionForUser(user);
  }

  issueSessionForUser(user: AuthUser): AuthSession {
    const sessionId = randomBytes(16).toString("hex");
    const accessToken = randomBytes(24).toString("hex");
    const refreshToken = randomBytes(32).toString("hex");

    const now = Date.now();
    const accessTokenExpiresAtEpochMs = now + 15 * 60 * 1000;
    const refreshTokenExpiresAtEpochMs = now + 30 * 24 * 60 * 60 * 1000;

    this.refreshTokensByHash.set(this.hashToken(refreshToken), {
      sessionId,
      user,
      refreshTokenExpiresAtEpochMs,
    });

    this.accessTokens.set(accessToken, {
      sessionId,
      user,
      accessTokenExpiresAtEpochMs,
    });

    return {
      accessToken,
      refreshToken,
      accessTokenExpiresAt: new Date(accessTokenExpiresAtEpochMs).toISOString(),
      refreshTokenExpiresAt: new Date(refreshTokenExpiresAtEpochMs).toISOString(),
      user,
    };
  }

  refreshSession(refreshToken: string | undefined): AuthSession {
    const { record, hash } = this.getValidRefreshTokenRecord(refreshToken);
    this.refreshTokensByHash.delete(hash);
    this.revokeAccessTokensForSession(record.sessionId);

    return this.issueSessionForUser(record.user);
  }

  resolveUserFromAccessToken(accessToken: string | undefined): AuthUser {
    if (!accessToken) {
      throw new UnauthorizedException("Access token is required");
    }

    const record = this.accessTokens.get(accessToken);
    if (!record || record.accessTokenExpiresAtEpochMs <= Date.now()) {
      throw new UnauthorizedException("Access token is invalid or expired");
    }

    return record.user;
  }

  revokeSessionByRefreshToken(refreshToken: string | undefined): void {
    if (!refreshToken) {
      return;
    }

    const hash = this.hashToken(refreshToken);
    const record = this.refreshTokensByHash.get(hash);
    if (!record) {
      return;
    }

    this.refreshTokensByHash.delete(hash);
    this.revokeAccessTokensForSession(record.sessionId);
  }

  private getValidRefreshTokenRecord(refreshToken: string | undefined): ValidRefreshToken {
    if (!refreshToken) {
      throw new UnauthorizedException("Refresh token is required");
    }

    const refreshTokenHash = this.hashToken(refreshToken);
    const refreshTokenRecord = this.refreshTokensByHash.get(refreshTokenHash);
    if (!refreshTokenRecord || refreshTokenRecord.refreshTokenExpiresAtEpochMs <= Date.now()) {
      throw new UnauthorizedException("Refresh token is invalid or expired");
    }

    return {
      record: refreshTokenRecord,
      hash: refreshTokenHash,
    };
  }

  private revokeAccessTokensForSession(sessionId: string): void {
    for (const [accessToken, record] of this.accessTokens.entries()) {
      if (record.sessionId === sessionId) {
        this.accessTokens.delete(accessToken);
      }
    }
  }

  private hashToken(token: string): string {
    return createHash("sha256").update(token).digest("hex");
  }
}
