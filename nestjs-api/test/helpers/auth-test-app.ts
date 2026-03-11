import "reflect-metadata";
import { INestApplication } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import request from "supertest";
import { AuthController } from "../../src/auth/auth.controller";
import { AuthIdentityService } from "../../src/auth/auth-identity.service";
import type { CallbackResult } from "../../src/auth/auth.service";
import { AuthService } from "../../src/auth/auth.service";
import { OAuthStateStore } from "../../src/auth/oauth-state.store";
import { GoogleOAuthService, type GoogleProfile } from "../../src/auth/providers/google-oauth.service";
import type { AuthSession, AuthUser } from "../../src/auth/session/session.service";
import { SessionService } from "../../src/auth/session/session.service";

export type AuthServiceStub = {
  startGoogleOAuth: () => { state: string; authorizationUrl: string };
  handleGoogleOAuthCallback: (code: string | undefined, state: string | undefined) => Promise<CallbackResult>;
  getCurrentUser: (accessToken: string | undefined) => AuthUser;
  refreshSession: (refreshToken: string | undefined) => AuthSession;
  logout: (refreshToken: string | undefined) => void;
};

export type AuthTestApp = {
  app: INestApplication;
  request: ReturnType<typeof request>;
  close: () => Promise<void>;
  authService: AuthServiceStub;
};

type GoogleOAuthServiceStub = {
  buildAuthorizationUrl: (state: string) => string;
  exchangeCodeForProfile: (code: string) => Promise<GoogleProfile>;
};

type OAuthStateStoreStub = {
  createState: () => string;
  consumeState: (state: string) => boolean;
};

type AuthIdentityServiceStub = {
  resolveOrCreateFromGoogle: (profile: GoogleProfile) => Promise<AuthUser>;
};

type SessionServiceStub = {
  issueSessionFromValidatedCallback: (isCallbackValidated: boolean, user: AuthUser) => AuthSession;
  resolveUserFromAccessToken: (accessToken: string | undefined) => AuthUser;
  refreshSession: (refreshToken: string | undefined) => AuthSession;
  revokeSessionByRefreshToken: (refreshToken: string | undefined) => void;
};

export type AuthProviderOverrides = {
  googleOAuthService?: Partial<GoogleOAuthServiceStub>;
  oauthStateStore?: Partial<OAuthStateStoreStub>;
  authIdentityService?: Partial<AuthIdentityServiceStub>;
  sessionService?: Partial<SessionServiceStub>;
};

export type AuthTestAppOptions = {
  useRealAuthService?: boolean;
  providerOverrides?: AuthProviderOverrides;
};

function methodNotMocked(name: keyof AuthServiceStub): never {
  throw new Error(`AuthService stub method not implemented: ${name}`);
}

export async function createAuthTestApp(
  overrides: Partial<AuthServiceStub> = {},
  options: AuthTestAppOptions = {},
): Promise<AuthTestApp> {
  const authService: AuthServiceStub = {
    startGoogleOAuth: () => methodNotMocked("startGoogleOAuth"),
    handleGoogleOAuthCallback: async () => methodNotMocked("handleGoogleOAuthCallback"),
    getCurrentUser: () => methodNotMocked("getCurrentUser"),
    refreshSession: () => methodNotMocked("refreshSession"),
    logout: () => methodNotMocked("logout"),
    ...overrides,
  };

  let moduleBuilder = Test.createTestingModule({
    controllers: [AuthController],
    providers: [
      {
        provide: AuthService,
        useValue: authService,
      },
    ],
  });

  if (!options.useRealAuthService) {
    moduleBuilder = moduleBuilder.overrideProvider(AuthService).useValue(authService);
  } else {
    const providerOverrides = options.providerOverrides ?? {};
    const googleOAuthService: GoogleOAuthServiceStub = {
      buildAuthorizationUrl: () => methodNotMocked("startGoogleOAuth"),
      exchangeCodeForProfile: async () => methodNotMocked("handleGoogleOAuthCallback"),
      ...providerOverrides.googleOAuthService,
    };
    const oauthStateStore: OAuthStateStoreStub = {
      createState: () => methodNotMocked("startGoogleOAuth"),
      consumeState: () => methodNotMocked("handleGoogleOAuthCallback"),
      ...providerOverrides.oauthStateStore,
    };
    const authIdentityService: AuthIdentityServiceStub = {
      resolveOrCreateFromGoogle: async () => methodNotMocked("handleGoogleOAuthCallback"),
      ...providerOverrides.authIdentityService,
    };
    const sessionService: SessionServiceStub = {
      issueSessionFromValidatedCallback: () => methodNotMocked("handleGoogleOAuthCallback"),
      resolveUserFromAccessToken: () => methodNotMocked("getCurrentUser"),
      refreshSession: () => methodNotMocked("refreshSession"),
      revokeSessionByRefreshToken: () => methodNotMocked("logout"),
      ...providerOverrides.sessionService,
    };

    const realAuthService = new AuthService(
      googleOAuthService as unknown as GoogleOAuthService,
      oauthStateStore as unknown as OAuthStateStore,
      sessionService as unknown as SessionService,
      authIdentityService as unknown as AuthIdentityService,
    );

    moduleBuilder = Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: realAuthService,
        },
        {
          provide: GoogleOAuthService,
          useValue: googleOAuthService,
        },
        {
          provide: OAuthStateStore,
          useValue: oauthStateStore,
        },
        {
          provide: AuthIdentityService,
          useValue: authIdentityService,
        },
        {
          provide: SessionService,
          useValue: sessionService,
        },
      ],
    });
  }

  const moduleRef = await moduleBuilder.compile();

  const app = moduleRef.createNestApplication();
  const authController = moduleRef.get(AuthController, { strict: false });
  const boundAuthService = options.useRealAuthService
    ? (moduleRef.get(AuthService, { strict: false }) as unknown as AuthServiceStub)
    : authService;
  Reflect.set(authController as object, "authService", boundAuthService);
  await app.init();

  return {
    app,
    request: request(app.getHttpServer()),
    authService: boundAuthService,
    close: async () => {
      await app.close();
    },
  };
}
