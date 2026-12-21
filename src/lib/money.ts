import type { Booking } from "@/db/schema";

export function toNumber(value: string | number | null | undefined): number | null {
  if (value === null || value === undefined || value === "") return null;
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) ? n : null;
}

export function loadedLabourRate(): number {
  return toNumber(process.env.LOADED_LABOUR_RATE) ?? 24.35;
}

export interface JobNumbers {
  revenue: number;
  labourCost: number;
  directCosts: number;
  margin: number;
  marginPct: number | null;
}

/** Revenue uses the final price when set, otherwise the quote. */
export function jobNumbers(b: Booking, rate = loadedLabourRate()): JobNumbers {
  const revenue = toNumber(b.finalPrice) ?? toNumber(b.quotedPrice) ?? 0;
  const labourCost = (toNumber(b.labourHours) ?? 0) * rate;
  const directCosts = toNumber(b.directCosts) ?? 0;
  const margin = revenue - labourCost - directCosts;
  return {
    revenue,
    labourCost,
    directCosts,
    margin,
    marginPct: revenue > 0 ? margin / revenue : null,
  };
}

const cad = new Intl.NumberFormat("en-CA", {
  style: "currency",
  currency: "CAD",
  maximumFractionDigits: 0,
});

export function formatMoney(n: number | null | undefined): string {
  if (n === null || n === undefined) return "—";
  return cad.format(n);
}

export function formatPct(n: number | null | undefined): string {
  if (n === null || n === undefined) return "—";
  return `${Math.round(n * 100)}%`;
}
