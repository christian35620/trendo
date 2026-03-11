import { spawnSync } from "node:child_process";

const testDatabaseUrl = process.env.TEST_DATABASE_URL ?? "postgresql://postgres:postgres@localhost:5433/trendo_test?schema=public";
const readinessRetries = Number.parseInt(process.env.DB_READY_RETRIES ?? "10", 10);
const readinessDelayMs = Number.parseInt(process.env.DB_READY_DELAY_MS ?? "2000", 10);
const env = {
  ...process.env,
  DATABASE_URL: testDatabaseUrl,
};

waitForDatabaseReady();
run("pnpm", ["exec", "prisma", "migrate", "deploy"], env);
run("pnpm", ["exec", "prisma", "db", "seed"], env);

function waitForDatabaseReady() {
  for (let attempt = 1; attempt <= readinessRetries; attempt += 1) {
    const probeResult = spawnSync(
      "pnpm",
      ["exec", "prisma", "db", "execute", "--stdin"],
      {
        input: "SELECT 1;",
        stdio: ["pipe", "ignore", "ignore"],
        env,
        shell: process.platform === "win32",
      },
    );

    if (probeResult.status === 0) {
      return;
    }

    if (attempt < readinessRetries) {
      sleep(readinessDelayMs);
    }
  }

  console.error(
    `Test database did not become ready after ${readinessRetries} attempts (${readinessDelayMs}ms delay).`,
  );
  process.exit(1);
}

function sleep(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

function run(command, args, commandEnv) {
  const result = spawnSync(command, args, {
    stdio: "inherit",
    env: commandEnv,
    shell: process.platform === "win32",
  });

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}
