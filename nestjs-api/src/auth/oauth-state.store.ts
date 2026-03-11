import { Injectable } from "@nestjs/common";
import { randomUUID } from "node:crypto";

@Injectable()
export class OAuthStateStore {
  private readonly validStates = new Set<string>();

  createState(): string {
    const state = randomUUID();
    this.validStates.add(state);
    return state;
  }

  consumeState(state: string): boolean {
    if (!this.validStates.has(state)) {
      return false;
    }

    this.validStates.delete(state);
    return true;
  }
}
