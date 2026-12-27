import type { Metadata } from "next";
import Link from "next/link";
import motion from "@/components/motion.module.css";
import { seasonLabel, SERVICE_GROUPS, SERVICES } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Every River Valley Cleaning & Hauling service with starting prices and seasons.",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-[1080px] px-4 pb-20 pt-14 sm:px-6 md:pb-24 md:pt-20">
      <h1 className={`${motion.heroIn} text-center text-[clamp(31px,4.6vw,55px)]`}>
        Compare services.
      </h1>
      <p className={`${motion.heroIn2} mx-auto mt-4 max-w-[520px] text-center text-[19px] leading-[1.4] text-mute md:text-[21px]`}>
        Starting prices and seasons. We confirm your exact price before any
        work starts.
      </p>

      <div className={`${motion.heroIn3} mt-10 overflow-hidden rounded-tile bg-page shadow-[0_18px_40px_-28px_rgb(12_35_64/0.35)] ring-1 ring-rule md:mt-12`}>
        <table className="w-full text-left text-[15px]">
          <thead className="text-[12px] uppercase tracking-[0.08em] text-mute">
            <tr>
              <th scope="col" className="px-4 py-3.5 font-semibold sm:px-6">Service</th>
              <th scope="col" className="hidden px-6 py-3.5 font-semibold lg:table-cell">
                What it covers
              </th>
              <th scope="col" className="hidden px-6 py-3.5 font-semibold md:table-cell">Season</th>
              <th scope="col" className="px-3 py-3.5 font-semibold sm:px-6">
                <span className="md:hidden">From</span>
                <span className="hidden md:inline">Starting price</span>
              </th>
              <th scope="col" className="px-4 py-3.5 sm:px-6">
                <span className="sr-only">Book</span>
              </th>
            </tr>
          </thead>
          {SERVICE_GROUPS.map((group) => (
            <tbody key={group} className="divide-y divide-rule border-t border-rule">
              <tr className="bg-band">
                <th
                  scope="colgroup"
                  colSpan={5}
                  className="px-4 py-2.5 text-left text-[12px] font-semibold uppercase tracking-[0.14em] text-brand sm:px-6"
                >
                  {group}
                </th>
              </tr>
              {SERVICES.filter((s) => s.group === group).map((s) => (
                <tr key={s.slug} className="align-top transition-colors hover:bg-band/60">
                  <th scope="row" className="w-[36%] px-4 py-4 text-left font-normal sm:px-6 md:w-auto md:py-5">
                    <Link
                      href={`/services/${s.slug}`}
                      className="text-[16px] font-semibold leading-[1.25] text-ink hover:text-brand md:text-[17px]"
                    >
                      {s.name}
                    </Link>
                    <span className="mt-1 block text-[13px] text-mute md:hidden">
                      {seasonLabel(s)}
                    </span>
                  </th>
                  <td className="hidden max-w-[340px] px-6 py-5 leading-[1.45] text-mute lg:table-cell">
                    {s.short}
                  </td>
                  <td className="hidden whitespace-nowrap px-6 py-5 text-mute md:table-cell">
                    {seasonLabel(s)}
                  </td>
                  <td className="px-3 py-4 sm:px-6 md:py-5">
                    <span className="block text-[16px] font-semibold leading-[1.25] text-ink md:text-[17px]">
                      {s.priceFrom}
                    </span>
                    <span className="mt-1 block text-[13px] leading-[1.35] text-mute">
                      {s.priceNote}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-right sm:px-6 md:py-5">
                    <Link
                      href={`/book?service=${s.slug}`}
                      aria-label={`Book ${s.name.toLowerCase()}`}
                      className="inline-block whitespace-nowrap rounded-pill px-3.5 py-1.5 text-[14px] sm:px-4 font-semibold text-brand ring-1 ring-brand/40 transition-colors hover:bg-brand hover:text-white hover:ring-brand"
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
