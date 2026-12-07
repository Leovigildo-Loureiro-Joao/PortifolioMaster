-- AlterTable
ALTER TABLE `admin_users` MODIFY `password` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `admin_users` ADD COLUMN `google_id` VARCHAR(191) NULL;

-- CreateIndex
CREATE UNIQUE INDEX `admin_users_google_id_key` ON `admin_users`(`google_id`);
