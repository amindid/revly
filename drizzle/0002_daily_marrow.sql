PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_vendor` (
	`vendor_id` integer PRIMARY KEY NOT NULL,
	`chain_id` integer,
	`name` text,
	`longitude` real,
	`latitude` real,
	`created_at` text,
	FOREIGN KEY (`chain_id`) REFERENCES `chain`(`chain_id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_vendor`("vendor_id", "chain_id", "name", "longitude", "latitude", "created_at") SELECT "vendor_id", "chain_id", "name", "longitude", "latitude", "created_at" FROM `vendor`;--> statement-breakpoint
DROP TABLE `vendor`;--> statement-breakpoint
ALTER TABLE `__new_vendor` RENAME TO `vendor`;--> statement-breakpoint
PRAGMA foreign_keys=ON;