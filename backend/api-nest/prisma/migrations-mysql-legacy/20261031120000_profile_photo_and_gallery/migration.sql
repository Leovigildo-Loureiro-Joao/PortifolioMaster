-- AlterTable: foto principal do Hero
ALTER TABLE `profile` ADD COLUMN `photo_url` VARCHAR(500) NULL;

-- CreateTable: fotos que acompanham o scroll
CREATE TABLE `gallery_photos` (
    `id` VARCHAR(191) NOT NULL,
    `slot` INTEGER NOT NULL,
    `image_url` VARCHAR(500) NOT NULL,
    `position` VARCHAR(50) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `gallery_photos_slot_key`(`slot`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
