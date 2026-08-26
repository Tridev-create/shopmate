BEGIN;

UPDATE "Product"
SET "status" = 'SOLD'
WHERE "status" = 'SETTLED';

CREATE TYPE "ProductStatus_new" AS ENUM ('AVAILABLE', 'PENDING', 'SOLD');

ALTER TABLE "Product"
  ALTER COLUMN "status" TYPE "ProductStatus_new"
  USING "status"::text::"ProductStatus_new";

ALTER TYPE "ProductStatus" RENAME TO "ProductStatus_old";
ALTER TYPE "ProductStatus_new" RENAME TO "ProductStatus";
DROP TYPE "ProductStatus_old";

COMMIT;
