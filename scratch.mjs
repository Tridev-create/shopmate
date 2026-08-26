import { PrismaClient } from '@prisma/client';
import { config } from 'dotenv';
config();

const prisma = new PrismaClient();

async function main() {
  try {
    console.log("Dropping default...");
    await prisma.$executeRawUnsafe(`ALTER TABLE "Product" ALTER COLUMN "status" DROP DEFAULT;`);

    console.log("Altering column...");
    await prisma.$executeRawUnsafe(`ALTER TABLE "Product" ALTER COLUMN "status" TYPE "ProductStatus_new" USING "status"::text::"ProductStatus_new";`);
    
    console.log("Renaming types...");
    try {
      await prisma.$executeRawUnsafe(`ALTER TYPE "ProductStatus" RENAME TO "ProductStatus_old";`);
    } catch(e) { console.log("Rename old failed:", e.message); }

    await prisma.$executeRawUnsafe(`ALTER TYPE "ProductStatus_new" RENAME TO "ProductStatus";`);
    await prisma.$executeRawUnsafe(`DROP TYPE "ProductStatus_old";`);

    console.log("Setting default back...");
    await prisma.$executeRawUnsafe(`ALTER TABLE "Product" ALTER COLUMN "status" SET DEFAULT 'AVAILABLE'::"ProductStatus";`);

    console.log("Done!");
  } catch (e) {
    console.error("Error:", e);
  } finally {
    await prisma.$disconnect();
  }
}

main();
