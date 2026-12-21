import Link from "next/link";
import { Suspense } from "react";
import { and, asc, desc, eq, gte, inArray, lte, sql } from "drizzle-orm";
import { BookingTable } from "@/components/admin/BookingTable";
import { getDb, schema } from "@/db";
import { requireAdmin } from "@/lib/auth";
import { addDays, edmontonToday, startOfWeek } from "@/lib/dates";
import { formatMoney, formatPct, jobNumbers } from "@/lib/money";

export const metadata = { title: "Admin overview" };

async function Overview() {
  await requireAdmin();
  const db = getDb();
  const today = edmontonToday();
  const weekStart = startOfWeek(today);
  const weekEnd = addDays(weekStart, 6);
  const jobDate = sql<string>`coalesce(${schema.bookings.scheduledDate}, ${schema.bookings.preferredDate})`;

  const [newRequests, upcoming, completedThisWeek] = await Promise.all([
    db
      .select()
      .from(schema.bookings)
      .where(eq(schema.bookings.status, "requested"))
      .orderBy(desc(schema.bookings.createdAt))
      .limit(10),
    db
      .select()
      .from(schema.bookings)
      .where(
        and(
          inArray(schema.bookings.status, ["confirmed", "scheduled", "in_progress"]),
          gte(jobDate, today),
          lte(jobDate, addDays(today, 7)),
        ),
      )
      .orderBy(asc(jobDate))
      .limit(20),
    db
      .select()
      .from(schema.bookings)
      .where(
        and(
          eq(schema.bookings.status, "completed"),
          gte(jobDate, weekStart),
          lte(jobDate, weekEnd),
        ),
      ),
  ]);

  const totals = completedThisWeek.reduce(
    (acc, b) => {
      const n = jobNumbers(b);
      acc.revenue += n.revenue;
      acc.margin += n.margin;
      return acc;
    },
    { revenue: 0, margin: 0 },
  );

  const stats = [
    { label: "New requests", value: String(newRequests.length) },
    { label: "Jobs in the next 7 days", value: String(upcoming.length) },
    { label: "Revenue this week", value: formatMoney(totals.revenue) },
    {
      label: "Margin this week",
      value: `${formatMoney(totals.margin)} · ${formatPct(totals.revenue > 0 ? totals.margin / totals.revenue : null)}`,
    },
  ];

  return (
    <div className="space-y-10">
      <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-line bg-white p-5">
            <dt className="text-sm text-muted">{s.label}</dt>
            <dd className="mt-2 text-2xl font-semibold text-river-900">{s.value}</dd>
          </div>
        ))}
      </dl>

      <section>
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">New requests</h2>
          <Link href="/admin/bookings?status=requested" className="text-sm font-medium text-river-800 hover:underline">
            View all
          </Link>
        </div>
        <BookingTable rows={newRequests} empty="No new requests." />
      </section>

      <section>
        <h2 className="font-semibold">Next 7 days</h2>
        <BookingTable rows={upcoming} empty="Nothing scheduled in the next week." />
      </section>
    </div>
  );
}

export default function AdminHome() {
  return (
    <div>
      <h1 className="font-serif text-3xl tracking-tight text-river-900">Overview</h1>
      <div className="mt-8">
        <Suspense fallback={<div className="h-64 animate-pulse rounded-xl bg-white" />}>
          <Overview />
        </Suspense>
      </div>
    </div>
  );
}
