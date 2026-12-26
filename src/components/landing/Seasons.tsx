import Link from "next/link";
import { SERVICES, type Service } from "@/lib/services";
import motion from "../motion.module.css";

const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Contiguous month runs, so Nov–Mar becomes [11,12] and [1,2,3]. */
function runs(service: Service): [number, number][] {
  const months = service.months.length ? [...service.months].sort((a, b) => a - b) : MONTHS.map((_, i) => i + 1);
  const out: [number, number][] = [];
  let start = months[0];
  let prev = months[0];
  for (const m of months.slice(1)) {
    if (m === prev + 1) {
      prev = m;
      continue;
    }
    out.push([start, prev]);
    start = m;
    prev = m;
  }
  out.push([start, prev]);
  return out;
}

const ORDER = [
  "junk-removal",
  "moving-help",
  "office-cleaning",
  "move-out-cleaning",
  "garage-cleanout",
  "power-washing",
  "windows-gutters",
  "lawn-care",
  "holiday-lights",
  "snow-removal",
];

export function Seasons() {
  const services = ORDER.map((slug) => SERVICES.find((s) => s.slug === slug)).filter(
    (s): s is Service => Boolean(s),
  );
  return (
    <section id="seasons" className="mx-auto max-w-[1080px] scroll-mt-12 px-6 py-[72px] md:py-[104px]">
      <h2 className={`${motion.rise} h-section text-center`}>
        The whole year, covered.
      </h2>
      <p className={`${motion.rise} sub-section mx-auto mt-4 max-w-[560px] text-center`}>
        See which services run each month.
      </p>

      <div className={`${motion.rise} season-card mt-10 overflow-x-clip rounded-tile px-2.5 pb-3 pt-4 sm:px-7 sm:pb-6 sm:pt-6 md:mt-12`}>
        <table className="w-full table-fixed border-separate border-spacing-y-2 text-[13px] sm:text-[15px]">
          <caption className="sr-only">Months each service runs</caption>
          <thead>
            <tr>
              <th scope="col" className="w-[118px] text-left font-normal text-mute sm:w-48">
                <span className="sr-only">Service</span>
              </th>
              {MONTHS.map((m, i) => (
                <th key={i} scope="col" className="pb-1 text-center text-[12px] font-semibold text-mute sm:text-[13px]">
                  <abbr title={MONTH_NAMES[i]} className="no-underline">
                    {m}
                  </abbr>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {services.map((service) => {
              const segments = runs(service);
              return (
                <tr key={service.slug}>
                  <th scope="row" className="pr-2 text-left font-medium leading-[1.25] sm:pr-4">
                    <Link href={`/services/${service.slug}`} className="text-ink hover:text-brand">
                      {service.name}
                    </Link>
                  </th>
                  <td colSpan={12} className="relative h-8 p-0 sm:h-9">
                    <div className="absolute inset-0 grid grid-cols-12 gap-0.5 sm:gap-1">
                      {MONTHS.map((_, i) => (
                        <span key={i} className="rounded-[5px] bg-[#eef4f0] sm:rounded-md" />
                      ))}
                    </div>
                    <div className="absolute inset-0 grid grid-cols-12 gap-0.5 sm:gap-1">
                      {segments.map(([from, to]) => (
                        <span
                          key={`${from}-${to}`}
                          className={`${motion.sweep} season-bar rounded-[5px] sm:rounded-md`}
                          style={{ gridColumn: `${from} / ${to + 1}`, gridRow: 1 }}
                        />
                      ))}
                    </div>
                    <span className="sr-only">
                      {service.months.length === 0
                        ? "All year"
                        : segments.map(([a, b]) => `${MONTH_NAMES[a - 1]} to ${MONTH_NAMES[b - 1]}`).join(" and ")}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
