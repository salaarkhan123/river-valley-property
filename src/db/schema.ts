import {
  boolean,
  date,
  integer,
  numeric,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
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

export const bookings = pgTable("bookings", {
  id: serial("id").primaryKey(),
  // Short customer-facing reference, e.g. RV-7K3Q9
  reference: text("reference").notNull().unique(),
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

  internalNotes: text("internal_notes"),

  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  completedAt: timestamp("completed_at", { withTimezone: true }),
});

export type Booking = typeof bookings.$inferSelect;
export type NewBooking = typeof bookings.$inferInsert;
export type Crew = typeof crews.$inferSelect;
export type BookingStatus = (typeof bookingStatus.enumValues)[number];
export type TimeWindow = (typeof timeWindow.enumValues)[number];
