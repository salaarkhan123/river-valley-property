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

const PAGE_SIZE = 50;
// Keeps OFFSET bounded however the URL is edited: 10,000 pages is 500,000 bookings.
const MAX_PAGE = 10_000;

function first(v: string | string[] | undefined): string {
  return typeof v === "string" ? v : "";
}

/** Whole number from 1 to MAX_PAGE; anything else is page 1. */
function parsePage(v: string | string[] | undefined): number {
  const raw = first(v);
  if (!/^[1-9]\d{0,8}$/.test(raw)) return 1;
  return Math.min(Number(raw), MAX_PAGE);
}

async function BookingList({ searchParams }: { searchParams: SearchParams }) {
  await requireAdmin();
  const params = await searchParams;
  const status = first(params.status);
  const service = first(params.service);
  const q = first(params.q).trim().slice(0, 80);
  const page = parsePage(params.page);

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

  // One row more than a page holds says whether an older page exists, without a COUNT(*).
  const fetched = await getDb()
    .select()
    .from(schema.bookings)
    .where(filters.length ? and(...filters) : undefined)
    .orderBy(desc(schema.bookings.createdAt), desc(schema.bookings.id))
    .limit(PAGE_SIZE + 1)
    .offset((page - 1) * PAGE_SIZE);
  const hasOlder = fetched.length > PAGE_SIZE;
  const rows = hasOlder ? fetched.slice(0, PAGE_SIZE) : fetched;

  // Page links keep the filters that are in effect; the filter form has no page field, so filtering returns to page 1.
  const pageHref = (n: number) => {
    const sp = new URLSearchParams();
    if (q) sp.set("q", q);
    if (isStatus(status)) sp.set("status", status);
    if (getService(service)) sp.set("service", service);
    if (n > 1) sp.set("page", String(n));
    const qs = sp.toString();
    return qs ? `/admin/bookings?${qs}` : "/admin/bookings";
  };
  const firstShown = (page - 1) * PAGE_SIZE + 1;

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
        {rows.length === 0
          ? page > 1
            ? "No bookings on this page"
            : "0 bookings"
          : page === 1 && !hasOlder
            ? `${rows.length} booking${rows.length === 1 ? "" : "s"}`
            : `Bookings ${firstShown}–${firstShown + rows.length - 1}, newest first`}
      </p>
      <BookingTable rows={rows} empty={page > 1 ? "No bookings on this page." : "No bookings match."} showPrice />
      {page > 1 || hasOlder ? (
        <nav aria-label="Pages" className="mt-4 flex items-center justify-between gap-3 text-sm">
          {page > 1 ? (
            <Link href={pageHref(page - 1)} className="btn-secondary !py-1.5">
              ← Newer
            </Link>
          ) : (
            <span />
          )}
          <span className="font-medium text-muted">Page {page}</span>
          {hasOlder ? (
            <Link href={pageHref(page + 1)} className="btn-secondary !py-1.5">
              Older →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      ) : null}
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
