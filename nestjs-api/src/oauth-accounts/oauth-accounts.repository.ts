import { Injectable } from "@nestjs/common";
import { type OAuthAccount, type OAuthProvider } from "#prisma/client";
import { PrismaService } from "../prisma/prisma.service";

export type UpsertOAuthAccountInput = {
  userId: string;
  provider: OAuthProvider;
  providerAccountId: string;
  accessTokenEncrypted?: string;
  refreshTokenEncrypted?: string;
  scope?: string;
  tokenExpiresAt?: Date | null;
};

@Injectable()
export class OAuthAccountsRepository {
  // Prisma access stays in repositories; callers should come through domain services.
  constructor(private readonly prisma: PrismaService) {}

  findByProviderAccount(provider: OAuthProvider, providerAccountId: string): Promise<OAuthAccount | null> {
    return this.prisma.oAuthAccount.findUnique({
      where: {
        provider_providerAccountId: {
          provider,
          providerAccountId,
        },
      },
    });
  }

  listByUserId(userId: string): Promise<OAuthAccount[]> {
    return this.prisma.oAuthAccount.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });
  }

  listByProvider(provider: OAuthProvider): Promise<OAuthAccount[]> {
    return this.prisma.oAuthAccount.findMany({
      where: { provider },
      orderBy: { createdAt: "desc" },
    });
  }

  async upsertByProviderAccount(input: UpsertOAuthAccountInput): Promise<OAuthAccount> {
    const existing = await this.findByProviderAccount(input.provider, input.providerAccountId);
    const scope = normalizeScope(input.scope);

    if (existing) {
      return this.prisma.oAuthAccount.update({
        where: { id: existing.id },
        data: {
          userId: input.userId,
          accessTokenEncrypted: input.accessTokenEncrypted,
          refreshTokenEncrypted: input.refreshTokenEncrypted,
          scope,
          tokenExpiresAt: input.tokenExpiresAt,
        },
      });
    }

    return this.prisma.oAuthAccount.create({
      data: {
        userId: input.userId,
        provider: input.provider,
        providerAccountId: input.providerAccountId,
        accessTokenEncrypted: input.accessTokenEncrypted ?? "",
        refreshTokenEncrypted: input.refreshTokenEncrypted ?? "",
        scope,
        tokenExpiresAt: input.tokenExpiresAt,
      },
    });
  }
}

function normalizeScope(scope: string | undefined): string {
  return scope?.trim() ?? "";
}
