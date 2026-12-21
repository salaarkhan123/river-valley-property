import Link from "next/link";
import motion from "@/components/motion.module.css";
import { ServiceCard } from "@/components/ServiceCard";
import { Seasons } from "@/components/landing/Seasons";
import { StageCarousel } from "@/components/landing/StageCarousel";
import { TurnoverStory } from "@/components/landing/TurnoverStory";
import { SERVICES } from "@/lib/services";

const WRAP = "mx-auto max-w-[1080px] px-6";
const H2 = `${motion.rise} text-center text-[clamp(32px,4vw,48px)] font-semibold leading-[1.08] tracking-[-0.022em]`;
const SUB = `${motion.rise} mx-auto mt-3.5 max-w-[640px] text-center text-[21px] leading-[1.4] text-mute`;
const PILL =
  "inline-block rounded-pill bg-brand px-6 py-3 text-[17px] font-medium text-white transition-colors hover:bg-brand-dark";
const BAND = "py-[72px] md:py-[104px]";

const PROMISES = ["Price confirmed before work starts", "One crew for every job", "Edmonton and area"];

const STEPS = [
  "Pick a service, a date and a time window.",
  "We confirm your price within one business day.",
  "The crew arrives, finishes, and sends photos.",
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className={`${WRAP} pb-14 pt-[72px] text-center md:pt-[96px]`}>
        <p className={`${motion.heroIn} mb-3.5 text-[19px] font-semibold text-brand`}>River Valley Property Co.</p>
        <h1
          className={`${motion.heroIn2} mx-auto max-w-[920px] text-[clamp(40px,6.4vw,80px)] font-semibold leading-[1.04] tracking-[-0.03em]`}
        >
          Hauling, cleaning and outdoor work. One crew.
        </h1>
        <p
          className={`${motion.heroIn3} mx-auto mt-[22px] max-w-[640px] text-[clamp(19px,2vw,24px)] leading-[1.35] text-mute`}
        >
          Junk removal, moving help, cleaning, power washing, lawns, windows, snow and holiday lights across Edmonton.
        </p>
        <div className={`${motion.heroIn3} mt-[30px] flex flex-wrap items-center justify-center gap-x-7 gap-y-3`}>
          <Link href="/book" className={PILL}>
            Book a job
          </Link>
          <Link href="/services" className="link-more py-3 text-[19px]">
            See every service ›
          </Link>
        </div>
        <ul className="mx-auto mt-6 flex max-w-[760px] flex-col items-center gap-y-1 text-[15px] text-mute sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-2">
          {PROMISES.map((promise, i) => (
            <li key={promise}>
              {i > 0 ? (
                <span aria-hidden="true" className="mr-2 hidden sm:inline">
                  ·
                </span>
              ) : null}
              {promise}
            </li>
          ))}
        </ul>
      </section>

      <StageCarousel />

      {/* Services */}
      <section id="services" className={`bg-band ${BAND}`}>
        <div className={WRAP}>
          <h2 className={H2}>Ten services. One booking.</h2>
          <p className={SUB}>Book any of them online in about two minutes, and see your price before we start.</p>
          <div className={`${motion.rise} mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3`}>
            {SERVICES.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>

      <TurnoverStory />

      <Seasons />

      {/* How it works */}
      <section id="how" className={`bg-band ${BAND} scroll-mt-12`}>
        <div className={WRAP}>
          <h2 className={H2}>Booked in two minutes.</h2>
          <ol className={`${motion.rise} mt-12 grid gap-5 md:grid-cols-3`}>
            {STEPS.map((step, i) => (
              <li key={step} className="flex items-start gap-4 rounded-tile bg-page p-7 md:flex-col md:gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-brand text-[19px] font-semibold text-white"
                >
                  {i + 1}
                </span>
                <span className="text-[21px] font-semibold leading-[1.25] tracking-[-0.01em]">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Business band */}
      <section className="bg-forest py-[72px] text-white md:py-28">
        <div className={WRAP}>
          <h2 className={H2}>Built for property managers and offices.</h2>
          <p className={`${SUB} !text-[#b9d3c4]`}>
            Recurring office and clinic cleaning, rental turnovers and grounds care on one schedule and one invoice.
          </p>
          <div className={`${motion.rise} mt-12 grid gap-5 md:grid-cols-3`}>
            {[
              ["Turnovers", "Haul, clean and wash scheduled together so units are ready to list."],
              ["Offices and clinics", "Evening crews with checklists, photo reports and clinic-grade disinfection."],
              ["Grounds", "Lawns and washing in summer, snow clearing in winter."],
            ].map(([title, text]) => (
              <div key={title} className="rounded-tile bg-white/[0.08] p-7">
                <h3 className="text-[21px] font-semibold tracking-[-0.01em]">{title}</h3>
                <p className="mt-2 leading-[1.45] text-[#b9d3c4]">{text}</p>
              </div>
            ))}
          </div>
          <p className={`${motion.rise} mt-10 text-center`}>
            <Link href="/book?service=office-cleaning" className="text-[19px] text-mint hover:text-white">
              Request a business quote ›
            </Link>
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className={`${WRAP} py-20 text-center md:py-[120px]`}>
        <h2 className={H2}>Have a job in mind?</h2>
        <p className={SUB}>Book now and we&apos;ll confirm your price within one business day.</p>
        <p className={`${motion.rise} mt-[30px]`}>
          <Link href="/book" className={PILL}>
            Book a job
          </Link>
        </p>
      </section>
    </>
  );
}
