import { CanActivate, Inject, Injectable, type ExecutionContext } from "@nestjs/common";
import type { Request } from "express";
import type { AuthUser } from "./session/session.service";
import { AuthService } from "./auth.service";

type RequestWithAuthUser = Request & {
  authUser?: AuthUser;
};

@Injectable()
export class AuthSessionGuard implements CanActivate {
  constructor(@Inject(AuthService) private readonly authService: AuthService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<RequestWithAuthUser>();
    const accessToken = this.readBearerToken(request.headers.authorization);
    request.authUser = this.authService.getCurrentUser(accessToken);
    return true;
  }

  private readBearerToken(authorizationHeader: string | undefined): string | undefined {
    if (!authorizationHeader) {
      return undefined;
    }

    const [scheme, token] = authorizationHeader.split(" ");
    if (scheme?.toLowerCase() !== "bearer" || !token) {
      return undefined;
    }

    return token;
  }
}
