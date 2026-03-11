## Backend setup

This service uses NestJS + Prisma with a PostgreSQL datasource.

### Required environment variables

- `DATABASE_URL`: PostgreSQL connection string used by Prisma.
- `GOOGLE_OAUTH_CLIENT_ID`: Google OAuth client id.
- `GOOGLE_OAUTH_CLIENT_SECRET`: Google OAuth client secret.
- `GOOGLE_OAUTH_REDIRECT_URI`: OAuth callback URL exposed by this API.

### Optional environment variables

- `GOOGLE_OAUTH_SCOPES`: Comma-separated scopes (default: `openid,email,profile`).
- `ADMIN_EMAIL`: Seeded admin email (default: `admin@trendo.local`).
- `ADMIN_NAME`: Seeded admin display name (default: `Trendo Admin`).
- `ADMIN_AVATAR_URL`: Optional seeded admin avatar URL.

### Prisma commands

- Generate Prisma client:

```bash
pnpm run prisma:generate
```

- Validate Prisma schema:

```bash
pnpm run prisma:validate
```

- Create/apply a local development migration:

```bash
pnpm run prisma:migrate:dev -- --name <migration_name>
```

- Apply committed migrations (CI/staging/prod style):

```bash
pnpm run prisma:migrate:deploy
```

- Run seed script:

```bash
pnpm run prisma:seed
```

### DB-backed verification (local/CI)

Default DB test URL used by helper scripts:

- `postgresql://postgres:postgres@localhost:5433/trendo_test?schema=public`

You can override it with `TEST_DATABASE_URL`.

- Start disposable Postgres for verification:

```bash
pnpm run db:test:up
```

- Apply migrations + seed against test DB URL:

```bash
pnpm run db:test:prepare
```

`db:test:prepare` now waits for Postgres readiness before running Prisma commands.
Tune retries with `DB_READY_RETRIES` (default `10`) and `DB_READY_DELAY_MS` (default `2000`).

- Run DB-backed idempotency integration assertion:

```bash
pnpm run test:integration:db
```

- Run full DB verification batch (prepare + DB integration assertion):

```bash
pnpm run verify:db
```

- Stop disposable Postgres and remove volume:

```bash
pnpm run db:test:down
```
