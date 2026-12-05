/*
  Warnings:

  - Added the required column `userId` to the `PlayListItem` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "PlayListItem" ADD COLUMN     "userId" TEXT NOT NULL;

-- CreateIndex
CREATE INDEX "PlayListItem_postId_userId_idx" ON "PlayListItem"("postId", "userId");

-- AddForeignKey
ALTER TABLE "PlayListItem" ADD CONSTRAINT "PlayListItem_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
