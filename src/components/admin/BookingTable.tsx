import Link from "next/link";
import type { Booking } from "@/db/schema";
import { formatDate } from "@/lib/dates";
import { formatMoney, toNumber } from "@/lib/money";
import { getService } from "@/lib/services";
import { StatusBadge } from "./StatusBadge";

export function BookingTable({
  rows,
  empty,
  showPrice = false,
}: {
  rows: Booking[];
  empty: string;
  showPrice?: boolean;
}) {
  if (rows.length === 0) {
    return (
      <p className="mt-3 rounded-xl border border-dashed border-line bg-white px-5 py-8 text-center text-sm text-muted">
        {empty}
      </p>
    );
  }
  return (
    <div className="mt-3 overflow-x-auto rounded-xl border border-line bg-white">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-line text-xs uppercase tracking-wider text-muted">
          <tr>
            <th className="px-4 py-3 font-semibold">Ref</th>
            <th className="px-4 py-3 font-semibold">Service</th>
            <th className="px-4 py-3 font-semibold">Customer</th>
            <th className="px-4 py-3 font-semibold">Date</th>
            {showPrice ? <th className="px-4 py-3 text-right font-semibold">Price</th> : null}
            <th className="px-4 py-3 font-semibold">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((b) => (
            <tr key={b.id} className="hover:bg-sand-50">
              <td className="px-4 py-3">
                <Link
                  href={`/admin/bookings/${b.id}`}
                  className="font-mono font-semibold text-river-800 hover:underline"
                >
                  {b.reference}
                </Link>
              </td>
              <td className="px-4 py-3">
                {getService(b.serviceSlug)?.name ?? b.serviceSlug}
                {b.sizeOption ? <span className="block text-xs text-muted">{b.sizeOption}</span> : null}
              </td>
              <td className="px-4 py-3">
                {b.businessName ?? b.customerName}
                <span className="block text-xs text-muted">{b.city}</span>
              </td>
              <td className="whitespace-nowrap px-4 py-3">
                {formatDate(b.scheduledDate ?? b.preferredDate)}
              </td>
              {showPrice ? (
                <td className="whitespace-nowrap px-4 py-3 text-right">
                  {formatMoney(toNumber(b.finalPrice) ?? toNumber(b.quotedPrice))}
                </td>
              ) : null}
              <td className="px-4 py-3">
                <StatusBadge status={b.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
