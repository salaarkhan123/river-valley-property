"use server";

import { randomInt } from "node:crypto";
import { redirect } from "next/navigation";
import { getDb, schema } from "@/db";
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

function isUniqueViolation(err: unknown): boolean {
  return (
    typeof err === "object" &&
    err !== null &&
    "code" in err &&
    (err as { code?: string }).code === "23505"
  );
}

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

  let inserted: Booking | undefined;
  for (let attempt = 0; attempt < 5 && !inserted; attempt++) {
    try {
      const rows = await db
        .insert(schema.bookings)
        .values({
          reference: newReference(),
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
        .returning();
      inserted = rows[0];
    } catch (err) {
      if (!isUniqueViolation(err)) {
        console.error("Booking insert failed", err);
        return {
          errors: {
            form: "Something went wrong saving your booking. Please call us or try again.",
          },
          values,
        };
      }
    }
  }

  if (!inserted) {
    return {
      errors: { form: "Please try again in a moment." },
      values,
    };
  }

  await sendBookingEmails(inserted);
  redirect(`/book/confirmed?ref=${encodeURIComponent(inserted.reference)}`);
}
