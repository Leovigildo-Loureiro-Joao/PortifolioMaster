CREATE TABLE `content_changes` (
    `id` VARCHAR(191) NOT NULL,
    `resource` VARCHAR(191) NOT NULL,
    `operation` VARCHAR(191) NOT NULL,
    `target_id` VARCHAR(191) NULL,
    `payload` JSON NOT NULL,
    `submitted_by` VARCHAR(191) NOT NULL,
    `submitted_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `target_updated_at` DATETIME(3) NULL,
    `status` VARCHAR(191) NOT NULL DEFAULT 'pending',
    `reviewed_by` VARCHAR(191) NULL,
    `reviewed_at` DATETIME(3) NULL,
    `review_note` TEXT NULL,

    INDEX `content_changes_status_submitted_at_idx`(`status`, `submitted_at`),
    INDEX `content_changes_target_id_status_idx`(`target_id`, `status`),
    PRIMARY KEY (`id`),
    CONSTRAINT `content_changes_submitted_by_fkey` FOREIGN KEY (`submitted_by`) REFERENCES `admin_users`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT `content_changes_reviewed_by_fkey` FOREIGN KEY (`reviewed_by`) REFERENCES `admin_users`(`id`) ON DELETE SET NULL ON UPDATE CASCADE
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
