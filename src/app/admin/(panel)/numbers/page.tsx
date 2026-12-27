import Link from "next/link";
import { Suspense } from "react";
import { and, eq, gte, lte, sql } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { requireAdmin } from "@/lib/auth";
import { addDays, edmontonToday, formatDate, startOfWeek } from "@/lib/dates";
import { formatMoney, formatPct, loadedLabourRate, truckRates } from "@/lib/money";
import { SERVICES } from "@/lib/services";

export const metadata = { title: "Job numbers" };

type Range = "week" | "4weeks" | "season";

const RANGE_LABEL: Record<Range, string> = {
  week: "Week",
  "4weeks": "Last 4 weeks",
  season: "Last 26 weeks",
};

interface Row {
  slug: string;
  name: string;
  target: number;
  jobs: number;
  revenue: number;
  labour: number;
  truck: number;
  direct: number;
  margin: number;
  hours: number;
}

async function Numbers({ searchParams }: { searchParams: PageProps<"/admin/numbers">["searchParams"] }) {
  await requireAdmin();
  const params = await searchParams;
  const range: Range =
    params.range === "4weeks" || params.range === "season" ? params.range : "week";
  const today = edmontonToday();
  const requested = typeof params.week === "string" && /^\d{4}-\d{2}-\d{2}$/.test(params.week) ? params.week : today;
  const end = addDays(startOfWeek(requested), 6);
  const weeks = range === "week" ? 1 : range === "4weeks" ? 4 : 26;
  const start = addDays(end, -(weeks * 7) + 1);

  const jobDate = sql<string>`coalesce(${schema.bookings.scheduledDate}, ${schema.bookings.preferredDate})`;
  // One row per service, totalled in Postgres, so the page costs the same
  // however many completed jobs the range holds. Sums of numeric columns come
  // back from postgres-js as strings.
  const b = schema.bookings;
  const rate = loadedLabourRate();
  const truck = truckRates();
  const truckFixed = truck.base + truck.waiver;
  const truckPerKm = truck.perKm + truck.fuelPerKm;
  const groups = await getDb()
    .select({
      slug: b.serviceSlug,
      jobs: sql<number>`count(*)::int`,
      revenue: sql<string>`coalesce(sum(coalesce(${b.finalPrice}, ${b.quotedPrice}, 0)), 0)`,
      hours: sql<string>`coalesce(sum(coalesce(${b.labourHours}, 0)), 0)`,
      // Same rules as jobNumbers(): paid amount if entered, else hours × rate;
      // receipt amount if entered, else an estimate from kilometres.
      labour: sql<string>`coalesce(sum(coalesce(${b.contractorPay}, coalesce(${b.labourHours}, 0) * ${rate}::numeric)), 0)`,
      truck: sql<string>`coalesce(sum(coalesce(${b.truckCost}, case when ${b.kmDriven} > 0 then ${truckFixed}::numeric + ${b.kmDriven} * ${truckPerKm}::numeric else 0 end)), 0)`,
      direct: sql<string>`coalesce(sum(coalesce(${b.directCosts}, 0)), 0)`,
      missing: sql<number>`(count(*) filter (where (${b.labourHours} is null and ${b.contractorPay} is null) or (${b.finalPrice} is null and ${b.quotedPrice} is null)))::int`,
    })
    .from(b)
    .where(and(eq(b.status, "completed"), gte(jobDate, start), lte(jobDate, end)))
    .groupBy(b.serviceSlug);

  const byService = new Map<string, Row>(
    SERVICES.map((s) => [
      s.slug,
      { slug: s.slug, name: s.name, target: s.targetMargin, jobs: 0, revenue: 0, labour: 0, truck: 0, direct: 0, margin: 0, hours: 0 },
    ]),
  );
  let missingNumbers = 0;
  for (const g of groups) {
    // Counted for every completed job in range, including a service that is no longer offered.
    missingNumbers += Number(g.missing);
    const row = byService.get(g.slug);
    if (!row) continue;
    row.jobs = Number(g.jobs);
    row.revenue = Number(g.revenue);
    row.hours = Number(g.hours);
    row.direct = Number(g.direct);
    row.labour = Number(g.labour);
    row.truck = Number(g.truck);
    row.margin = row.revenue - row.labour - row.truck - row.direct;
  }
  const table = [...byService.values()].filter((r) => r.jobs > 0).sort((a, b) => b.revenue - a.revenue);
  const total = table.reduce(
    (acc, r) => ({
      jobs: acc.jobs + r.jobs,
      revenue: acc.revenue + r.revenue,
      labour: acc.labour + r.labour,
      truck: acc.truck + r.truck,
      direct: acc.direct + r.direct,
      margin: acc.margin + r.margin,
    }),
    { jobs: 0, revenue: 0, labour: 0, truck: 0, direct: 0, margin: 0 },
  );

  const prevWeek = addDays(startOfWeek(requested), -7);
  const nextWeek = addDays(startOfWeek(requested), 7);
  const link = (week: string, r: Range = range) => `/admin/numbers?range=${r}&week=${week}`;

  return (
    <>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex rounded-lg border border-line bg-white p-1 text-sm">
          {(Object.keys(RANGE_LABEL) as Range[]).map((r) => (
            <Link
              key={r}
              href={link(requested, r)}
              className={`rounded-md px-3 py-1.5 font-medium ${r === range ? "bg-river-800 text-white" : "text-muted hover:text-ink"}`}
            >
              {RANGE_LABEL[r]}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-3 text-sm">
          <Link href={link(prevWeek)} className="btn-secondary !py-1.5">
            ← Earlier
          </Link>
          <span className="font-medium">
            {formatDate(start)} – {formatDate(end)}
          </span>
          <Link href={link(nextWeek)} className="btn-secondary !py-1.5">
            Later →
          </Link>
        </div>
      </div>

      <dl className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Completed jobs", value: String(total.jobs) },
          { label: "Revenue", value: formatMoney(total.revenue) },
          { label: "Margin", value: formatMoney(total.margin) },
          { label: "Margin %", value: formatPct(total.revenue > 0 ? total.margin / total.revenue : null) },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-line bg-white p-5">
            <dt className="text-sm text-muted">{s.label}</dt>
            <dd className="mt-2 text-2xl font-semibold text-ink">{s.value}</dd>
          </div>
        ))}
      </dl>

      {missingNumbers > 0 ? (
        <p className="mt-4 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-600">
          {missingNumbers} completed job{missingNumbers === 1 ? " is" : "s are"} missing a price or what labour cost, so margins here are overstated.
        </p>
      ) : null}

      <div className="mt-6 overflow-x-auto rounded-xl border border-line bg-white">
        <table className="w-full text-right text-sm">
          <thead className="border-b border-line text-xs uppercase tracking-wider text-muted">
            <tr>
              <th className="px-4 py-3 text-left font-semibold">Service</th>
              <th className="px-4 py-3 font-semibold">Jobs</th>
              <th className="px-4 py-3 font-semibold">Revenue</th>
              <th className="px-4 py-3 font-semibold">Revenue / job</th>
              <th className="px-4 py-3 font-semibold">Hours / job</th>
              <th className="px-4 py-3 font-semibold">Labour</th>
              <th className="px-4 py-3 font-semibold">Truck</th>
              <th className="px-4 py-3 font-semibold">Other costs</th>
              <th className="px-4 py-3 font-semibold">Margin</th>
              <th className="px-4 py-3 font-semibold">Margin %</th>
              <th className="px-4 py-3 font-semibold">Target</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {table.length === 0 ? (
              <tr>
                <td colSpan={11} className="px-4 py-10 text-center text-muted">
                  No completed jobs in this period.
                </td>
              </tr>
            ) : (
              table.map((r) => {
                const pct = r.revenue > 0 ? r.margin / r.revenue : null;
                const below = pct !== null && pct < r.target;
                return (
                  <tr key={r.slug}>
                    <td className="px-4 py-3 text-left font-medium">{r.name}</td>
                    <td className="px-4 py-3">{r.jobs}</td>
                    <td className="px-4 py-3">{formatMoney(r.revenue)}</td>
                    <td className="px-4 py-3">{formatMoney(r.revenue / r.jobs)}</td>
                    <td className="px-4 py-3">{(r.hours / r.jobs).toFixed(1)}</td>
                    <td className="px-4 py-3">{formatMoney(r.labour)}</td>
                    <td className="px-4 py-3">{formatMoney(r.truck)}</td>
                    <td className="px-4 py-3">{formatMoney(r.direct)}</td>
                    <td className="px-4 py-3">{formatMoney(r.margin)}</td>
                    <td className={`px-4 py-3 font-semibold ${below ? "text-danger" : "text-river-800"}`}>
                      {formatPct(pct)}
                    </td>
                    <td className="px-4 py-3 text-muted">{formatPct(r.target)}</td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-muted">
        Labour is what was paid to contractors when entered, otherwise hours at ${rate.toFixed(2)}. Truck is the receipt amount when entered, otherwise an estimate from kilometres. Margins in red are below the service&apos;s target: raise the price or cut hours per job.
      </p>
    </>
  );
}

export default function NumbersPage(props: PageProps<"/admin/numbers">) {
  return (
    <div>
      <h1 className="font-semibold text-3xl tracking-[-0.022em] text-ink">Job numbers</h1>
      <p className="mt-2 text-sm text-muted">Completed jobs by service, against each service&apos;s margin target.</p>
      <Suspense fallback={<div className="mt-8 h-64 animate-pulse rounded-xl bg-white" />}>
        <Numbers searchParams={props.searchParams} />
      </Suspense>
    </div>
  );
}
