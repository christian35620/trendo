import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthIdentityService } from "../src/auth/auth-identity.service";
import { AuthService } from "../src/auth/auth.service";
import { GoogleOAuthService } from "../src/auth/providers/google-oauth.service";
import { OAuthStateStore } from "../src/auth/oauth-state.store";
import { SessionService } from "../src/auth/session/session.service";

describe("AuthService", () => {
  beforeEach(() => {
    process.env.GOOGLE_OAUTH_CLIENT_ID = "client-id";
    process.env.GOOGLE_OAUTH_CLIENT_SECRET = "client-secret";
    process.env.GOOGLE_OAUTH_REDIRECT_URI = "http://localhost:3000/auth/google/callback";
  });

  it("starts OAuth and returns redirect URL", () => {
    const resolveOrCreateFromGoogle = vi.fn().mockResolvedValue({
      providerAccountId: "acct",
      email: "user@example.com",
      name: "User",
    });
    const authService = new AuthService(
      new GoogleOAuthService(),
      new OAuthStateStore(),
      new SessionService(),
      createAuthIdentityServiceStub({ resolveOrCreateFromGoogle }),
    );

    const result = authService.startGoogleOAuth();
    expect(result.state.length).toBeGreaterThan(10);
    expect(result.authorizationUrl).toContain("accounts.google.com");
    expect(result.authorizationUrl).toContain(`state=${result.state}`);
  });

  it("rejects callback when state is not known", async () => {
    const resolveOrCreateFromGoogle = vi.fn();
    const authService = new AuthService(
      new GoogleOAuthService(),
      new OAuthStateStore(),
      new SessionService(),
      createAuthIdentityServiceStub({ resolveOrCreateFromGoogle }),
    );

    await expect(authService.handleGoogleOAuthCallback("test:acct:user@example.com:User", "bad-state")).rejects.toThrow(
      "OAuth callback state is invalid",
    );
    expect(resolveOrCreateFromGoogle).not.toHaveBeenCalled();
  });

  it("rejects callback when parameters are missing before identity persistence", async () => {
    const resolveOrCreateFromGoogle = vi.fn();
    const authService = new AuthService(
      new GoogleOAuthService(),
      new OAuthStateStore(),
      new SessionService(),
      createAuthIdentityServiceStub({ resolveOrCreateFromGoogle }),
    );

    await expect(authService.handleGoogleOAuthCallback(undefined, "some-state")).rejects.toThrow(
      "Missing callback parameters",
    );
    expect(resolveOrCreateFromGoogle).not.toHaveBeenCalled();
  });

  it("issues session when callback state and code are valid", async () => {
    const resolveOrCreateFromGoogle = vi.fn().mockResolvedValue({
      providerAccountId: "acct",
      email: "user@example.com",
      name: "User",
    });
    const oauthStateStore = new OAuthStateStore();
    const authService = new AuthService(
      new GoogleOAuthService(),
      oauthStateStore,
      new SessionService(),
      createAuthIdentityServiceStub({ resolveOrCreateFromGoogle }),
    );

    const { state } = authService.startGoogleOAuth();
    const result = await authService.handleGoogleOAuthCallback("test:acct:user@example.com:User", state);

    expect(result.user.email).toBe("user@example.com");
    expect(resolveOrCreateFromGoogle).toHaveBeenCalledWith({
      providerAccountId: "acct",
      email: "user@example.com",
      name: "User",
    });
    expect(result.session.accessToken).toBeTruthy();
    expect(result.session.refreshToken).toBeTruthy();
  });

  it("creates persisted identity on first successful login", async () => {
    const resolveOrCreateFromGoogle = vi.fn().mockResolvedValue({
      providerAccountId: "acct-new",
      email: "new@example.com",
      name: "New User",
    });
    const oauthStateStore = new OAuthStateStore();
    const authService = new AuthService(
      new GoogleOAuthService(),
      oauthStateStore,
      new SessionService(),
      createAuthIdentityServiceStub({ resolveOrCreateFromGoogle }),
    );

    const { state } = authService.startGoogleOAuth();
    const result = await authService.handleGoogleOAuthCallback("test:acct-new:new@example.com:New User", state);

    expect(resolveOrCreateFromGoogle).toHaveBeenCalledTimes(1);
    expect(result.user).toEqual({
      providerAccountId: "acct-new",
      email: "new@example.com",
      name: "New User",
    });
  });

  it("reuses persisted identity on returning login", async () => {
    const resolveOrCreateFromGoogle = vi
      .fn()
      .mockResolvedValueOnce({
        providerAccountId: "acct-returning",
        email: "returning@example.com",
        name: "Returning User",
      })
      .mockResolvedValueOnce({
        providerAccountId: "acct-returning",
        email: "returning@example.com",
        name: "Returning User",
      });
    const oauthStateStore = new OAuthStateStore();
    const authService = new AuthService(
      new GoogleOAuthService(),
      oauthStateStore,
      new SessionService(),
      createAuthIdentityServiceStub({ resolveOrCreateFromGoogle }),
    );

    const first = authService.startGoogleOAuth();
    const firstResult = await authService.handleGoogleOAuthCallback(
      "test:acct-returning:returning@example.com:Returning User",
      first.state,
    );

    const second = authService.startGoogleOAuth();
    const secondResult = await authService.handleGoogleOAuthCallback(
      "test:acct-returning:returning@example.com:Returning User",
      second.state,
    );

    expect(resolveOrCreateFromGoogle).toHaveBeenCalledTimes(2);
    expect(firstResult.user).toEqual(secondResult.user);
  });

  it("returns user for valid access token", async () => {
    const resolveOrCreateFromGoogle = vi.fn().mockResolvedValue({
      providerAccountId: "acct",
      email: "user@example.com",
      name: "User",
    });
    const oauthStateStore = new OAuthStateStore();
    const authService = new AuthService(
      new GoogleOAuthService(),
      oauthStateStore,
      new SessionService(),
      createAuthIdentityServiceStub({ resolveOrCreateFromGoogle }),
    );

    const { state } = authService.startGoogleOAuth();
    const result = await authService.handleGoogleOAuthCallback("test:acct:user@example.com:User", state);

    const user = authService.getCurrentUser(result.session.accessToken);
    expect(user.providerAccountId).toBe("acct");
  });

  it("rotates refresh token", async () => {
    const resolveOrCreateFromGoogle = vi.fn().mockResolvedValue({
      providerAccountId: "acct",
      email: "user@example.com",
      name: "User",
    });
    const oauthStateStore = new OAuthStateStore();
    const authService = new AuthService(
      new GoogleOAuthService(),
      oauthStateStore,
      new SessionService(),
      createAuthIdentityServiceStub({ resolveOrCreateFromGoogle }),
    );

    const { state } = authService.startGoogleOAuth();
    const result = await authService.handleGoogleOAuthCallback("test:acct:user@example.com:User", state);
    const refreshed = authService.refreshSession(result.session.refreshToken);

    expect(refreshed.refreshToken).not.toBe(result.session.refreshToken);
    expect(refreshed.user.email).toBe("user@example.com");
  });

  it("invalidates session after logout", async () => {
    const resolveOrCreateFromGoogle = vi.fn().mockResolvedValue({
      providerAccountId: "acct",
      email: "user@example.com",
      name: "User",
    });
    const oauthStateStore = new OAuthStateStore();
    const authService = new AuthService(
      new GoogleOAuthService(),
      oauthStateStore,
      new SessionService(),
      createAuthIdentityServiceStub({ resolveOrCreateFromGoogle }),
    );

    const { state } = authService.startGoogleOAuth();
    const result = await authService.handleGoogleOAuthCallback("test:acct:user@example.com:User", state);

    authService.logout(result.session.refreshToken);

    expect(() => authService.getCurrentUser(result.session.accessToken)).toThrow("Access token is invalid or expired");
  });
});

function createAuthIdentityServiceStub(
  overrides: Partial<Pick<AuthIdentityService, "resolveOrCreateFromGoogle">> = {},
): AuthIdentityService {
  const resolveOrCreateFromGoogle =
    overrides.resolveOrCreateFromGoogle ??
    (async () => {
      throw new Error("resolveOrCreateFromGoogle must be explicitly stubbed in auth service tests");
    });

  return {
    resolveOrCreateFromGoogle,
  } as AuthIdentityService;
}
