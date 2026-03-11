import { Injectable } from "@nestjs/common";
import { type OAuthAccount, type OAuthProvider } from "#prisma/client";
import { type UpsertOAuthAccountInput, OAuthAccountsRepository } from "./oauth-accounts.repository";

@Injectable()
export class OAuthAccountsService {
  // Feature services should depend on this domain service, not Prisma directly.
  constructor(private readonly oauthAccountsRepository: OAuthAccountsRepository) {}

  getByProviderAccount(provider: OAuthProvider, providerAccountId: string): Promise<OAuthAccount | null> {
    return this.oauthAccountsRepository.findByProviderAccount(provider, providerAccountId);
  }

  getByUser(userId: string): Promise<OAuthAccount[]> {
    return this.oauthAccountsRepository.listByUserId(userId);
  }

  getByProvider(provider: OAuthProvider): Promise<OAuthAccount[]> {
    return this.oauthAccountsRepository.listByProvider(provider);
  }

  upsertByProviderAccount(input: UpsertOAuthAccountInput): Promise<OAuthAccount> {
    return this.oauthAccountsRepository.upsertByProviderAccount(input);
  }
}
