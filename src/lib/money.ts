import type { Booking } from "@/db/schema";

export function toNumber(value: string | number | null | undefined): number | null {
  if (value === null || value === undefined || value === "") return null;
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) ? n : null;
}

export function loadedLabourRate(): number {
  return toNumber(process.env.LOADED_LABOUR_RATE) ?? 24.35;
}

export interface TruckRates {
  /** Daily rental base fee. */
  base: number;
  /** Rental charge per kilometre. */
  perKm: number;
  /** Damage waiver per rental. */
  waiver: number;
  /** Fuel to refill, per kilometre. */
  fuelPerKm: number;
}

/** Truck rental rates. Set the TRUCK_* environment variables to match your rental receipts. */
export function truckRates(): TruckRates {
  return {
    base: toNumber(process.env.TRUCK_BASE_RATE) ?? 19.95,
    perKm: toNumber(process.env.TRUCK_KM_RATE) ?? 0.79,
    waiver: toNumber(process.env.TRUCK_WAIVER) ?? 15,
    fuelPerKm: toNumber(process.env.TRUCK_FUEL_PER_KM) ?? 0.25,
  };
}

/** What a rental costs for a route of this many kilometres. */
export function estimateTruckCost(km: number, rates = truckRates()): number {
  return rates.base + rates.waiver + km * (rates.perKm + rates.fuelPerKm);
}

export interface JobNumbers {
  revenue: number;
  labourCost: number;
  /** True when labour is the amount actually paid, false when it is hours × rate. */
  labourIsPaid: boolean;
  truckCost: number;
  /** True when the truck cost was worked out from kilometres instead of a receipt. */
  truckIsEstimate: boolean;
  directCosts: number;
  margin: number;
  marginPct: number | null;
}

type JobCostFields = Pick<
  Booking,
  "finalPrice" | "quotedPrice" | "labourHours" | "directCosts" | "kmDriven" | "truckCost" | "contractorPay"
>;

/**
 * Revenue uses the final price when set, otherwise the quote.
 * Labour uses what was paid to contractors when entered, otherwise hours × rate.
 * Truck uses the receipt amount when entered, otherwise an estimate from kilometres.
 */
export function jobNumbers(b: JobCostFields, rate = loadedLabourRate(), rates = truckRates()): JobNumbers {
  const revenue = toNumber(b.finalPrice) ?? toNumber(b.quotedPrice) ?? 0;
  const paid = toNumber(b.contractorPay);
  const labourCost = paid ?? (toNumber(b.labourHours) ?? 0) * rate;
  const receipt = toNumber(b.truckCost);
  const km = toNumber(b.kmDriven);
  const truckCost = receipt ?? (km !== null && km > 0 ? estimateTruckCost(km, rates) : 0);
  const directCosts = toNumber(b.directCosts) ?? 0;
  const margin = revenue - labourCost - truckCost - directCosts;
  return {
    revenue,
    labourCost,
    labourIsPaid: paid !== null,
    truckCost,
    truckIsEstimate: receipt === null && truckCost > 0,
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
