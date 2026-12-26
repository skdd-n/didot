CREATE TABLE "tasklists" (
	"id" uuid PRIMARY KEY DEFAULT uuidv7(),
	"owner_id" text NOT NULL,
	"title" text NOT NULL,
	"icon" text,
	"color" text DEFAULT 'gray' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "tasks" ADD COLUMN "task_list_id" uuid;--> statement-breakpoint
CREATE INDEX "tasklists_owner_id_idx" ON "tasklists" ("owner_id");--> statement-breakpoint
CREATE INDEX "tasks_task_list_id_idx" ON "tasks" ("task_list_id");--> statement-breakpoint
ALTER TABLE "tasklists" ADD CONSTRAINT "tasklists_owner_id_user_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_task_list_id_tasklists_id_fkey" FOREIGN KEY ("task_list_id") REFERENCES "tasklists"("id") ON DELETE SET NULL;