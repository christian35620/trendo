import { spawnSync } from "node:child_process";

const testDatabaseUrl = process.env.TEST_DATABASE_URL ?? "postgresql://postgres:postgres@localhost:5433/trendo_test?schema=public";
const env = {
  ...process.env,
  DATABASE_URL: testDatabaseUrl,
  RUN_DB_INTEGRATION: "1",
};

const result = spawnSync(
  "pnpm",
  [
    "exec",
    "vitest",
    "run",
    "test/db/oauth-accounts.repository.db.integration.spec.ts",
    "test/db/youtube-videos.repository.db.integration.spec.ts",
  ],
  {
    stdio: "inherit",
    env,
    shell: process.platform === "win32",
  },
);

if (result.status !== 0) {
  process.exit(result.status ?? 1);
}
