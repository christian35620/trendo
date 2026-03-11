import { PrismaClient, UserRole } from "#prisma/client";

const prisma = new PrismaClient();

async function main() {
  const email = (process.env.ADMIN_EMAIL ?? "admin@trendo.local").trim();
  const name = (process.env.ADMIN_NAME ?? "Trendo Admin").trim();
  const avatarUrl = process.env.ADMIN_AVATAR_URL?.trim() || null;

  await prisma.user.upsert({
    where: { email },
    update: {
      name,
      avatarUrl,
      role: UserRole.ADMIN,
    },
    create: {
      email,
      name,
      avatarUrl,
      role: UserRole.ADMIN,
    },
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
