/**
 * Runs pending one-time data migrations by hand (production deploys run them
 * automatically). Usage: npm run db:migrate-data
 */
import { PrismaClient } from "@prisma/client";
import { runDataMigrations } from "./dataMigrations";

const db = new PrismaClient();

runDataMigrations(db)
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
