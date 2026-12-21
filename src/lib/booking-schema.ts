import { z } from "zod";
import { getService, SERVICES } from "./services";
import { addDays, edmontonToday } from "./dates";

const slugs = SERVICES.map((s) => s.slug) as [string, ...string[]];

export const bookingSchema = z
  .object({
    serviceSlug: z.enum(slugs, { message: "Choose a service." }),
    sizeOption: z.string().trim().max(80).optional().default(""),
    details: z
      .string()
      .trim()
      .max(2000, "Keep details under 2,000 characters.")
      .optional()
      .default(""),
    customerName: z
      .string()
      .trim()
      .min(2, "Enter your name.")
      .max(100, "Name is too long."),
    customerEmail: z.email("Enter a valid email.").max(200),
    customerPhone: z
      .string()
      .trim()
      .refine(
        (v) => v.replace(/\D/g, "").length >= 10,
        "Enter a 10-digit phone number.",
      ),
    isBusiness: z.boolean().default(false),
    businessName: z.string().trim().max(120).optional().default(""),
    address: z
      .string()
      .trim()
      .min(5, "Enter the street address.")
      .max(200, "Address is too long."),
    city: z.string().trim().min(2, "Enter the city.").max(80),
    postalCode: z
      .string()
      .trim()
      .toUpperCase()
      .refine(
        (v) => v === "" || /^[A-Z]\d[A-Z] ?\d[A-Z]\d$/.test(v),
        "Use a postal code like T5J 0N3.",
      )
      .optional()
      .default(""),
    preferredDate: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date."),
    timeWindow: z.enum(["morning", "afternoon", "evening", "flexible"]),
    // Honeypot: real people never see or fill this field.
    website: z.string().max(0).optional().default(""),
  })
  .superRefine((data, ctx) => {
    const service = getService(data.serviceSlug);
    if (
      service &&
      data.sizeOption !== "" &&
      !service.sizeOptions.includes(data.sizeOption)
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["sizeOption"],
        message: "Choose one of the listed options.",
      });
    }
    const today = edmontonToday();
    if (data.preferredDate <= today) {
      ctx.addIssue({
        code: "custom",
        path: ["preferredDate"],
        message: "Choose a date from tomorrow onward.",
      });
    } else if (data.preferredDate > addDays(today, 365)) {
      ctx.addIssue({
        code: "custom",
        path: ["preferredDate"],
        message: "Choose a date within the next year.",
      });
    }
    if (data.isBusiness && data.businessName === "") {
      ctx.addIssue({
        code: "custom",
        path: ["businessName"],
        message: "Enter the business name.",
      });
    }
  });

export type BookingInput = z.infer<typeof bookingSchema>;

export interface BookingFormState {
  errors: Partial<Record<keyof BookingInput | "form", string>>;
  values: Record<string, string>;
}

export function formDataToBookingInput(formData: FormData) {
  const get = (key: string) => {
    const v = formData.get(key);
    return typeof v === "string" ? v : "";
  };
  return {
    serviceSlug: get("serviceSlug"),
    sizeOption: get("sizeOption"),
    details: get("details"),
    customerName: get("customerName"),
    customerEmail: get("customerEmail").trim(),
    customerPhone: get("customerPhone"),
    isBusiness: get("isBusiness") === "on",
    businessName: get("businessName"),
    address: get("address"),
    city: get("city") || "Edmonton",
    postalCode: get("postalCode"),
    preferredDate: get("preferredDate"),
    timeWindow: get("timeWindow") || "flexible",
    website: get("website"),
  };
}
