export type AuthProviderConfig = {
  googleClientId: string;
  googleClientSecret: string;
  googleRedirectUri: string;
  googleScopes: string[];
};

const DEFAULT_SCOPES = ["openid", "email", "profile"];

export function loadAuthProviderConfig(
  env: NodeJS.ProcessEnv = process.env,
): AuthProviderConfig {
  const googleClientId = env.GOOGLE_OAUTH_CLIENT_ID?.trim() ?? "";
  const googleClientSecret = env.GOOGLE_OAUTH_CLIENT_SECRET?.trim() ?? "";
  const googleRedirectUri = env.GOOGLE_OAUTH_REDIRECT_URI?.trim() ?? "";
  const rawScopes = env.GOOGLE_OAUTH_SCOPES?.trim();

  const missing: string[] = [];
  if (!googleClientId) missing.push("GOOGLE_OAUTH_CLIENT_ID");
  if (!googleClientSecret) missing.push("GOOGLE_OAUTH_CLIENT_SECRET");
  if (!googleRedirectUri) missing.push("GOOGLE_OAUTH_REDIRECT_URI");

  if (missing.length > 0) {
    throw new Error(`Missing required OAuth config: ${missing.join(", ")}`);
  }

  return {
    googleClientId,
    googleClientSecret,
    googleRedirectUri,
    googleScopes: rawScopes
      ? rawScopes
          .split(",")
          .map((scope) => scope.trim())
          .filter(Boolean)
      : DEFAULT_SCOPES,
  };
}
