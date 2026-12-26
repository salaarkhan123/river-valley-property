CREATE TABLE "booking_events" (
	"id" serial PRIMARY KEY NOT NULL,
	"booking_id" integer NOT NULL,
	"from_status" "booking_status",
	"to_status" "booking_status" NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "bookings" ADD COLUMN "submission_id" uuid;--> statement-breakpoint
ALTER TABLE "booking_events" ADD CONSTRAINT "booking_events_booking_id_bookings_id_fk" FOREIGN KEY ("booking_id") REFERENCES "public"."bookings"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "booking_events_booking_idx" ON "booking_events" USING btree ("booking_id","created_at");--> statement-breakpoint
CREATE INDEX "bookings_created_idx" ON "bookings" USING btree ("created_at" DESC NULLS LAST,"id" DESC NULLS LAST);--> statement-breakpoint
CREATE INDEX "bookings_status_created_idx" ON "bookings" USING btree ("status","created_at" DESC NULLS LAST);--> statement-breakpoint
CREATE INDEX "bookings_service_created_idx" ON "bookings" USING btree ("service_slug","created_at" DESC NULLS LAST);--> statement-breakpoint
CREATE INDEX "bookings_job_date_idx" ON "bookings" USING btree ("status",(coalesce("scheduled_date", "preferred_date")));--> statement-breakpoint
CREATE INDEX "bookings_crew_idx" ON "bookings" USING btree ("crew_id");--> statement-breakpoint
CREATE INDEX "bookings_email_idx" ON "bookings" USING btree (lower("customer_email"));--> statement-breakpoint
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_submission_id_unique" UNIQUE("submission_id");--> statement-breakpoint
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_quoted_price_nonneg" CHECK ("bookings"."quoted_price" >= 0);--> statement-breakpoint
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_final_price_nonneg" CHECK ("bookings"."final_price" >= 0);--> statement-breakpoint
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_labour_hours_nonneg" CHECK ("bookings"."labour_hours" >= 0);--> statement-breakpoint
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_direct_costs_nonneg" CHECK ("bookings"."direct_costs" >= 0);--> statement-breakpoint
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_business_name_present" CHECK (not "bookings"."is_business" or "bookings"."business_name" is not null);--> statement-breakpoint
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_completed_at_matches_status" CHECK (("bookings"."status" = 'completed') = ("bookings"."completed_at" is not null));