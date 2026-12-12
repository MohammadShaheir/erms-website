/**
 * Runs before `next build` on Vercel production deploys:
 *   1. `prisma db push` syncs the database schema with prisma/schema.prisma.
 *      It refuses changes that would delete data (no --accept-data-loss), so
 *      such a change fails the build and the current site stays live.
 *   2. Pending one-time data migrations (prisma/dataMigrations.ts).
 * Preview and local builds skip this, so branches never touch the live DB.
 */
import { execSync } from "node:child_process";
import { PrismaClient } from "@prisma/client";
import { runDataMigrations } from "../prisma/dataMigrations";

async function main() {
  if (process.env.VERCEL_ENV !== "production") {
    console.log(`[db] skipped (VERCEL_ENV=${process.env.VERCEL_ENV ?? "unset"}); runs on production deploys only`);
    return;
  }
  if (!process.env.DATABASE_URL) throw new Error("[db] DATABASE_URL is not set");

  // db push uses DIRECT_URL (schema.prisma); fall back to DATABASE_URL if it isn't set.
  const env = { ...process.env, DIRECT_URL: process.env.DIRECT_URL || process.env.DATABASE_URL };
  console.log("[db] syncing schema…");
  execSync("npx prisma db push --skip-generate", { stdio: "inherit", env });

  const db = new PrismaClient();
  try {
    await runDataMigrations(db);
  } finally {
    await db.$disconnect();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
