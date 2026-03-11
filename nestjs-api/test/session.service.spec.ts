import { describe, expect, it } from "vitest";
import { SessionService } from "../src/auth/session/session.service";

const demoUser = {
  providerAccountId: "provider-1",
  email: "user@example.com",
  name: "User",
};

describe("SessionService", () => {
  it("denies session issuance for unvalidated callback", () => {
    const sessionService = new SessionService();
    expect(() => sessionService.issueSessionFromValidatedCallback(false, demoUser)).toThrow("Callback state validation failed");
  });

  it("issues access and refresh tokens on validated callback", () => {
    const sessionService = new SessionService();
    const session = sessionService.issueSessionFromValidatedCallback(true, demoUser);

    expect(session.accessToken).toBeTruthy();
    expect(session.refreshToken).toBeTruthy();
    expect(session.user.email).toBe(demoUser.email);
  });

  it("resolves current user from valid access token", () => {
    const sessionService = new SessionService();
    const session = sessionService.issueSessionForUser(demoUser);

    const user = sessionService.resolveUserFromAccessToken(session.accessToken);
    expect(user.email).toBe(demoUser.email);
  });

  it("rotates refresh token and revokes old refresh token", () => {
    const sessionService = new SessionService();
    const session = sessionService.issueSessionForUser(demoUser);

    const rotatedSession = sessionService.refreshSession(session.refreshToken);
    expect(rotatedSession.refreshToken).not.toBe(session.refreshToken);

    expect(() => sessionService.refreshSession(session.refreshToken)).toThrow("Refresh token is invalid or expired");
  });

  it("revokes access after logout", () => {
    const sessionService = new SessionService();
    const session = sessionService.issueSessionForUser(demoUser);

    sessionService.revokeSessionByRefreshToken(session.refreshToken);

    expect(() => sessionService.resolveUserFromAccessToken(session.accessToken)).toThrow(
      "Access token is invalid or expired",
    );
  });
});
