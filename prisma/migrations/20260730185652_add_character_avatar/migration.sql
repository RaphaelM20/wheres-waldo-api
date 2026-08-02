/*
  Warnings:

  - Added the required column `avater` to the `Character` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Character" ADD COLUMN     "avater" TEXT NOT NULL;
