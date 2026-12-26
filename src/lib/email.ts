import "server-only";
import { Resend } from "resend";
import type { Booking } from "@/db/schema";
import { getService } from "./services";

function client(): Resend | null {
  const key = process.env.RESEND_API_KEY;
  return key ? new Resend(key) : null;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Sends the customer confirmation and the owner alert. Never throws. */
export async function sendBookingEmails(booking: Booking): Promise<void> {
  const resend = client();
  const from = process.env.EMAIL_FROM;
  if (!resend || !from) return;

  const service = getService(booking.serviceSlug);
  const serviceName = service?.name ?? booking.serviceSlug;
  const name = escapeHtml(booking.customerName.split(" ")[0] ?? "there");

  const customerHtml = `
    <p>Hi ${name},</p>
    <p>Thanks for booking <strong>${escapeHtml(serviceName)}</strong> with River Valley Cleaning & Hauling
    Your reference is <strong>${escapeHtml(booking.reference)}</strong>.</p>
    <p>We'll confirm your date, time window and price within one business day.
    Requested date: ${escapeHtml(booking.preferredDate)}.</p>
    <p>Reply to this email if anything changes.</p>
    <p>River Valley Cleaning & Hauling</p>`;

  const ownerHtml = `
    <p><strong>New booking ${escapeHtml(booking.reference)}</strong></p>
    <p>${escapeHtml(serviceName)}${booking.sizeOption ? ` · ${escapeHtml(booking.sizeOption)}` : ""}</p>
    <p>${escapeHtml(booking.customerName)}${booking.businessName ? ` (${escapeHtml(booking.businessName)})` : ""}<br/>
    ${escapeHtml(booking.customerPhone)} · ${escapeHtml(booking.customerEmail)}<br/>
    ${escapeHtml(booking.address)}, ${escapeHtml(booking.city)}</p>
    <p>Requested: ${escapeHtml(booking.preferredDate)} (${escapeHtml(booking.timeWindow)})</p>
    <p>${escapeHtml(booking.details ?? "")}</p>`;

  const sends: Promise<unknown>[] = [
    resend.emails.send({
      from,
      to: booking.customerEmail,
      subject: `Booking received: ${serviceName} (${booking.reference})`,
      html: customerHtml,
    }),
  ];
  const owner = process.env.OWNER_NOTIFY_EMAIL;
  if (owner) {
    sends.push(
      resend.emails.send({
        from,
        to: owner,
        subject: `New booking: ${serviceName} (${booking.reference})`,
        html: ownerHtml,
      }),
    );
  }

  const results = await Promise.allSettled(sends);
  for (const r of results) {
    if (r.status === "rejected") {
      console.error("Booking email failed", r.reason);
    }
  }
}
