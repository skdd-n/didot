ALTER TABLE "tasklists" ALTER COLUMN "icon" SET DEFAULT 'square-list';--> statement-breakpoint
UPDATE "tasklists" SET "icon" = 'square-list' WHERE "icon" IS NULL;--> statement-breakpoint
ALTER TABLE "tasklists" ALTER COLUMN "icon" SET NOT NULL;