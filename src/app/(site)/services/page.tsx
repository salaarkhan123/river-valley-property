import type { Metadata } from "next";
import Link from "next/link";
import { seasonLabel, SERVICE_GROUPS, SERVICES } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Every River Valley Property Co. service with starting prices and seasons.",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <h1 className="font-serif text-4xl tracking-tight text-river-900">
        Services and starting prices
      </h1>
      <p className="mt-3 max-w-2xl text-muted">
        Prices are starting points. We confirm your exact price before any work
        starts.
      </p>

      <div className="mt-10 overflow-hidden rounded-xl border border-line bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-river-50 text-xs uppercase tracking-wider text-muted">
            <tr>
              <th className="px-5 py-3 font-semibold">Service</th>
              <th className="hidden px-5 py-3 font-semibold md:table-cell">
                What it covers
              </th>
              <th className="px-5 py-3 font-semibold">Season</th>
              <th className="px-5 py-3 font-semibold">Starting price</th>
              <th className="px-5 py-3" />
            </tr>
          </thead>
          {SERVICE_GROUPS.map((group) => (
            <tbody key={group} className="divide-y divide-line border-t border-line">
              <tr className="bg-sand-50">
                <td
                  colSpan={5}
                  className="px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted"
                >
                  {group}
                </td>
              </tr>
              {SERVICES.filter((s) => s.group === group).map((s) => (
                <tr key={s.slug} className="align-top">
                  <td className="px-5 py-4 font-semibold text-ink">
                    <Link href={`/services/${s.slug}`} className="hover:text-river-700">
                      {s.name}
                    </Link>
                  </td>
                  <td className="hidden px-5 py-4 text-muted md:table-cell">
                    {s.short}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-muted">
                    {seasonLabel(s)}
                  </td>
                  <td className="px-5 py-4">
                    <span className="font-semibold text-river-900">{s.priceFrom}</span>
                    <span className="block text-xs text-muted">{s.priceNote}</span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Link
                      href={`/book?service=${s.slug}`}
                      className="whitespace-nowrap font-semibold text-river-800 hover:underline"
                    >
                      Book
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
    </div>
  );
}
