import type { Metadata } from "next";
import Link from "next/link";
import motion from "@/components/motion.module.css";
import { seasonLabel, SERVICE_GROUPS, SERVICES } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Every River Valley Property Co. service with starting prices and seasons.",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-[1080px] px-6 pb-24 pt-[72px] md:pt-[96px]">
      <h1 className={`${motion.heroIn} text-center text-[clamp(40px,6vw,72px)] font-semibold leading-[1.05] tracking-[-0.03em]`}>
        Compare services.
      </h1>
      <p className={`${motion.heroIn2} mx-auto mt-4 max-w-[620px] text-center text-[21px] leading-[1.4] text-mute`}>
        Starting prices and seasons for everything we do. Your exact price is
        confirmed before any work starts.
      </p>

      <div className={`${motion.heroIn3} mt-12 overflow-x-auto rounded-tile bg-page ring-1 ring-rule`}>
        <table className="w-full min-w-[640px] text-left text-[15px]">
          <thead className="text-[13px] text-mute">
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
              <tr className="bg-band">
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
                    <span className="font-semibold text-ink">{s.priceFrom}</span>
                    <span className="block text-xs text-muted">{s.priceNote}</span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Link
                      href={`/book?service=${s.slug}`}
                      className="link-more whitespace-nowrap"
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
