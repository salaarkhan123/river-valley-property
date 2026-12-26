"use server";

import { randomInt } from "node:crypto";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { dbConstraint, getDb, isUniqueViolation, schema, withDbRetry } from "@/db";
import type { Booking } from "@/db/schema";
import {
  bookingSchema,
  formDataToBookingInput,
  type BookingFormState,
} from "@/lib/booking-schema";
import { sendBookingEmails } from "@/lib/email";

const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

function newReference(): string {
  let code = "";
  for (let i = 0; i < 5; i++) code += ALPHABET[randomInt(ALPHABET.length)];
  return `RV-${code}`;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function createBooking(
  _prev: BookingFormState,
  formData: FormData,
): Promise<BookingFormState> {
  const raw = formDataToBookingInput(formData);
  const values = Object.fromEntries(
    Object.entries(raw).map(([k, v]) => [k, String(v)]),
  );

  const parsed = bookingSchema.safeParse(raw);
  if (!parsed.success) {
    const errors: BookingFormState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form") as keyof typeof errors;
      if (key === "website") {
        // Silently drop bot submissions.
        redirect("/book/confirmed");
      }
      errors[key] ??= issue.message;
    }
    return { errors, values };
  }

  const data = parsed.data;
  const db = getDb();

  // The form sends one id per page load. A double-click or a retried request
  // carries the same id, so it finds the first booking instead of making another.
  const rawId = String(formData.get("submissionId") ?? "");
  const submissionId = UUID.test(rawId) ? rawId.toLowerCase() : null;

  const findExisting = async (): Promise<Booking | undefined> => {
    if (!submissionId) return undefined;
    const rows = await db
      .select()
      .from(schema.bookings)
      .where(eq(schema.bookings.submissionId, submissionId))
      .limit(1);
    return rows[0];
  };

  let inserted: Booking | undefined;
  let alreadySaved = false;
  try {
    for (let attempt = 0; attempt < 5 && !inserted; attempt++) {
      try {
        const rows = await withDbRetry(() =>
          db
            .insert(schema.bookings)
            .values({
              reference: newReference(),
              submissionId,
              serviceSlug: data.serviceSlug,
              sizeOption: data.sizeOption || null,
              details: data.details || null,
              customerName: data.customerName,
              customerEmail: data.customerEmail,
              customerPhone: data.customerPhone,
              isBusiness: data.isBusiness,
              businessName: data.isBusiness ? data.businessName : null,
              address: data.address,
              city: data.city,
              postalCode: data.postalCode || null,
              preferredDate: data.preferredDate,
              timeWindow: data.timeWindow,
            })
            .returning(),
        );
        inserted = rows[0];
      } catch (err) {
        if (!isUniqueViolation(err)) throw err;
        if (dbConstraint(err) === "bookings_submission_id_unique") {
          inserted = await findExisting();
          alreadySaved = inserted !== undefined;
        }
        // Otherwise the random reference collided: loop and draw another.
      }
    }
  } catch (err) {
    // A retry after a dropped connection may have already saved it.
    inserted = await findExisting().catch(() => undefined);
    alreadySaved = inserted !== undefined;
    if (!inserted) {
      console.error("Booking insert failed", err);
      return {
        errors: {
          form: "Something went wrong saving your booking. Please call us or try again.",
        },
        values,
      };
    }
  }

  if (!inserted) {
    return {
      errors: { form: "Please try again in a moment." },
      values,
    };
  }

  if (!alreadySaved) await sendBookingEmails(inserted);
  redirect(`/book/confirmed?ref=${encodeURIComponent(inserted.reference)}`);
}
