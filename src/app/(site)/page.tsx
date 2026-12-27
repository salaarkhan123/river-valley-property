import { StockPhoto } from "@/components/StockPhoto";
import { HERO_PHOTO } from "@/lib/photos";
import Link from "next/link";
import motion from "@/components/motion.module.css";
import { ServiceIcon } from "@/components/ServiceIcon";
import { SERVICE_GROUPS, SERVICES } from "@/lib/services";

const WRAP = "mx-auto max-w-[1080px] px-6";
const H2 = `${motion.rise} h-section text-center`;
const SUB = `${motion.rise} sub-section mx-auto mt-4 max-w-[560px] text-center`;
const PILL = "btn-cta px-7 py-3.5 text-[17px]";
const BAND = "py-14 md:py-20";

const PROMISES = [
  "Free quote on every job",
  "Eco-friendly cleaning products",
  "Edmonton and area",
];

const STEPS: [string, string][] = [
  ["Request", "Pick a service, a date and a time window."],
  ["Quote", "We reply with your price within one business day."],
  ["Done", "The crew arrives, finishes, and sends photos."],
];

function Check() {
  return (
    <svg
      viewBox="0 0 16 16"
      width={16}
      height={16}
      aria-hidden="true"
      className="flex-none"
    >
      <circle cx="8" cy="8" r="8" fill="var(--color-accent)" />
      <path
        d="M4.6 8.3l2.2 2.2 4.6-4.8"
        fill="none"
        stroke="var(--color-forest)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function HomePage() {
  return (
    <>
      {/* Hero: words on the left, photo on the right */}
      <section className="hero-wash">
        <div
          className={`${WRAP} grid items-center gap-10 pb-12 pt-10 md:pb-16 md:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-12`}
        >
          <div className="text-center lg:text-left">
            <p className={`${motion.heroIn} eyebrow mb-4`}>
              Edmonton cleaning &amp; hauling
            </p>
            <h1
              className={`${motion.heroIn2} text-[clamp(36px,5.4vw,64px)] leading-[1]`}
            >
              <span className="block">One local crew.</span>
              <span className="block text-brand">Ten services.</span>
            </h1>
            <p
              className={`${motion.heroIn3} mx-auto mt-5 max-w-[460px] text-balance text-[clamp(18px,1.7vw,21px)] leading-[1.4] text-ink/75 lg:mx-0`}
            >
              Hauling, cleaning and outdoor work for homes, rentals and offices.
            </p>
            <div
              className={`${motion.heroIn3} mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 lg:justify-start`}
            >
              <Link href="/book" className={PILL}>
                Get a free quote
              </Link>
              <Link
                href="/services"
                className="link-more py-3 text-[17px] font-medium"
              >
                See every service ›
              </Link>
            </div>
            <ul
              className={`${motion.heroIn3} mx-auto mt-7 flex w-fit flex-col gap-y-2 text-left text-[15px] font-medium text-ink lg:mx-0`}
            >
              {PROMISES.map((promise) => (
                <li key={promise} className="flex items-center gap-2">
                  <Check />
                  {promise}
                </li>
              ))}
            </ul>
          </div>
          <StockPhoto
            photo={HERO_PHOTO}
            width={720}
            height={600}
            eager
            className={`${motion.heroIn3} aspect-[16/11] w-full rounded-stage shadow-[0_40px_80px_-48px_rgb(20_61_40/0.55)] lg:aspect-[6/5]`}
          />
        </div>
      </section>

      {/* Services: every service on one screen, grouped */}
      <section id="services" className={`bg-band ${BAND}`}>
        <div className={WRAP}>
          <h2 className={H2}>What we do.</h2>
          <p className={SUB}>Every job gets a free quote.</p>
          <div
            className={`${motion.rise} mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4`}
          >
            {SERVICE_GROUPS.map((group) => (
              <div key={group} className="tile p-5">
                <h3 className="eyebrow !text-brand">{group}</h3>
                <ul className="mt-3 divide-y divide-rule">
                  {SERVICES.filter((s) => s.group === group).map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className="group flex min-h-12 items-center gap-3 py-2.5 text-[16px] font-medium leading-tight text-ink hover:text-brand"
                      >
                        <ServiceIcon slug={s.slug} size={28} />
                        <span className="flex-1">{s.name}</span>
                        <span
                          aria-hidden="true"
                          className="text-mute transition-transform group-hover:translate-x-0.5 group-hover:text-brand"
                        >
                          ›
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className={`${BAND} scroll-mt-12`}>
        <div className={WRAP}>
          <h2 className={H2}>How it works.</h2>
          <ol
            className={`${motion.rise} mt-9 grid gap-4 md:grid-cols-3 md:gap-5`}
          >
            {STEPS.map(([title, text], i) => (
              <li
                key={title}
                className="flex items-start gap-4 rounded-tile bg-band p-6"
              >
                <span
                  aria-hidden="true"
                  className="display flex-none text-[36px] leading-[0.9] text-brand"
                >
                  {i + 1}
                </span>
                <span>
                  <span className="block text-[19px] font-semibold leading-[1.2] tracking-[-0.01em]">
                    {title}
                  </span>
                  <span className="mt-1 block leading-[1.45] text-mute">
                    {text}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Quote: one closing band, with a line for business customers */}
      <section
        id="business"
        className={`on-dark navy-wash ${BAND} scroll-mt-12 text-center text-white`}
      >
        <div className={WRAP}>
          <h2 className={H2}>Have a job in mind?</h2>
          <p className={`${SUB} !text-[#d3e6da]`}>
            Send the details and we&apos;ll reply with a price within one
            business day.
          </p>
          <p
            className={`${motion.rise} mt-8 flex flex-wrap items-center justify-center gap-4`}
          >
            <Link
              href="/book"
              className="btn-ghost-light bg-white px-7 py-3.5 text-[17px] font-semibold !text-forest"
            >
              Get a free quote
            </Link>
          </p>
          <p
            className={`${motion.rise} mx-auto mt-8 max-w-[560px] text-[15px] leading-[1.5] text-[#d3e6da]`}
          >
            Property managers and offices: cleaning, turnovers and grounds care
            on one schedule and one invoice.{" "}
            <Link
              href="/book?service=office-cleaning"
              className="font-semibold text-white underline underline-offset-4"
            >
              Request a business quote
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
