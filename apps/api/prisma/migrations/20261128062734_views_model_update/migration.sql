/*
  Warnings:

  - Added the required column `sessionId` to the `Views` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Views" ADD COLUMN     "sessionId" TEXT NOT NULL;
