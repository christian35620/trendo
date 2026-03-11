import { UnauthorizedException, createParamDecorator, type ExecutionContext } from "@nestjs/common";
import type { AuthUser } from "./session/session.service";

type RequestWithAuthUser = {
  authUser?: AuthUser;
};

export const AuthUserContext = createParamDecorator((_data: unknown, context: ExecutionContext): AuthUser => {
  const request = context.switchToHttp().getRequest<RequestWithAuthUser>();
  if (!request.authUser) {
    throw new UnauthorizedException("Access token is required");
  }

  return request.authUser;
});
