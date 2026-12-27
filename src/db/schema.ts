import { sql } from "drizzle-orm";
import {
  boolean,
  check,
  date,
  index,
  integer,
  numeric,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const bookingStatus = pgEnum("booking_status", [
  "requested",
  "confirmed",
  "scheduled",
  "in_progress",
  "completed",
  "cancelled",
]);

export const timeWindow = pgEnum("time_window", [
  "morning",
  "afternoon",
  "evening",
  "flexible",
]);

export const placeKind = pgEnum("place_kind", ["truck_depot", "dump"]);

/** Places a job's truck route runs through: where the truck is picked up and returned, and where loads are dumped. */
export const places = pgTable("places", {
  id: serial("id").primaryKey(),
  kind: placeKind("kind").notNull(),
  name: text("name").notNull(),
  address: text("address").notNull(),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const crews = pgTable("crews", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  leadName: text("lead_name").notNull(),
  leadPhone: text("lead_phone"),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const bookings = pgTable(
  "bookings",
  {
    id: serial("id").primaryKey(),
    // Short customer-facing reference, e.g. RV-7K3Q9
    reference: text("reference").notNull().unique(),
    // Set by the booking form once per page load, so a double-click or a
    // retried request returns the first booking instead of creating a second.
    submissionId: uuid("submission_id").unique(),
    serviceSlug: text("service_slug").notNull(),
    sizeOption: text("size_option"),
    details: text("details"),

    customerName: text("customer_name").notNull(),
    customerEmail: text("customer_email").notNull(),
    customerPhone: text("customer_phone").notNull(),
    isBusiness: boolean("is_business").notNull().default(false),
    businessName: text("business_name"),

    address: text("address").notNull(),
    city: text("city").notNull().default("Edmonton"),
    postalCode: text("postal_code"),

    preferredDate: date("preferred_date").notNull(),
    timeWindow: timeWindow("time_window").notNull().default("flexible"),

    status: bookingStatus("status").notNull().default("requested"),
    crewId: integer("crew_id").references(() => crews.id, {
      onDelete: "set null",
    }),
    scheduledDate: date("scheduled_date"),

    // Money and effort, filled in by the owner. Dollars, CAD.
    quotedPrice: numeric("quoted_price", { precision: 10, scale: 2 }),
    finalPrice: numeric("final_price", { precision: 10, scale: 2 }),
    labourHours: numeric("labour_hours", { precision: 6, scale: 2 }),
    directCosts: numeric("direct_costs", { precision: 10, scale: 2 }),

    // Truck route and what the job really cost.
    truckDepotId: integer("truck_depot_id").references(() => places.id, {
      onDelete: "set null",
    }),
    dumpId: integer("dump_id").references(() => places.id, {
      onDelete: "set null",
    }),
    // Depot, to the customer, to the dump, back to the depot.
    kmDriven: numeric("km_driven", { precision: 7, scale: 1 }),
    // From the rental receipt. When blank, it is estimated from the kilometres.
    truckCost: numeric("truck_cost", { precision: 10, scale: 2 }),
    // Total paid to contractors for this job. When blank, hours × the labour rate is used.
    contractorPay: numeric("contractor_pay", { precision: 10, scale: 2 }),

    internalNotes: text("internal_notes"),

    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    completedAt: timestamp("completed_at", { withTimezone: true }),
  },
  (t) => [
    // Admin lists: newest first, optionally filtered by status.
    index("bookings_created_idx").on(t.createdAt.desc(), t.id.desc()),
    index("bookings_status_created_idx").on(t.status, t.createdAt.desc()),
    index("bookings_service_created_idx").on(t.serviceSlug, t.createdAt.desc()),
    // Schedule and job-number reports filter on the day the job happens.
    index("bookings_job_date_idx").on(
      t.status,
      sql`(coalesce(${t.scheduledDate}, ${t.preferredDate}))`,
    ),
    index("bookings_crew_idx").on(t.crewId),
    index("bookings_email_idx").on(sql`lower(${t.customerEmail})`),
    // The database refuses bad numbers even if a bug gets past the form checks.
    check("bookings_quoted_price_nonneg", sql`${t.quotedPrice} >= 0`),
    check("bookings_final_price_nonneg", sql`${t.finalPrice} >= 0`),
    check("bookings_labour_hours_nonneg", sql`${t.labourHours} >= 0`),
    check("bookings_direct_costs_nonneg", sql`${t.directCosts} >= 0`),
    check("bookings_km_driven_nonneg", sql`${t.kmDriven} >= 0`),
    check("bookings_truck_cost_nonneg", sql`${t.truckCost} >= 0`),
    check("bookings_contractor_pay_nonneg", sql`${t.contractorPay} >= 0`),
    check(
      "bookings_business_name_present",
      sql`not ${t.isBusiness} or ${t.businessName} is not null`,
    ),
    check(
      "bookings_completed_at_matches_status",
      sql`(${t.status} = 'completed') = (${t.completedAt} is not null)`,
    ),
  ],
);

/**
 * One row per status change, written by a database trigger (see the
 * 0002 migration), so the history is kept no matter what changes a booking.
 */
export const bookingEvents = pgTable(
  "booking_events",
  {
    id: serial("id").primaryKey(),
    bookingId: integer("booking_id")
      .notNull()
      .references(() => bookings.id, { onDelete: "cascade" }),
    fromStatus: bookingStatus("from_status"),
    toStatus: bookingStatus("to_status").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [index("booking_events_booking_idx").on(t.bookingId, t.createdAt)],
);

export type Booking = typeof bookings.$inferSelect;
export type NewBooking = typeof bookings.$inferInsert;
export type BookingEvent = typeof bookingEvents.$inferSelect;
export type Place = typeof places.$inferSelect;
export type PlaceKind = (typeof placeKind.enumValues)[number];
export type Crew = typeof crews.$inferSelect;
export type BookingStatus = (typeof bookingStatus.enumValues)[number];
export type TimeWindow = (typeof timeWindow.enumValues)[number];
