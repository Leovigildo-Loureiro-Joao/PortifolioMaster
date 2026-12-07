/*
  Warnings:

  - A unique constraint covering the columns `[platform]` on the table `social_media` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[profile_url]` on the table `social_media` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE `episodes` ADD COLUMN `capa` VARCHAR(500) NULL;

-- AlterTable
ALTER TABLE `news` ADD COLUMN `capa` VARCHAR(500) NULL;

-- CreateIndex
CREATE UNIQUE INDEX `social_media_platform_key` ON `social_media`(`platform`);

-- CreateIndex
CREATE UNIQUE INDEX `social_media_profile_url_key` ON `social_media`(`profile_url`);
