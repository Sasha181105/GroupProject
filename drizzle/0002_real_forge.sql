ALTER TABLE `services` ADD `discount` integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `services` ADD `discount_start` text DEFAULT '';--> statement-breakpoint
ALTER TABLE `services` ADD `discount_end` text DEFAULT '';