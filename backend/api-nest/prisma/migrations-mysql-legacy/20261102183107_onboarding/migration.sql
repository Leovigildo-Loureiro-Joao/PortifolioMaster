/*
  Warnings:

  - You are about to drop the column `createdAt` on the `OnboardingProgress` table. All the data in the column will be lost.
  - You are about to drop the column `currentStep` on the `OnboardingProgress` table. All the data in the column will be lost.
  - You are about to drop the column `dismissedAt` on the `OnboardingProgress` table. All the data in the column will be lost.
  - You are about to drop the column `tourKey` on the `OnboardingProgress` table. All the data in the column will be lost.
  - You are about to drop the column `tourVersion` on the `OnboardingProgress` table. All the data in the column will be lost.
  - You are about to alter the column `status` on the `OnboardingProgress` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Enum(EnumId(0))`.
  - A unique constraint covering the columns `[userId,tourId]` on the table `OnboardingProgress` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[key,version]` on the table `OnboardingTour` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `tourId` to the `OnboardingProgress` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `OnboardingProgress` DROP FOREIGN KEY `OnboardingProgress_tourKey_fkey`;

-- DropForeignKey
ALTER TABLE `OnboardingProgress` DROP FOREIGN KEY `OnboardingProgress_userId_fkey`;

-- DropIndex
DROP INDEX `OnboardingProgress_tourKey_fkey` ON `OnboardingProgress`;

-- DropIndex
DROP INDEX `OnboardingProgress_userId_status_idx` ON `OnboardingProgress`;

-- DropIndex
DROP INDEX `OnboardingProgress_userId_tourKey_key` ON `OnboardingProgress`;

-- DropIndex
DROP INDEX `OnboardingTour_key_key` ON `OnboardingTour`;

-- AlterTable
ALTER TABLE `OnboardingProgress` DROP COLUMN `createdAt`,
    DROP COLUMN `currentStep`,
    DROP COLUMN `dismissedAt`,
    DROP COLUMN `tourKey`,
    DROP COLUMN `tourVersion`,
    ADD COLUMN `currentStepKey` VARCHAR(191) NULL,
    ADD COLUMN `tourId` VARCHAR(191) NOT NULL,
    MODIFY `status` ENUM('IN_PROGRESS', 'COMPLETED', 'DISMISSED') NOT NULL DEFAULT 'IN_PROGRESS',
    ALTER COLUMN `updatedAt` DROP DEFAULT;

-- AlterTable
ALTER TABLE `OnboardingTour` MODIFY `description` VARCHAR(191) NOT NULL;

-- CreateTable
CREATE TABLE `OnboardingStep` (
    `id` VARCHAR(191) NOT NULL,
    `tourId` VARCHAR(191) NOT NULL,
    `key` VARCHAR(191) NOT NULL,
    `order` INTEGER NOT NULL,
    `target` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `description` VARCHAR(191) NOT NULL,
    `side` VARCHAR(191) NULL,
    `config` JSON NULL,

    UNIQUE INDEX `OnboardingStep_tourId_key_key`(`tourId`, `key`),
    UNIQUE INDEX `OnboardingStep_tourId_order_key`(`tourId`, `order`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE UNIQUE INDEX `OnboardingProgress_userId_tourId_key` ON `OnboardingProgress`(`userId`, `tourId`);

-- CreateIndex
CREATE UNIQUE INDEX `OnboardingTour_key_version_key` ON `OnboardingTour`(`key`, `version`);

-- AddForeignKey
ALTER TABLE `OnboardingStep` ADD CONSTRAINT `OnboardingStep_tourId_fkey` FOREIGN KEY (`tourId`) REFERENCES `OnboardingTour`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `OnboardingProgress` ADD CONSTRAINT `OnboardingProgress_tourId_fkey` FOREIGN KEY (`tourId`) REFERENCES `OnboardingTour`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
