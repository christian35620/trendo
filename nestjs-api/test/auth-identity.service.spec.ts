import { OAuthProvider, UserRole } from "#prisma/client";
import { describe, expect, it, vi } from "vitest";
import { AuthIdentityService } from "../src/auth/auth-identity.service";
import { OAuthAccountsService } from "../src/oauth-accounts/oauth-accounts.service";
import { UsersService } from "../src/users/users.service";

describe("AuthIdentityService", () => {
  it("resolves callback profile into persisted user and oauth account", async () => {
    const upsertByEmail = vi.fn().mockResolvedValue({
      id: "user-1",
      email: "user@example.com",
      name: "Test User",
      avatarUrl: null,
      role: UserRole.USER,
    });
    const upsertByProviderAccount = vi.fn().mockResolvedValue({
      id: "oauth-1",
      userId: "user-1",
      provider: OAuthProvider.GOOGLE,
      providerAccountId: "acct-123",
      accessTokenEncrypted: "",
      refreshTokenEncrypted: "",
      scope: "",
      tokenExpiresAt: null,
    });

    const service = new AuthIdentityService(
      {
        upsertByEmail,
      } as unknown as UsersService,
      {
        upsertByProviderAccount,
      } as unknown as OAuthAccountsService,
    );

    const result = await service.resolveOrCreateFromGoogle({
      providerAccountId: "acct-123",
      email: "user@example.com",
      name: "Test User",
    });

    expect(upsertByEmail).toHaveBeenCalledWith({
      email: "user@example.com",
      name: "Test User",
      avatarUrl: null,
    });
    expect(upsertByProviderAccount).toHaveBeenCalledWith({
      userId: "user-1",
      provider: OAuthProvider.GOOGLE,
      providerAccountId: "acct-123",
    });
    expect(result).toEqual({
      providerAccountId: "acct-123",
      email: "user@example.com",
      name: "Test User",
    });
  });
});
