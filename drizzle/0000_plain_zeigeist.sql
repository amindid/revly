CREATE TABLE `chain` (
	`chain_id` integer PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`created_at` text
);
--> statement-breakpoint
CREATE TABLE `user` (
	`user_id` integer PRIMARY KEY NOT NULL,
	`display_name` text,
	`email` text NOT NULL,
	`is_active` integer DEFAULT true,
	`created_at` text
);
--> statement-breakpoint
CREATE TABLE `users_vendors` (
	`user_id` integer,
	`vendor_id` integer,
	`display_name` text,
	`is_enabled` integer DEFAULT true,
	`created_at` text,
	FOREIGN KEY (`user_id`) REFERENCES `user`(`user_id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`vendor_id`) REFERENCES `vendor`(`vendor_id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `vendor` (
	`vendor_id` integer PRIMARY KEY NOT NULL,
	`chain_id` integer,
	`name` text NOT NULL,
	`longitude` real,
	`latitude` real,
	`created_at` text,
	FOREIGN KEY (`chain_id`) REFERENCES `chain`(`chain_id`) ON UPDATE no action ON DELETE no action
);
