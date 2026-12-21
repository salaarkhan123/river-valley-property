import Link from "next/link";
import { ServiceCard } from "@/components/ServiceCard";
import { SERVICE_GROUPS, SERVICES } from "@/lib/services";

const STEPS = [
  {
    title: "Book online",
    body: "Pick a service, a date and a time window. It takes about two minutes.",
  },
  {
    title: "Get a confirmed price",
    body: "We confirm the date and your price within one business day, before any work starts.",
  },
  {
    title: "We show up and do it",
    body: "An insured crew arrives in your window, finishes the job and sends photos.",
  },
];

const BUSINESS_POINTS = [
  {
    title: "Rental turnovers in one call",
    body: "Move-out haul-away, deep clean and exterior wash, scheduled together so units are ready to rent.",
  },
  {
    title: "Recurring office and clinic cleaning",
    body: "Evening crews with checklists and photo reports, and clinic-grade disinfection where it matters.",
  },
  {
    title: "Grounds all year",
    body: "Lawns and power washing in summer, snow clearing in winter, one invoice.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-river-900 text-sand-50">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full opacity-30"
          viewBox="0 0 1200 160"
          preserveAspectRatio="none"
        >
          <path
            d="M0 110 C 200 60, 380 150, 600 100 S 1000 50, 1200 95"
            stroke="var(--color-river-600)"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M0 135 C 240 95, 420 165, 640 125 S 1020 85, 1200 120"
            stroke="var(--color-amber-600)"
            strokeWidth="1.5"
            fill="none"
          />
        </svg>
        <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[1.4fr_1fr] md:py-28">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.16em] text-river-100/80">
              Edmonton · St. Albert · Sherwood Park
            </p>
            <h1 className="mt-4 font-serif text-4xl leading-[1.1] tracking-tight md:text-6xl">
              Hauling, cleaning and outdoor work, handled by one crew.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-river-100">
              Junk removal, moving help, cleaning, power washing, lawns,
              windows and gutters, snow and holiday lights. Book online and get
              a confirmed price before we start.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/book"
                className="btn-primary !bg-sand-50 !text-river-900 hover:!bg-white"
              >
                Book a job
              </Link>
              <Link
                href="/services"
                className="btn-secondary !border-river-600 !bg-transparent !text-sand-50 hover:!border-sand-100"
              >
                See all services
              </Link>
            </div>
          </div>
          <div className="self-end rounded-2xl border border-river-700 bg-river-950/40 p-6">
            <p className="text-sm font-semibold text-sand-100">
              Popular right now
            </p>
            <ul className="mt-4 divide-y divide-river-800">
              {SERVICES.filter((s) =>
                ["junk-removal", "move-out-cleaning", "moving-help", "office-cleaning"].includes(s.slug),
              ).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/book?service=${s.slug}`}
                    className="flex items-center justify-between py-3 text-sm text-river-100 transition-colors hover:text-white"
                  >
                    <span>{s.name}</span>
                    <span className="font-semibold text-sand-100">
                      {s.priceFrom}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-3xl tracking-tight text-river-900">
              Services
            </h2>
            <p className="mt-2 max-w-xl text-muted">
              Ten services, one booking system and one crew you get to know.
            </p>
          </div>
          <Link href="/services" className="text-sm font-semibold text-river-800 hover:underline">
            Compare all services →
          </Link>
        </div>
        <div className="mt-10 space-y-10">
          {SERVICE_GROUPS.map((group) => (
            <div key={group}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                {group}
              </h3>
              <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {SERVICES.filter((s) => s.group === group).map((s) => (
                  <ServiceCard key={s.slug} service={s} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Businesses */}
      <section id="businesses" className="border-y border-line bg-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="font-serif text-3xl tracking-tight text-river-900">
              For property managers, offices and clinics
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              Most companies make you call three vendors for one turnover. We
              haul, clean and wash on one schedule and send one invoice, with
              proof of insurance and WCB coverage ready when you need it.
            </p>
            <Link href="/book?service=office-cleaning" className="btn-primary mt-6">
              Request a business quote
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3">
            {BUSINESS_POINTS.map((p) => (
              <div key={p.title} className="rounded-xl border border-line bg-sand-50 p-5">
                <h3 className="font-semibold text-ink">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-serif text-3xl tracking-tight text-river-900">
          How it works
        </h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <li key={step.title} className="relative rounded-xl border border-line bg-white p-6">
              <span className="font-serif text-4xl text-river-600/40">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-river-800 px-8 py-10 text-sand-50 md:flex-row md:items-center">
          <div>
            <h2 className="font-serif text-2xl tracking-tight">
              Have a job in mind?
            </h2>
            <p className="mt-1 text-river-100">
              Book now and we&apos;ll confirm your price within one business day.
            </p>
          </div>
          <Link href="/book" className="btn-primary !bg-sand-50 !text-river-900 hover:!bg-white">
            Book a job
          </Link>
        </div>
      </section>
    </>
  );
}
