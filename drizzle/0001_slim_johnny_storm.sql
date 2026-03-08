CREATE TABLE `availability` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`staff_id` integer NOT NULL,
	`day_of_week` integer NOT NULL,
	`start_time` text NOT NULL,
	`end_time` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `sessions` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` integer NOT NULL,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `staff` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`title` text DEFAULT 'Stylist' NOT NULL,
	`is_active` integer DEFAULT 1 NOT NULL
);
--> statement-breakpoint
CREATE TABLE `users` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`email` text NOT NULL,
	`name` text NOT NULL,
	`password_hash` text NOT NULL,
	`role` text DEFAULT 'user' NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `users_email_unique` ON `users` (`email`);--> statement-breakpoint
ALTER TABLE `appointments` ADD `user_id` integer NOT NULL;--> statement-breakpoint
ALTER TABLE `appointments` ADD `staff_id` integer NOT NULL;--> statement-breakpoint
ALTER TABLE `appointments` DROP COLUMN `staff_name`;--> statement-breakpoint
ALTER TABLE `appointments` DROP COLUMN `customer_name`;--> statement-breakpoint
ALTER TABLE `appointments` DROP COLUMN `customer_email`;--> statement-breakpoint
ALTER TABLE `services` ADD `image` text DEFAULT '' NOT NULL;