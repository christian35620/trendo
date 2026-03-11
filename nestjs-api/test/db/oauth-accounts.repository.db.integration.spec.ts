import { OAuthProvider, Prisma } from "#prisma/client";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { OAuthAccountsRepository } from "../../src/oauth-accounts/oauth-accounts.repository";
import { PrismaService } from "../../src/prisma/prisma.service";

const describeDb = process.env.RUN_DB_INTEGRATION === "1" ? describe : describe.skip;

describeDb("OAuthAccountsRepository DB integration", () => {
  const providerAccountId = `acct-db-${Date.now()}`;
  let prisma: PrismaService;
  let repository: OAuthAccountsRepository;
  let userId = "";
  let isConnected = false;

  beforeAll(async () => {
    prisma = new PrismaService();
    await prisma.$connect();
    isConnected = true;
    repository = new OAuthAccountsRepository(prisma);

    await prisma.oAuthAccount.deleteMany({
      where: {
        provider: OAuthProvider.GOOGLE,
        providerAccountId,
      },
    });

    const user = await prisma.user.create({
      data: {
        email: `db-integration-${Date.now()}@example.com`,
        name: "DB Integration User",
      },
    });
    userId = user.id;
  });

  afterAll(async () => {
    if (!prisma || !isConnected) {
      return;
    }

    await prisma.oAuthAccount.deleteMany({
      where: {
        provider: OAuthProvider.GOOGLE,
        providerAccountId,
      },
    });
    if (userId) {
      await prisma.user.delete({ where: { id: userId } });
    }
    await prisma.$disconnect();
  });

  it("keeps one row for replayed provider/account and rejects direct duplicates", async () => {
    const firstWrite = await repository.upsertByProviderAccount({
      userId,
      provider: OAuthProvider.GOOGLE,
      providerAccountId,
      accessTokenEncrypted: "token-1",
      refreshTokenEncrypted: "refresh-1",
      scope: "openid email profile",
    });

    const replayWrite = await repository.upsertByProviderAccount({
      userId,
      provider: OAuthProvider.GOOGLE,
      providerAccountId,
      accessTokenEncrypted: "token-2",
      refreshTokenEncrypted: "refresh-2",
      scope: "openid email profile",
    });

    const persistedRows = await prisma.oAuthAccount.findMany({
      where: {
        provider: OAuthProvider.GOOGLE,
        providerAccountId,
      },
    });

    expect(replayWrite.id).toBe(firstWrite.id);
    expect(replayWrite.accessTokenEncrypted).toBe("token-2");
    expect(persistedRows).toHaveLength(1);

    await expect(
      prisma.oAuthAccount.create({
        data: {
          userId,
          provider: OAuthProvider.GOOGLE,
          providerAccountId,
          accessTokenEncrypted: "dup-token",
          refreshTokenEncrypted: "dup-refresh",
          scope: "openid",
        },
      }),
    ).rejects.toMatchObject({ code: "P2002" } satisfies Partial<Prisma.PrismaClientKnownRequestError>);
  });
});
