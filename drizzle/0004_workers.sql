CREATE TYPE "public"."worker_document_kind" AS ENUM('background_check', 'agreement', 'other');--> statement-breakpoint
CREATE TYPE "public"."worker_document_status" AS ENUM('pending', 'accepted', 'rejected');--> statement-breakpoint
CREATE TABLE "worker_document_files" (
	"document_id" integer PRIMARY KEY NOT NULL,
	"data" "bytea" NOT NULL
);
--> statement-breakpoint
CREATE TABLE "worker_documents" (
	"id" serial PRIMARY KEY NOT NULL,
	"worker_id" integer NOT NULL,
	"kind" "worker_document_kind" NOT NULL,
	"status" "worker_document_status" DEFAULT 'pending' NOT NULL,
	"file_name" text NOT NULL,
	"content_type" text NOT NULL,
	"size_bytes" integer NOT NULL,
	"uploaded_by" text NOT NULL,
	"reviewed_at" timestamp with time zone,
	"file_removed_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "worker_documents_size_positive" CHECK ("worker_documents"."size_bytes" > 0),
	CONSTRAINT "worker_documents_uploaded_by" CHECK ("worker_documents"."uploaded_by" in ('worker', 'admin'))
);
--> statement-breakpoint
CREATE TABLE "workers" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"phone" text,
	"email" text,
	"role" text,
	"pay_terms" text,
	"crew_id" integer,
	"active" boolean DEFAULT true NOT NULL,
	"start_date" date,
	"notes" text,
	"upload_token" uuid DEFAULT gen_random_uuid() NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "workers_upload_token_unique" UNIQUE("upload_token"),
	CONSTRAINT "workers_name_present" CHECK (length(trim("workers"."name")) > 0)
);
--> statement-breakpoint
ALTER TABLE "worker_document_files" ADD CONSTRAINT "worker_document_files_document_id_worker_documents_id_fk" FOREIGN KEY ("document_id") REFERENCES "public"."worker_documents"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "worker_documents" ADD CONSTRAINT "worker_documents_worker_id_workers_id_fk" FOREIGN KEY ("worker_id") REFERENCES "public"."workers"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workers" ADD CONSTRAINT "workers_crew_id_crews_id_fk" FOREIGN KEY ("crew_id") REFERENCES "public"."crews"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "worker_documents_worker_idx" ON "worker_documents" USING btree ("worker_id","created_at");--> statement-breakpoint
CREATE INDEX "worker_documents_status_idx" ON "worker_documents" USING btree ("status");--> statement-breakpoint
CREATE INDEX "workers_active_name_idx" ON "workers" USING btree ("active","name");--> statement-breakpoint
CREATE INDEX "workers_crew_idx" ON "workers" USING btree ("crew_id");--> statement-breakpoint
CREATE TRIGGER "workers_set_updated_at" BEFORE UPDATE ON "workers" FOR EACH ROW EXECUTE FUNCTION set_updated_at();
