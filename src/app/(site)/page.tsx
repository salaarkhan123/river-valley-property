import { StockPhoto } from "@/components/StockPhoto";
import { HERO_PHOTO } from "@/lib/photos";
import Link from "next/link";
import motion from "@/components/motion.module.css";
import { ServiceCard } from "@/components/ServiceCard";
import { Seasons } from "@/components/landing/Seasons";
import { StageCarousel } from "@/components/landing/StageCarousel";
import { TurnoverStory } from "@/components/landing/TurnoverStory";
import { SERVICES } from "@/lib/services";

const WRAP = "mx-auto max-w-[1080px] px-6";
const H2 = `${motion.rise} h-section text-center`;
const SUB = `${motion.rise} sub-section mx-auto mt-4 max-w-[560px] text-center`;
const PILL = "btn-cta px-7 py-3.5 text-[17px]";
const BAND = "py-[72px] md:py-[104px]";

const PROMISES = [
  "Free quote on every job",
  "Eco-friendly cleaning products",
  "Edmonton and area",
];

const STEPS: [string, string][] = [
  ["Book", "Pick a service, a date and a time window."],
  ["Quote", "We reply with your price within one business day."],
  ["Done", "The crew arrives, finishes, and sends photos."],
];

const BUSINESS: [string, string][] = [
  [
    "Turnovers",
    "Haul, clean and wash scheduled together so units are ready to list.",
  ],
  ["Offices and clinics", "Evening crews with checklists and photo reports."],
  ["Grounds", "Lawns and washing in summer, snow clearing in winter."],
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
      {/* Hero */}
      <section className="hero-wash">
        <div
          className={`${WRAP} pb-12 pt-14 text-center md:pb-16 md:pt-[88px]`}
        >
          <p className={`${motion.heroIn} eyebrow mb-4`}>
            Edmonton cleaning &amp; hauling
          </p>
          <h1
            className={`${motion.heroIn2} mx-auto text-[clamp(35px,6.5vw,74px)] leading-[0.98]`}
          >
            <span className="block">One local crew.</span>
            <span className="block text-brand">Ten services.</span>
          </h1>
          <p
            className={`${motion.heroIn3} mx-auto mt-5 max-w-[520px] text-balance text-[clamp(18px,1.9vw,22px)] leading-[1.4] text-ink/75`}
          >
            Hauling, cleaning and outdoor work for homes, rentals and offices.
          </p>
          <div
            className={`${motion.heroIn3} mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-2`}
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
            className={`${motion.heroIn3} mx-auto mt-8 flex w-fit flex-col gap-y-2 text-left text-[15px] font-medium text-ink sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6`}
          >
            {PROMISES.map((promise) => (
              <li key={promise} className="flex items-center gap-2">
                <Check />
                {promise}
              </li>
            ))}
          </ul>
          <StockPhoto
            photo={HERO_PHOTO}
            width={1080}
            height={520}
            eager
            className={`${motion.heroIn3} mx-auto mt-12 aspect-[4/3] w-full rounded-stage shadow-[0_40px_80px_-48px_rgb(20_61_40/0.55)] sm:aspect-[1080/520]`}
          />
        </div>
      </section>

      <StageCarousel />

      {/* Services */}
      <section id="services" className={`bg-band ${BAND}`}>
        <div className={WRAP}>
          <h2 className={H2}>Ten services. One booking.</h2>
          <p className={SUB}>
            Every job gets a free quote. Open any service to see what&apos;s
            included.
          </p>
          <div
            className={`${motion.rise} tile-grid mt-10 grid gap-4 sm:grid-cols-2 md:mt-12 md:gap-5 lg:grid-cols-3`}
          >
            {SERVICES.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
            <Link
              href="/book"
              className="tile-cta group flex flex-col justify-between gap-6 rounded-tile p-7 text-white sm:col-span-2 md:flex-row md:items-end"
            >
              <span>
                <span className="display block text-[clamp(22px,2.3vw,28px)]">
                  Tell us the job. Get a price.
                </span>
                <span className="mt-2 block max-w-[420px] leading-[1.45] text-[#d3e6da]">
                  Send the details and a date. We reply with your price before
                  any work starts.
                </span>
              </span>
              <span className="btn-cta flex-none self-start px-6 py-3 text-[17px] md:self-auto">
                Get a free quote
              </span>
            </Link>
          </div>
        </div>
      </section>

      <TurnoverStory />

      <Seasons />

      {/* How it works */}
      <section id="how" className={`bg-band ${BAND} scroll-mt-12`}>
        <div className={WRAP}>
          <h2 className={H2}>How it works.</h2>
          <ol
            className={`${motion.rise} mt-10 grid gap-4 md:mt-12 md:grid-cols-3 md:gap-5`}
          >
            {STEPS.map(([title, text], i) => (
              <li
                key={title}
                className="tile flex items-start gap-5 p-6 md:flex-col md:gap-4 md:p-7"
              >
                <span
                  aria-hidden="true"
                  className="display flex-none text-[40px] leading-[0.9] text-brand md:text-[49px]"
                >
                  {i + 1}
                </span>
                <span>
                  <span className="block text-[21px] font-semibold leading-[1.2] tracking-[-0.01em]">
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

      {/* Business band */}
      <section className={`on-dark navy-wash ${BAND} text-white`}>
        <div className={WRAP}>
          <p className={`${motion.rise} eyebrow mb-3 text-center !text-accent`}>
            For business
          </p>
          <h2 className={H2}>Property managers and offices.</h2>
          <p className={`${SUB} !text-[#c3d0e2]`}>
            Cleaning, turnovers and grounds care on one schedule and one
            invoice.
          </p>
          <div
            className={`${motion.rise} mt-10 grid gap-4 md:mt-12 md:grid-cols-3 md:gap-5`}
          >
            {BUSINESS.map(([title, text]) => (
              <div key={title} className="tile-dark rounded-tile p-7">
                <h3 className="text-[21px] font-semibold tracking-[-0.01em]">
                  {title}
                </h3>
                <p className="mt-2 leading-[1.45] text-[#c3d0e2]">{text}</p>
              </div>
            ))}
          </div>
          <p className={`${motion.rise} mt-10 text-center`}>
            <Link
              href="/book?service=office-cleaning"
              className="btn-ghost-light px-6 py-3 text-[17px]"
            >
              Request a business quote
            </Link>
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className={`${WRAP} ${BAND} text-center`}>
        <h2
          className={`${motion.rise} h-section text-center !text-[clamp(31px,4.6vw,55px)]`}
        >
          Have a job in mind?
        </h2>
        <p className={SUB}>
          Send the details and we&apos;ll reply with a price within one business
          day.
        </p>
        <p className={`${motion.rise} mt-8`}>
          <Link href="/book" className={PILL}>
            Get a free quote
          </Link>
        </p>
      </section>
    </>
  );
}
