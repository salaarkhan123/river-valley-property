"use server";

import { eq, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getDb, schema } from "@/db";
import { requireAdmin } from "@/lib/auth";
import { isStatus } from "@/lib/status";

const money = z
  .string()
  .trim()
  .transform((v) => v.replace(/[$,\s]/g, ""))
  .refine((v) => v === "" || (/^\d+(\.\d{1,2})?$/.test(v) && Number(v) < 1_000_000), "Enter an amount like 250 or 250.50")
  .transform((v) => (v === "" ? null : v));

const hours = z
  .string()
  .trim()
  .refine((v) => v === "" || (/^\d+(\.\d{1,2})?$/.test(v) && Number(v) < 1000), "Enter hours like 3 or 2.5")
  .transform((v) => (v === "" ? null : v));

const km = z
  .string()
  .trim()
  .refine((v) => v === "" || (/^\d+(\.\d)?$/.test(v) && Number(v) < 10_000), "Enter kilometres like 42 or 42.5")
  .transform((v) => (v === "" ? null : v));

const placeId = (message: string) =>
  z
    .string()
    .transform((v) => (v === "" ? null : Number(v)))
    .refine((v) => v === null || (Number.isInteger(v) && v > 0), message);

const updateSchema = z.object({
  status: z.string().refine(isStatus, "Unknown status"),
  crewId: z
    .string()
    .transform((v) => (v === "" ? null : Number(v)))
    .refine((v) => v === null || (Number.isInteger(v) && v > 0), "Unknown crew"),
  scheduledDate: z
    .string()
    .refine((v) => v === "" || /^\d{4}-\d{2}-\d{2}$/.test(v), "Choose a valid date")
    .transform((v) => (v === "" ? null : v)),
  quotedPrice: money,
  finalPrice: money,
  labourHours: hours,
  directCosts: money,
  truckDepotId: placeId("Unknown truck location"),
  dumpId: placeId("Unknown dump"),
  kmDriven: km,
  truckCost: money,
  contractorPay: money,
  internalNotes: z.string().max(5000).transform((v) => (v.trim() === "" ? null : v.trim())),
});

export interface UpdateState {
  ok: boolean;
  error: string;
}

export async function updateBooking(
  bookingId: number,
  _prev: UpdateState,
  formData: FormData,
): Promise<UpdateState> {
  await requireAdmin();
  const get = (k: string) => String(formData.get(k) ?? "");
  const parsed = updateSchema.safeParse({
    status: get("status"),
    crewId: get("crewId"),
    scheduledDate: get("scheduledDate"),
    quotedPrice: get("quotedPrice"),
    finalPrice: get("finalPrice"),
    labourHours: get("labourHours"),
    directCosts: get("directCosts"),
    truckDepotId: get("truckDepotId"),
    dumpId: get("dumpId"),
    kmDriven: get("kmDriven"),
    truckCost: get("truckCost"),
    contractorPay: get("contractorPay"),
    internalNotes: get("internalNotes"),
  });
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Check the fields." };
  }
  const data = parsed.data;
  if (!isStatus(data.status)) return { ok: false, error: "Unknown status" };

  const db = getDb();
  await db
    .update(schema.bookings)
    .set({
      status: data.status,
      crewId: data.crewId,
      scheduledDate: data.scheduledDate,
      quotedPrice: data.quotedPrice,
      finalPrice: data.finalPrice,
      labourHours: data.labourHours,
      directCosts: data.directCosts,
      truckDepotId: data.truckDepotId,
      dumpId: data.dumpId,
      kmDriven: data.kmDriven,
      truckCost: data.truckCost,
      contractorPay: data.contractorPay,
      internalNotes: data.internalNotes,
      updatedAt: sql`now()`,
      completedAt:
        data.status === "completed"
          ? sql`coalesce(${schema.bookings.completedAt}, now())`
          : null,
    })
    .where(eq(schema.bookings.id, bookingId));

  revalidatePath("/admin", "layout");
  return { ok: true, error: "" };
}

const crewSchema = z.object({
  name: z.string().trim().min(2, "Enter a crew name").max(60),
  leadName: z.string().trim().min(2, "Enter the crew lead's name").max(80),
  leadPhone: z.string().trim().max(30).transform((v) => (v === "" ? null : v)),
});

export interface CrewState {
  error: string;
}

export async function createCrew(_prev: CrewState, formData: FormData): Promise<CrewState> {
  await requireAdmin();
  const parsed = crewSchema.safeParse({
    name: String(formData.get("name") ?? ""),
    leadName: String(formData.get("leadName") ?? ""),
    leadPhone: String(formData.get("leadPhone") ?? ""),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Check the fields." };
  }
  await getDb().insert(schema.crews).values(parsed.data);
  revalidatePath("/admin", "layout");
  return { error: "" };
}

export async function toggleCrew(crewId: number): Promise<void> {
  await requireAdmin();
  await getDb()
    .update(schema.crews)
    .set({ active: sql`not ${schema.crews.active}` })
    .where(eq(schema.crews.id, crewId));
  revalidatePath("/admin", "layout");
}

const placeSchema = z.object({
  kind: z.enum(["truck_depot", "dump"]),
  name: z.string().trim().min(2, "Enter a name").max(80),
  address: z.string().trim().min(5, "Enter the street address").max(200),
});

export interface PlaceState {
  error: string;
}

export async function createPlace(_prev: PlaceState, formData: FormData): Promise<PlaceState> {
  await requireAdmin();
  const parsed = placeSchema.safeParse({
    kind: String(formData.get("kind") ?? ""),
    name: String(formData.get("name") ?? ""),
    address: String(formData.get("address") ?? ""),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Check the fields." };
  }
  await getDb().insert(schema.places).values(parsed.data);
  revalidatePath("/admin", "layout");
  return { error: "" };
}

export async function togglePlace(placeId: number): Promise<void> {
  await requireAdmin();
  await getDb()
    .update(schema.places)
    .set({ active: sql`not ${schema.places.active}` })
    .where(eq(schema.places.id, placeId));
  revalidatePath("/admin", "layout");
}
