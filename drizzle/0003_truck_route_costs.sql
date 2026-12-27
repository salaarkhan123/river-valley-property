CREATE TYPE "public"."place_kind" AS ENUM('truck_depot', 'dump');--> statement-breakpoint
CREATE TABLE "places" (
	"id" serial PRIMARY KEY NOT NULL,
	"kind" "place_kind" NOT NULL,
	"name" text NOT NULL,
	"address" text NOT NULL,
	"active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "bookings" ADD COLUMN "truck_depot_id" integer;--> statement-breakpoint
ALTER TABLE "bookings" ADD COLUMN "dump_id" integer;--> statement-breakpoint
ALTER TABLE "bookings" ADD COLUMN "km_driven" numeric(7, 1);--> statement-breakpoint
ALTER TABLE "bookings" ADD COLUMN "truck_cost" numeric(10, 2);--> statement-breakpoint
ALTER TABLE "bookings" ADD COLUMN "contractor_pay" numeric(10, 2);--> statement-breakpoint
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_truck_depot_id_places_id_fk" FOREIGN KEY ("truck_depot_id") REFERENCES "public"."places"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_dump_id_places_id_fk" FOREIGN KEY ("dump_id") REFERENCES "public"."places"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_km_driven_nonneg" CHECK ("bookings"."km_driven" >= 0);--> statement-breakpoint
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_truck_cost_nonneg" CHECK ("bookings"."truck_cost" >= 0);--> statement-breakpoint
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_contractor_pay_nonneg" CHECK ("bookings"."contractor_pay" >= 0);