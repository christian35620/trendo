import { InternalServerErrorException, UnauthorizedException } from "@nestjs/common";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { createAuthTestApp } from "./helpers/auth-test-app";
import { expectCookieAttrs, findCookie, normalizeSetCookieHeaders, parseSetCookieHeaders } from "./helpers/cookie-contract";

const AUTHORIZATION_URL = "https://accounts.google.com/o/oauth2/v2/auth?state=test-state";
const TEST_USER = {
  providerAccountId: "acct-123",
  email: "user@example.com",
  name: "Test User",
};

describe("AuthController integration contracts", () => {
  const originalGoogleClientId = process.env.GOOGLE_OAUTH_CLIENT_ID;
  const originalGoogleClientSecret = process.env.GOOGLE_OAUTH_CLIENT_SECRET;
  const originalGoogleRedirectUri = process.env.GOOGLE_OAUTH_REDIRECT_URI;

  beforeEach(() => {
    process.env.GOOGLE_OAUTH_CLIENT_ID = "client-id";
    process.env.GOOGLE_OAUTH_CLIENT_SECRET = "client-secret";
    process.env.GOOGLE_OAUTH_REDIRECT_URI = "http://localhost:3000/auth/google/callback";
  });

  afterEach(() => {
    process.env.GOOGLE_OAUTH_CLIENT_ID = originalGoogleClientId;
    process.env.GOOGLE_OAUTH_CLIENT_SECRET = originalGoogleClientSecret;
    process.env.GOOGLE_OAUTH_REDIRECT_URI = originalGoogleRedirectUri;
  });

  it("GET /auth/google/start redirects and sets oauth_state cookie contract", async () => {
    const authApp = await createAuthTestApp({
      startGoogleOAuth: () => ({
        state: "state-token-123",
        authorizationUrl: AUTHORIZATION_URL,
      }),
    });

    try {
      const response = await authApp.request.get("/auth/google/start");
      expect(response.status).toBe(302);
      expect(response.headers.location).toBe(AUTHORIZATION_URL);

      const cookies = parseSetCookieHeaders(normalizeSetCookieHeaders(response.headers["set-cookie"]));
      const oauthStateCookie = findCookie(cookies, "oauth_state");

      expect(oauthStateCookie).toBeDefined();
      expect(oauthStateCookie?.value.length).toBeGreaterThan(0);
      expectCookieAttrs(oauthStateCookie!, {
        httpOnly: true,
        secure: true,
        sameSite: "Lax",
      });
    } finally {
      await authApp.close();
    }
  });

  it("GET /auth/google/callback returns session payload and refresh_token cookie contract", async () => {
    const authApp = await createAuthTestApp({
      handleGoogleOAuthCallback: async () => ({
        user: TEST_USER,
        session: {
          user: TEST_USER,
          accessToken: "access-token-123",
          refreshToken: "refresh-token-123",
          accessTokenExpiresAt: "2031-01-01T00:15:00.000Z",
          refreshTokenExpiresAt: "2031-01-31T00:00:00.000Z",
        },
      }),
    });

    try {
      const response = await authApp.request.get("/auth/google/callback").query({
        code: "oauth-code",
        state: "oauth-state",
      });

      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        user: TEST_USER,
        accessToken: "access-token-123",
        accessTokenExpiresAt: "2031-01-01T00:15:00.000Z",
      });
      expectObjectKeys(response.body, ["user", "accessToken", "accessTokenExpiresAt"]);
      expectObjectKeys(response.body.user, ["providerAccountId", "email", "name"]);
      expectValidIsoTimestamp(response.body.accessTokenExpiresAt);

      const cookies = parseSetCookieHeaders(normalizeSetCookieHeaders(response.headers["set-cookie"]));
      const refreshTokenCookie = findCookie(cookies, "refresh_token");

      expect(refreshTokenCookie).toBeDefined();
      expect(refreshTokenCookie?.value.length).toBeGreaterThan(0);
      expectCookieAttrs(refreshTokenCookie!, {
        httpOnly: true,
        secure: true,
        sameSite: "Strict",
        path: "/auth",
        hasExpires: true,
      });
    } finally {
      await authApp.close();
    }
  });

  it("POST /auth/refresh returns rotated session payload and refresh_token cookie contract", async () => {
    const authApp = await createAuthTestApp({
      refreshSession: () => ({
        user: TEST_USER,
        accessToken: "rotated-access-token",
        refreshToken: "rotated-refresh-token",
        accessTokenExpiresAt: "2031-01-01T01:00:00.000Z",
        refreshTokenExpiresAt: "2031-01-31T01:00:00.000Z",
      }),
    });

    try {
      const response = await authApp.request.post("/auth/refresh").set("Cookie", "refresh_token=existing-refresh-token");

      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        user: TEST_USER,
        accessToken: "rotated-access-token",
        accessTokenExpiresAt: "2031-01-01T01:00:00.000Z",
      });
      expectObjectKeys(response.body, ["user", "accessToken", "accessTokenExpiresAt"]);
      expectObjectKeys(response.body.user, ["providerAccountId", "email", "name"]);
      expectValidIsoTimestamp(response.body.accessTokenExpiresAt);

      const cookies = parseSetCookieHeaders(normalizeSetCookieHeaders(response.headers["set-cookie"]));
      const refreshTokenCookie = findCookie(cookies, "refresh_token");

      expect(refreshTokenCookie).toBeDefined();
      expect(refreshTokenCookie?.value.length).toBeGreaterThan(0);
      expectCookieAttrs(refreshTokenCookie!, {
        httpOnly: true,
        secure: true,
        sameSite: "Strict",
        path: "/auth",
        hasExpires: true,
      });
    } finally {
      await authApp.close();
    }
  });

  it("POST /auth/logout returns 204 and clears refresh_token cookie contract", async () => {
    const authApp = await createAuthTestApp({
      logout: () => undefined,
    });

    try {
      const response = await authApp.request.post("/auth/logout").set("Cookie", "refresh_token=existing-refresh-token");

      expect(response.status).toBe(204);
      expect(response.text).toBe("");

      const cookies = parseSetCookieHeaders(normalizeSetCookieHeaders(response.headers["set-cookie"]));
      const refreshTokenCookie = findCookie(cookies, "refresh_token");

      expect(refreshTokenCookie).toBeDefined();
      expect(refreshTokenCookie?.value).toBe("");
      expectCookieAttrs(refreshTokenCookie!, {
        httpOnly: true,
        secure: true,
        sameSite: "Strict",
        path: "/auth",
        hasExpires: true,
      });
    } finally {
      await authApp.close();
    }
  });

  it("GET /auth/me returns canonical authenticated response shape", async () => {
    const authApp = await createAuthTestApp({
      getCurrentUser: () => TEST_USER,
    });

    try {
      const response = await authApp.request.get("/auth/me").set("Authorization", "Bearer access-token-123");

      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        user: TEST_USER,
      });
      expectObjectKeys(response.body, ["user"]);
      expectObjectKeys(response.body.user, ["providerAccountId", "email", "name"]);
    } finally {
      await authApp.close();
    }
  });

  it("GET /auth/google/callback is idempotent for callback replay", async () => {
    const persistedUsersByProviderAccountId = new Map<string, typeof TEST_USER>();
    const trackedStates = new Set<string>();
    let generatedStateCounter = 0;
    let userCreateCount = 0;
    let oauthAccountCreateCount = 0;

    const authApp = await createAuthTestApp(
      {},
      {
        useRealAuthService: true,
        providerOverrides: {
          googleOAuthService: {
            buildAuthorizationUrl: (state) => `https://accounts.google.com/o/oauth2/v2/auth?state=${state}`,
            exchangeCodeForProfile: async (code) => {
              const parts = code.split(":");
              return {
                providerAccountId: parts[1],
                email: parts[2],
                name: parts[3],
              };
            },
          },
          oauthStateStore: {
            createState: () => {
              generatedStateCounter += 1;
              const state = `replay-state-${generatedStateCounter}`;
              trackedStates.add(state);
              return state;
            },
            consumeState: (state) => {
              const exists = trackedStates.has(state);
              if (exists) {
                trackedStates.delete(state);
              }

              return exists;
            },
          },
          authIdentityService: {
            resolveOrCreateFromGoogle: async (profile) => {
              const existing = persistedUsersByProviderAccountId.get(profile.providerAccountId);
              if (existing) {
                return existing;
              }

              const created = {
                providerAccountId: profile.providerAccountId,
                email: profile.email,
                name: profile.name,
              };
              persistedUsersByProviderAccountId.set(profile.providerAccountId, created);
              userCreateCount += 1;
              oauthAccountCreateCount += 1;
              return created;
            },
          },
          sessionService: {
            issueSessionFromValidatedCallback: (_isCallbackValidated, user) => ({
              user,
              accessToken: `access-${generatedStateCounter}`,
              refreshToken: `refresh-${generatedStateCounter}`,
              accessTokenExpiresAt: "2031-01-01T00:15:00.000Z",
              refreshTokenExpiresAt: "2031-01-31T00:00:00.000Z",
            }),
          },
        },
      },
    );

    try {
      const startResponseOne = await authApp.request.get("/auth/google/start");
      const startCookiesOne = parseSetCookieHeaders(normalizeSetCookieHeaders(startResponseOne.headers["set-cookie"]));
      const oauthStateOne = findCookie(startCookiesOne, "oauth_state")?.value;

      const callbackResponseOne = await authApp.request.get("/auth/google/callback").query({
        code: "test:acct-replay:user@example.com:Replay User",
        state: oauthStateOne,
      });

      const startResponseTwo = await authApp.request.get("/auth/google/start");
      const startCookiesTwo = parseSetCookieHeaders(normalizeSetCookieHeaders(startResponseTwo.headers["set-cookie"]));
      const oauthStateTwo = findCookie(startCookiesTwo, "oauth_state")?.value;

      const callbackResponseTwo = await authApp.request.get("/auth/google/callback").query({
        code: "test:acct-replay:user@example.com:Replay User",
        state: oauthStateTwo,
      });

      expect(callbackResponseOne.status).toBe(200);
      expect(callbackResponseTwo.status).toBe(200);
      expect(callbackResponseOne.body.user).toEqual(callbackResponseTwo.body.user);
      expect(persistedUsersByProviderAccountId.size).toBe(1);
      expect(userCreateCount).toBe(1);
      expect(oauthAccountCreateCount).toBe(1);
    } finally {
      await authApp.close();
    }
  });

  it("GET /auth/google/callback rejects missing callback params and does not issue refresh_token cookie", async () => {
    const authApp = await createAuthTestApp({
      handleGoogleOAuthCallback: async (code, state) => {
        if (!code || !state) {
          throw new UnauthorizedException("Missing callback parameters");
        }

        throw new UnauthorizedException("OAuth callback state is invalid");
      },
    });

    try {
      const response = await authApp.request.get("/auth/google/callback").query({
        state: "oauth-state",
      });

      expect(response.status).toBe(401);
      expect(response.body).toEqual({
        message: "Missing callback parameters",
        error: "Unauthorized",
        statusCode: 401,
      });

      const cookies = parseSetCookieHeaders(normalizeSetCookieHeaders(response.headers["set-cookie"]));
      const refreshTokenCookie = findCookie(cookies, "refresh_token");
      expect(refreshTokenCookie).toBeUndefined();
    } finally {
      await authApp.close();
    }
  });

  it("POST /auth/refresh rejects when refresh cookie is missing and does not rotate refresh_token cookie", async () => {
    const authApp = await createAuthTestApp({
      refreshSession: (refreshToken) => {
        if (!refreshToken) {
          throw new UnauthorizedException("Refresh token is required");
        }

        throw new UnauthorizedException("Refresh token is invalid or expired");
      },
    });

    try {
      const response = await authApp.request.post("/auth/refresh");

      expect(response.status).toBe(401);
      expect(response.body).toEqual({
        message: "Refresh token is required",
        error: "Unauthorized",
        statusCode: 401,
      });

      const cookies = parseSetCookieHeaders(normalizeSetCookieHeaders(response.headers["set-cookie"]));
      const refreshTokenCookie = findCookie(cookies, "refresh_token");
      expect(refreshTokenCookie).toBeUndefined();
    } finally {
      await authApp.close();
    }
  });

  it("GET /auth/google/start returns error contract and does not mint oauth_state cookie on start failure", async () => {
    const authApp = await createAuthTestApp({
      startGoogleOAuth: () => {
        throw new InternalServerErrorException("OAuth start failed");
      },
    });

    try {
      const response = await authApp.request.get("/auth/google/start");

      expect(response.status).toBe(500);
      expect(response.body).toEqual({
        message: "OAuth start failed",
        error: "Internal Server Error",
        statusCode: 500,
      });

      const cookies = parseSetCookieHeaders(normalizeSetCookieHeaders(response.headers["set-cookie"]));
      const oauthStateCookie = findCookie(cookies, "oauth_state");
      expect(oauthStateCookie).toBeUndefined();
    } finally {
      await authApp.close();
    }
  });

  it("GET /auth/me returns unauthorized contract when auth context is missing", async () => {
    const authApp = await createAuthTestApp({
      getCurrentUser: () => {
        throw new UnauthorizedException("Access token is required");
      },
    });

    try {
      const response = await authApp.request.get("/auth/me");

      expect(response.status).toBe(401);
      expect(response.body).toEqual({
        message: "Access token is required",
        error: "Unauthorized",
        statusCode: 401,
      });

      const cookies = parseSetCookieHeaders(normalizeSetCookieHeaders(response.headers["set-cookie"]));
      const refreshTokenCookie = findCookie(cookies, "refresh_token");
      expect(refreshTokenCookie).toBeUndefined();
    } finally {
      await authApp.close();
    }
  });

  it("POST /auth/logout returns unauthorized contract when refresh cookie is missing", async () => {
    const authApp = await createAuthTestApp({
      logout: (refreshToken) => {
        if (!refreshToken) {
          throw new UnauthorizedException("Refresh token is required");
        }
      },
    });

    try {
      const response = await authApp.request.post("/auth/logout");

      expect(response.status).toBe(401);
      expect(response.body).toEqual({
        message: "Refresh token is required",
        error: "Unauthorized",
        statusCode: 401,
      });

      const cookies = parseSetCookieHeaders(normalizeSetCookieHeaders(response.headers["set-cookie"]));
      const refreshTokenCookie = findCookie(cookies, "refresh_token");
      expect(refreshTokenCookie).toBeUndefined();
    } finally {
      await authApp.close();
    }
  });
});

function expectValidIsoTimestamp(value: unknown): void {
  expect(typeof value).toBe("string");
  const parsedDate = new Date(value as string);
  expect(Number.isNaN(parsedDate.getTime())).toBe(false);
}

function expectObjectKeys(value: Record<string, unknown>, keys: string[]): void {
  expect(Object.keys(value).sort()).toEqual([...keys].sort());
}
