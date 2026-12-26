import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { asc, eq } from "drizzle-orm";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { getDb, schema } from "@/db";
import { requireAdmin } from "@/lib/auth";
import { formatDate } from "@/lib/dates";
import { formatMoney, formatPct, jobNumbers, loadedLabourRate } from "@/lib/money";
import { getService, TIME_WINDOWS } from "@/lib/services";
import { STATUS_LABEL } from "@/lib/status";
import { UpdateBookingForm } from "./UpdateBookingForm";

export const metadata = { title: "Booking" };

async function BookingDetail({ params }: { params: PageProps<"/admin/bookings/[id]">["params"] }) {
  await requireAdmin();
  const { id: rawId } = await params;
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) notFound();

  const db = getDb();
  const [booking] = await db.select().from(schema.bookings).where(eq(schema.bookings.id, id)).limit(1);
  if (!booking) notFound();
  const [crews, events] = await Promise.all([
    db.select().from(schema.crews).orderBy(asc(schema.crews.name)),
    db
      .select()
      .from(schema.bookingEvents)
      .where(eq(schema.bookingEvents.bookingId, id))
      .orderBy(asc(schema.bookingEvents.createdAt), asc(schema.bookingEvents.id)),
  ]);
  const when = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Edmonton",
    dateStyle: "medium",
    timeStyle: "short",
  });

  const service = getService(booking.serviceSlug);
  const rate = loadedLabourRate();
  const n = jobNumbers(booking, rate);
  const windowLabel = TIME_WINDOWS.find((w) => w.value === booking.timeWindow)?.label ?? booking.timeWindow;
  const target = service?.targetMargin;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="font-semibold text-3xl tracking-[-0.022em] text-ink">
          <span className="font-mono">{booking.reference}</span>
        </h1>
        <StatusBadge status={booking.status} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1.1fr]">
        <section className="space-y-6">
          <div className="rounded-xl border border-line bg-white p-5">
            <h2 className="font-semibold">{service?.name ?? booking.serviceSlug}</h2>
            {booking.sizeOption ? <p className="mt-1 text-sm text-muted">{booking.sizeOption}</p> : null}
            {booking.details ? (
              <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed">{booking.details}</p>
            ) : (
              <p className="mt-4 text-sm text-muted">No details given.</p>
            )}
            <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-line pt-4 text-sm">
              <div>
                <dt className="text-muted">Requested date</dt>
                <dd className="font-medium">{formatDate(booking.preferredDate)}</dd>
              </div>
              <div>
                <dt className="text-muted">Window</dt>
                <dd className="font-medium">{windowLabel}</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-xl border border-line bg-white p-5 text-sm">
            <h2 className="font-semibold">Customer</h2>
            <p className="mt-3 font-medium">{booking.customerName}</p>
            {booking.businessName ? <p className="text-muted">{booking.businessName}</p> : null}
            <p className="mt-3">
              <a className="text-river-800 hover:underline" href={`tel:${booking.customerPhone.replace(/[^\d+]/g, "")}`}>
                {booking.customerPhone}
              </a>
            </p>
            <p>
              <a className="text-river-800 hover:underline" href={`mailto:${booking.customerEmail}`}>
                {booking.customerEmail}
              </a>
            </p>
            <p className="mt-3">
              {booking.address}, {booking.city} {booking.postalCode ?? ""}
            </p>
            <a
              className="mt-1 inline-block text-river-800 hover:underline"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${booking.address}, ${booking.city}, AB`)}`}
              target="_blank"
              rel="noreferrer"
            >
              Open in Maps
            </a>
          </div>

          <div className="rounded-xl border border-line bg-white p-5 text-sm">
            <h2 className="font-semibold">Job numbers</h2>
            <dl className="mt-4 space-y-2">
              <div className="flex justify-between">
                <dt className="text-muted">Revenue</dt>
                <dd>{formatMoney(n.revenue)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Labour ({booking.labourHours ?? 0} h × ${rate.toFixed(2)})</dt>
                <dd>−{formatMoney(n.labourCost)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Dump fees, supplies, fuel</dt>
                <dd>−{formatMoney(n.directCosts)}</dd>
              </div>
              <div className="flex justify-between border-t border-line pt-2 font-semibold">
                <dt>Margin</dt>
                <dd className={target !== undefined && n.marginPct !== null && n.marginPct < target ? "text-danger" : "text-river-800"}>
                  {formatMoney(n.margin)} · {formatPct(n.marginPct)}
                </dd>
              </div>
              {target !== undefined ? (
                <p className="text-xs text-muted">Target for {service?.name.toLowerCase()}: {formatPct(target)}</p>
              ) : null}
            </dl>
          </div>
        </section>

        <section className="rounded-xl border border-line bg-white p-5">
          <h2 className="font-semibold">Manage job</h2>
          <UpdateBookingForm booking={booking} crews={crews} />
        </section>

        {events.length > 0 && (
          <section className="rounded-xl border border-line bg-white p-5 xl:col-span-2">
            <h2 className="font-semibold">History</h2>
            <ol className="mt-3 space-y-1.5 text-sm">
              {events.map((e) => (
                <li key={e.id} className="flex flex-wrap justify-between gap-x-4">
                  <span>
                    {e.fromStatus ? `${STATUS_LABEL[e.fromStatus]} → ${STATUS_LABEL[e.toStatus]}` : `Booked (${STATUS_LABEL[e.toStatus]})`}
                  </span>
                  <span className="text-muted">{when.format(e.createdAt)}</span>
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>
    </div>
  );
}

export default function BookingPage(props: PageProps<"/admin/bookings/[id]">) {
  return (
    <div>
      <Link href="/admin/bookings" className="text-sm font-medium text-muted hover:text-river-800">
        ← Bookings
      </Link>
      <div className="mt-4">
        <Suspense fallback={<div className="h-96 animate-pulse rounded-xl bg-white" />}>
          <BookingDetail params={props.params} />
        </Suspense>
      </div>
    </div>
  );
}
