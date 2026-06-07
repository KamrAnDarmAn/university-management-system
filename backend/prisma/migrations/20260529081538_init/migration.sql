/*
  Warnings:

  - You are about to drop the column `prioriy` on the `notices` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "notices" DROP COLUMN "prioriy",
ADD COLUMN     "priority" "Priority" NOT NULL DEFAULT 'MEDIUM';
