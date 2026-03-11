import { Injectable } from "@nestjs/common";
import { type User } from "#prisma/client";
import { type UpsertUserByEmailInput, UsersRepository } from "./users.repository";

@Injectable()
export class UsersService {
  // Feature services should depend on this domain service, not Prisma directly.
  constructor(private readonly usersRepository: UsersRepository) {}

  getById(id: string): Promise<User | null> {
    return this.usersRepository.findById(id);
  }

  getByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findByEmail(email);
  }

  upsertByEmail(input: UpsertUserByEmailInput): Promise<User> {
    return this.usersRepository.upsertByEmail(input);
  }
}
