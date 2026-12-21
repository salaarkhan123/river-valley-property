import Link from "next/link";
import { Suspense } from "react";
import { and, desc, eq, ilike, or, type SQL } from "drizzle-orm";
import { BookingTable } from "@/components/admin/BookingTable";
import { getDb, schema } from "@/db";
import { requireAdmin } from "@/lib/auth";
import { getService, SERVICES } from "@/lib/services";
import { isStatus, STATUS_LABEL, STATUS_ORDER } from "@/lib/status";

export const metadata = { title: "Bookings" };

type SearchParams = PageProps<"/admin/bookings">["searchParams"];

function first(v: string | string[] | undefined): string {
  return typeof v === "string" ? v : "";
}

async function BookingList({ searchParams }: { searchParams: SearchParams }) {
  await requireAdmin();
  const params = await searchParams;
  const status = first(params.status);
  const service = first(params.service);
  const q = first(params.q).trim().slice(0, 80);

  const filters: SQL[] = [];
  if (isStatus(status)) filters.push(eq(schema.bookings.status, status));
  if (getService(service)) filters.push(eq(schema.bookings.serviceSlug, service));
  if (q) {
    const like = `%${q.replace(/[%_]/g, "")}%`;
    const match = or(
      ilike(schema.bookings.reference, like),
      ilike(schema.bookings.customerName, like),
      ilike(schema.bookings.businessName, like),
      ilike(schema.bookings.address, like),
      ilike(schema.bookings.customerEmail, like),
    );
    if (match) filters.push(match);
  }

  const rows = await getDb()
    .select()
    .from(schema.bookings)
    .where(filters.length ? and(...filters) : undefined)
    .orderBy(desc(schema.bookings.createdAt))
    .limit(200);

  return (
    <>
      <form className="mt-6 flex flex-wrap items-end gap-3" role="search">
        <div>
          <label htmlFor="q" className="text-xs font-semibold text-muted">
            Search
          </label>
          <input id="q" name="q" defaultValue={q} placeholder="Ref, name, address" className="input mt-1 w-56" />
        </div>
        <div>
          <label htmlFor="status" className="text-xs font-semibold text-muted">
            Status
          </label>
          <select id="status" name="status" defaultValue={isStatus(status) ? status : ""} className="input mt-1">
            <option value="">All</option>
            {STATUS_ORDER.map((s) => (
              <option key={s} value={s}>
                {STATUS_LABEL[s]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="service" className="text-xs font-semibold text-muted">
            Service
          </label>
          <select id="service" name="service" defaultValue={getService(service) ? service : ""} className="input mt-1">
            <option value="">All</option>
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
        <button className="btn-secondary">Filter</button>
        {status || service || q ? (
          <Link href="/admin/bookings" className="pb-3 text-sm text-muted hover:text-ink">
            Clear
          </Link>
        ) : null}
      </form>
      <p className="mt-6 text-sm text-muted">
        {rows.length === 200 ? "Showing the latest 200" : `${rows.length} booking${rows.length === 1 ? "" : "s"}`}
      </p>
      <BookingTable rows={rows} empty="No bookings match." showPrice />
    </>
  );
}

export default function BookingsPage(props: PageProps<"/admin/bookings">) {
  return (
    <div>
      <h1 className="font-semibold text-3xl tracking-[-0.022em] text-ink">Bookings</h1>
      <Suspense fallback={<div className="mt-8 h-64 animate-pulse rounded-xl bg-white" />}>
        <BookingList searchParams={props.searchParams} />
      </Suspense>
    </div>
  );
}
