import { describe, expect, it } from "vitest";
import { loadAuthProviderConfig } from "../src/config/auth-provider.config";

describe("loadAuthProviderConfig", () => {
  it("loads required fields and default scopes", () => {
    const config = loadAuthProviderConfig({
      GOOGLE_OAUTH_CLIENT_ID: "client-id",
      GOOGLE_OAUTH_CLIENT_SECRET: "client-secret",
      GOOGLE_OAUTH_REDIRECT_URI: "http://localhost:3000/auth/google/callback",
    });

    expect(config.googleClientId).toBe("client-id");
    expect(config.googleScopes).toEqual(["openid", "email", "profile"]);
  });

  it("throws when required values are missing", () => {
    expect(() => loadAuthProviderConfig({})).toThrow("Missing required OAuth config");
  });
});
