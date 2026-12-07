-- CreateTrigger
CREATE TRIGGER `categories_updated_at` BEFORE UPDATE ON `categories` FOR EACH ROW SET NEW.`updated_at` = CURRENT_TIMESTAMP(3);

-- CreateTrigger
CREATE TRIGGER `posts_updated_at` BEFORE UPDATE ON `posts` FOR EACH ROW SET NEW.`updated_at` = CURRENT_TIMESTAMP(3);

-- CreateTrigger
CREATE TRIGGER `profile_updated_at` BEFORE UPDATE ON `profile` FOR EACH ROW SET NEW.`updated_at` = CURRENT_TIMESTAMP(3);

-- CreateTrigger
CREATE TRIGGER `episodes_updated_at` BEFORE UPDATE ON `episodes` FOR EACH ROW SET NEW.`updated_at` = CURRENT_TIMESTAMP(3);

-- CreateTrigger
CREATE TRIGGER `news_updated_at` BEFORE UPDATE ON `news` FOR EACH ROW SET NEW.`updated_at` = CURRENT_TIMESTAMP(3);

-- CreateTrigger
CREATE TRIGGER `career_history_updated_at` BEFORE UPDATE ON `career_history` FOR EACH ROW SET NEW.`updated_at` = CURRENT_TIMESTAMP(3);

-- CreateTrigger
CREATE TRIGGER `social_media_updated_at` BEFORE UPDATE ON `social_media` FOR EACH ROW SET NEW.`updated_at` = CURRENT_TIMESTAMP(3);

-- CreateTrigger
CREATE TRIGGER `admin_users_updated_at` BEFORE UPDATE ON `admin_users` FOR EACH ROW SET NEW.`updated_at` = CURRENT_TIMESTAMP(3);
