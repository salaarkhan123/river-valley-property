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
      <h2 className={`${motion.rise} text-center text-[clamp(32px,4vw,48px)] font-semibold leading-[1.08] tracking-[-0.022em]`}>
        The whole year, covered.
      </h2>
      <p className={`${motion.rise} mx-auto mt-3.5 max-w-[640px] text-center text-[21px] leading-[1.4] text-mute`}>
        When the lawns stop, the lights go up. When the snow melts, the power washers come out.
      </p>

      <div className={`${motion.rise} mt-12 overflow-x-clip`}>
        <table className="w-full table-fixed border-separate border-spacing-y-2 text-[13px] sm:text-[15px]">
          <caption className="sr-only">Months each service runs</caption>
          <thead>
            <tr>
              <th scope="col" className="w-28 text-left font-normal text-mute sm:w-48">
                <span className="sr-only">Service</span>
              </th>
              {MONTHS.map((m, i) => (
                <th key={i} scope="col" className="text-center text-[13px] font-medium text-mute">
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
                  <th scope="row" className="pr-4 text-left font-medium">
                    <Link href={`/services/${service.slug}`} className="text-ink hover:text-brand">
                      {service.name}
                    </Link>
                  </th>
                  <td colSpan={12} className="relative h-9 p-0">
                    <div className="absolute inset-0 grid grid-cols-12 gap-0.5 sm:gap-1">
                      {MONTHS.map((_, i) => (
                        <span key={i} className="rounded-md bg-band" />
                      ))}
                    </div>
                    <div className="absolute inset-0 grid grid-cols-12 gap-0.5 sm:gap-1">
                      {segments.map(([from, to]) => (
                        <span
                          key={`${from}-${to}`}
                          className={`${motion.sweep} rounded-md bg-brand`}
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
