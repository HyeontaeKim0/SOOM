-- AlterTable
ALTER TABLE "BoardComment" ADD COLUMN     "authorTeam" TEXT;

-- AlterTable
ALTER TABLE "BoardPost" ADD COLUMN     "authorTeam" TEXT;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "team" TEXT;

