CREATE TYPE "public"."booking_status" AS ENUM('requested', 'confirmed', 'scheduled', 'in_progress', 'completed', 'cancelled');--> statement-breakpoint
CREATE TYPE "public"."time_window" AS ENUM('morning', 'afternoon', 'evening', 'flexible');--> statement-breakpoint
CREATE TABLE "bookings" (
	"id" serial PRIMARY KEY NOT NULL,
	"reference" text NOT NULL,
	"service_slug" text NOT NULL,
	"size_option" text,
	"details" text,
	"customer_name" text NOT NULL,
	"customer_email" text NOT NULL,
	"customer_phone" text NOT NULL,
	"is_business" boolean DEFAULT false NOT NULL,
	"business_name" text,
	"address" text NOT NULL,
	"city" text DEFAULT 'Edmonton' NOT NULL,
	"postal_code" text,
	"preferred_date" date NOT NULL,
	"time_window" time_window DEFAULT 'flexible' NOT NULL,
	"status" "booking_status" DEFAULT 'requested' NOT NULL,
	"crew_id" integer,
	"scheduled_date" date,
	"quoted_price" numeric(10, 2),
	"final_price" numeric(10, 2),
	"labour_hours" numeric(6, 2),
	"direct_costs" numeric(10, 2),
	"internal_notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"completed_at" timestamp with time zone,
	CONSTRAINT "bookings_reference_unique" UNIQUE("reference")
);
--> statement-breakpoint
CREATE TABLE "crews" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"lead_name" text NOT NULL,
	"lead_phone" text,
	"active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_crew_id_crews_id_fk" FOREIGN KEY ("crew_id") REFERENCES "public"."crews"("id") ON DELETE set null ON UPDATE no action;