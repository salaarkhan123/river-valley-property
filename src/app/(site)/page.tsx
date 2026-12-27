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

const PHONE = process.env.NEXT_PUBLIC_PHONE;
const SMS = PHONE ? `sms:${PHONE.replace(/[^\d+]/g, "")}` : null;

const PROMISES = [
  "Text a photo, get a price within the hour",
  "Before and after photos on every job",
  "Eco-friendly cleaning products",
];

const TURNOVER: [string, string][] = [
  ["Haul", "Whatever the last tenant left goes in the trailer."],
  ["Clean", "Full move-out clean with eco-friendly products."],
  ["Outside", "Lawn, snow or power washing, whatever the season needs."],
  ["Photo report", "Before and after photos sent to you when it's done."],
];

const STEPS: [string, string][] = [
  ["Send it", "Text us a photo of the job, or fill in the quote form."],
  [
    "Get a price",
    "Photos get a price within the hour, 8am to 8pm. Forms within one business day.",
  ],
  ["Done", "The crew does the job and sends you before and after photos."],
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
              {SMS ? (
                <a
                  href={SMS}
                  className="link-more py-3 text-[17px] font-medium"
                >
                  Text a photo for a price ›
                </a>
              ) : (
                <Link
                  href="/services"
                  className="link-more py-3 text-[17px] font-medium"
                >
                  See every service ›
                </Link>
              )}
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
          <p className={SUB}>
            Starting prices shown. Your exact price is quoted free before any
            work starts.
          </p>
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
                        <span className="flex-none">
                          <ServiceIcon slug={s.slug} size={28} />
                        </span>
                        <span className="flex-1">{s.name}</span>
                        <span className="flex-none text-right text-[13px] font-normal text-mute group-hover:text-brand">
                          {s.priceFrom
                            .replace(/^From /, "from ")
                            .replace("/month", "/mo")}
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

      {/* Rental turnovers: the package no one else in town sells */}
      <section id="turnovers" className={`${BAND} scroll-mt-12`}>
        <div className={WRAP}>
          <p className={`${motion.rise} eyebrow mb-3 text-center`}>
            For landlords and property managers
          </p>
          <h2 className={H2}>Empty to ready. One crew.</h2>
          <p className={SUB}>
            Junk out, unit cleaned, outside handled. One booking and one
            invoice, so the unit is ready to list.
          </p>
          <ol
            className={`${motion.rise} mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4`}
          >
            {TURNOVER.map(([title, text], i) => (
              <li key={title} className="rounded-tile bg-band p-6">
                <span
                  aria-hidden="true"
                  className="display block text-[30px] leading-none text-brand"
                >
                  {i + 1}
                </span>
                <span className="mt-3 block text-[19px] font-semibold leading-[1.2] tracking-[-0.01em]">
                  {title}
                </span>
                <span className="mt-1 block leading-[1.45] text-mute">
                  {text}
                </span>
              </li>
            ))}
          </ol>
          <div
            className={`${motion.rise} mt-8 flex flex-col items-center gap-4 rounded-tile bg-forest p-6 text-white md:flex-row md:justify-between md:p-7`}
          >
            <p className="max-w-[560px] text-center leading-[1.45] md:text-left">
              <span className="font-semibold">Several units or an office?</span>{" "}
              One contract covers cleaning, snow and lawn for the whole year, on
              one invoice.
            </p>
            <span className="flex flex-none flex-wrap justify-center gap-3">
              <Link
                href="/book?service=move-out-cleaning"
                className="btn-ghost-light bg-white px-6 py-3 text-[16px] !text-forest"
              >
                Get a turnover quote
              </Link>
              <Link
                href="/book?service=office-cleaning"
                className="btn-ghost-light px-6 py-3 text-[16px]"
              >
                Yearly contract quote
              </Link>
            </span>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className={`bg-band ${BAND} scroll-mt-12`}>
        <div className={WRAP}>
          <h2 className={H2}>How it works.</h2>
          <ol
            className={`${motion.rise} mt-9 grid gap-4 md:grid-cols-3 md:gap-5`}
          >
            {STEPS.map(([title, text], i) => (
              <li key={title} className="tile flex items-start gap-4 p-6">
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

      {/* Quote: one closing band */}
      <section className={`on-dark navy-wash ${BAND} text-center text-white`}>
        <div className={WRAP}>
          <h2 className={H2}>Have a job in mind?</h2>
          <p className={`${SUB} !text-[#d3e6da]`}>
            Text a photo for a price within the hour, or send the details and
            hear back within one business day.
          </p>
          <p
            className={`${motion.rise} mt-8 flex flex-wrap items-center justify-center gap-4`}
          >
            <Link
              href="/book"
              className="btn-ghost-light bg-white px-7 py-3.5 text-[17px] !text-forest"
            >
              Get a free quote
            </Link>
            {SMS && (
              <a href={SMS} className="btn-ghost-light px-7 py-3.5 text-[17px]">
                Text a photo to {PHONE}
              </a>
            )}
          </p>
        </div>
      </section>
    </>
  );
}
