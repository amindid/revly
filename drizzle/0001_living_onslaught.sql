PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_chain` (
	`chain_id` integer PRIMARY KEY NOT NULL,
	`name` text,
	`created_at` text
);
--> statement-breakpoint
INSERT INTO `__new_chain`("chain_id", "name", "created_at") SELECT "chain_id", "name", "created_at" FROM `chain`;--> statement-breakpoint
DROP TABLE `chain`;--> statement-breakpoint
ALTER TABLE `__new_chain` RENAME TO `chain`;--> statement-breakpoint
PRAGMA foreign_keys=ON;