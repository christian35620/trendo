import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { type Prisma, type User } from "#prisma/client";

export type UpsertUserByEmailInput = {
  email: string;
  name: string;
  avatarUrl?: string | null;
  role?: Prisma.UserCreateInput["role"];
};

@Injectable()
export class UsersRepository {
  // Prisma access stays in repositories; callers should come through domain services.
  constructor(private readonly prisma: PrismaService) {}

  findById(id: string): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { id } });
  }

  findByEmail(email: string): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { email: normalizeEmail(email) } });
  }

  upsertByEmail(input: UpsertUserByEmailInput): Promise<User> {
    const normalizedEmail = normalizeEmail(input.email);

    return this.prisma.user.upsert({
      where: { email: normalizedEmail },
      update: {
        name: input.name,
        avatarUrl: input.avatarUrl ?? null,
        role: input.role,
      },
      create: {
        email: normalizedEmail,
        name: input.name,
        avatarUrl: input.avatarUrl ?? null,
        role: input.role,
      },
    });
  }
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}
