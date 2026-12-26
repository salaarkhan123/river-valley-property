import { StockPhoto } from "@/components/StockPhoto";
import { SERVICE_PHOTOS } from "@/lib/photos";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import motion from "@/components/motion.module.css";
import { ServiceCard } from "@/components/ServiceCard";
import { ServiceIcon } from "@/components/ServiceIcon";
import { getService, seasonLabel, SERVICES } from "@/lib/services";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(
  props: PageProps<"/services/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: `${service.name} in Edmonton`,
    description: service.description,
  };
}

export default async function ServicePage(
  props: PageProps<"/services/[slug]">,
) {
  const { slug } = await props.params;
  const service = getService(slug);
  if (!service) notFound();

  const photo = SERVICE_PHOTOS[service.slug];
  const related = SERVICES.filter(
    (s) => s.group === service.group && s.slug !== service.slug,
  ).slice(0, 3);

  return (
    <>
      <section className="mx-auto max-w-[1080px] px-6 pb-14 pt-14 text-center md:pb-16 md:pt-20">
        <div className={`${motion.heroIn} flex justify-center`}>
          <span className="flex h-[84px] w-[84px] items-center justify-center rounded-[24px] bg-band ring-1 ring-rule">
            <ServiceIcon slug={service.slug} size={52} />
          </span>
        </div>
        <p
          className={`${motion.heroIn} mt-6 text-[13px] font-semibold uppercase tracking-[0.14em] text-brand`}
        >
          {service.group}
        </p>
        <h1
          className={`${motion.heroIn2} mx-auto mt-3 max-w-[860px] text-[clamp(31px,4.6vw,55px)]`}
        >
          {service.name}
        </h1>
        <p
          className={`${motion.heroIn3} mx-auto mt-5 max-w-[600px] text-[19px] leading-[1.42] text-mute md:text-[21px]`}
        >
          {service.description}
        </p>
        <div
          className={`${motion.heroIn3} mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-4`}
        >
          <Link
            href={`/book?service=${service.slug}`}
            className="btn-cta px-7 py-3.5 text-[17px] "
          >
            Get a free quote
          </Link>
          <Link href="/services" className="link-more text-[17px]">
            Compare services ›
          </Link>
        </div>
        {photo && (
          <StockPhoto
            photo={photo}
            width={1032}
            height={480}
            eager
            className="mt-12 aspect-[4/3] w-full rounded-stage sm:aspect-[1032/480]"
          />
        )}
      </section>

      <section className="bg-band py-14 md:py-20">
        <div className="mx-auto grid max-w-[1080px] gap-5 px-6 md:grid-cols-3">
          <div
            className={`${motion.rise} rounded-tile bg-page p-6 shadow-[0_1px_2px_rgb(12_35_64/0.05)] ring-1 ring-rule sm:p-8 md:col-span-2`}
          >
            <h2 className="text-[22px] md:text-[25px]">What&apos;s included</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {service.includes.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-[14px] bg-band px-4 py-4 text-[16px] font-medium leading-[1.35] text-ink"
                >
                  <span className="mt-px flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      className="h-3.5 w-3.5"
                    >
                      <path
                        d="M4 10.5l4 4 8-9"
                        stroke="currentColor"
                        strokeWidth="2.6"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div
            className={`${motion.rise} flex flex-col rounded-tile bg-forest p-6 text-white shadow-[0_24px_48px_-28px_rgb(12_35_64/0.7)] sm:p-8`}
          >
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-accent">
              Pricing
            </p>
            <p className="display mt-3 text-[34px] md:text-[37px]">
              {service.priceFrom}
            </p>
            <p className="mt-3 text-[15px] leading-[1.4] text-white/80">
              {service.priceNote}
            </p>
            <dl className="mt-6 space-y-3 border-t border-white/15 pt-5 text-[15px]">
              <div className="flex justify-between gap-4">
                <dt className="text-white/70">Season</dt>
                <dd className="font-semibold">{seasonLabel(service)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-white/70">Businesses</dt>
                <dd className="font-semibold">
                  {service.businessFriendly
                    ? "Invoicing available"
                    : "Homes only"}
                </dd>
              </div>
            </dl>
            <p className="mt-auto pt-6 text-[13px] text-white/70">
              Price confirmed before any work starts.
            </p>
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="mx-auto max-w-[1080px] px-6 py-14 md:py-20">
          <h2
            className={`${motion.rise} text-center text-[clamp(22px,2.6vw,31px)]`}
          >
            Often booked together.
          </h2>
          <div
            className={`${motion.rise} mx-auto mt-8 grid gap-5 sm:grid-cols-2 ${
              related.length >= 3 ? "lg:grid-cols-3" : "max-w-[720px]"
            } ${related.length === 1 ? "max-w-[360px] sm:grid-cols-1" : ""}`}
          >
            {related.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}
