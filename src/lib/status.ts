import type { BookingStatus } from "@/db/schema";

export const STATUS_ORDER: BookingStatus[] = [
  "requested",
  "confirmed",
  "scheduled",
  "in_progress",
  "completed",
  "cancelled",
];

export const STATUS_LABEL: Record<BookingStatus, string> = {
  requested: "New request",
  confirmed: "Confirmed",
  scheduled: "Scheduled",
  in_progress: "In progress",
  completed: "Completed",
  cancelled: "Cancelled",
};

export const STATUS_STYLE: Record<BookingStatus, string> = {
  requested: "bg-amber-50 text-amber-600 ring-amber-600/20",
  confirmed: "bg-river-50 text-river-700 ring-river-700/20",
  scheduled: "bg-river-100 text-river-800 ring-river-800/20",
  in_progress: "bg-sand-200 text-ink ring-ink/10",
  completed: "bg-white text-muted ring-line",
  cancelled: "bg-danger-50 text-danger ring-danger/20",
};

export function isStatus(value: string): value is BookingStatus {
  return (STATUS_ORDER as string[]).includes(value);
}
