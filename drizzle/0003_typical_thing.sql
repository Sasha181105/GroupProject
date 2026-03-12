PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_services` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`duration_min` integer NOT NULL,
	`price` integer NOT NULL,
	`image` text DEFAULT '' NOT NULL,
	`description` text DEFAULT '' NOT NULL,
	`discount` integer DEFAULT 0 NOT NULL,
	`discount_start` text DEFAULT '' NOT NULL,
	`discount_end` text DEFAULT '' NOT NULL
);
--> statement-breakpoint
INSERT INTO `__new_services`("id", "name", "duration_min", "price", "image", "description", "discount", "discount_start", "discount_end") SELECT "id", "name", "duration_min", "price", "image", "description", "discount", "discount_start", "discount_end" FROM `services`;--> statement-breakpoint
DROP TABLE `services`;--> statement-breakpoint
ALTER TABLE `__new_services` RENAME TO `services`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
ALTER TABLE `users` ADD `loyalty_discount` integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `users` ADD `loyalty_tier` text DEFAULT 'Standard' NOT NULL;