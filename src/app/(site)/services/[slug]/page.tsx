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

export async function generateMetadata(props: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: `${service.name} in Edmonton`,
    description: service.description,
  };
}

export default async function ServicePage(props: PageProps<"/services/[slug]">) {
  const { slug } = await props.params;
  const service = getService(slug);
  if (!service) notFound();

  const related = SERVICES.filter((s) => s.group === service.group && s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <section className="mx-auto max-w-[1080px] px-6 pb-16 pt-[72px] text-center md:pt-[96px]">
        <div className={`${motion.heroIn} flex justify-center`}>
          <ServiceIcon slug={service.slug} size={64} />
        </div>
        <p className={`${motion.heroIn} mt-5 text-[19px] font-semibold text-brand`}>{service.group}</p>
        <h1 className={`${motion.heroIn2} mx-auto mt-2 max-w-[860px] text-[clamp(40px,6vw,72px)] font-semibold leading-[1.05] tracking-[-0.03em]`}>
          {service.name}
        </h1>
        <p className={`${motion.heroIn3} mx-auto mt-5 max-w-[640px] text-[clamp(19px,2vw,23px)] leading-[1.38] text-mute`}>
          {service.description}
        </p>
        <div className={`${motion.heroIn3} mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3`}>
          <Link
            href={`/book?service=${service.slug}`}
            className="inline-block rounded-pill bg-brand px-6 py-3 text-[17px] font-medium text-white transition-colors hover:bg-brand-dark"
          >
            Book {service.name.toLowerCase()}
          </Link>
          <Link href="/services" className="link-more text-[19px]">
            Compare services ›
          </Link>
        </div>
      </section>

      <section className="bg-band py-[72px] md:py-[104px]">
        <div className="mx-auto grid max-w-[1080px] gap-5 px-6 md:grid-cols-3">
          <div className={`${motion.rise} rounded-tile bg-page p-7 md:col-span-2`}>
            <h2 className="text-[28px] font-semibold tracking-[-0.02em]">What&apos;s included</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {service.includes.map((item) => (
                <li key={item} className="flex gap-3 text-[17px]">
                  <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-1 h-5 w-5 shrink-0 text-brand">
                    <path d="M4 10.5l4 4 8-9" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className={`${motion.rise} flex flex-col rounded-tile bg-page p-7`}>
            <p className="text-[15px] text-mute">Starting price</p>
            <p className="mt-1 text-[44px] font-semibold leading-none tracking-[-0.03em]">{service.priceFrom}</p>
            <p className="mt-2 text-[15px] text-mute">{service.priceNote}</p>
            <dl className="mt-6 space-y-3 border-t border-rule pt-5 text-[15px]">
              <div className="flex justify-between">
                <dt className="text-mute">Season</dt>
                <dd className="font-medium">{seasonLabel(service)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-mute">Businesses</dt>
                <dd className="font-medium">{service.businessFriendly ? "Invoicing available" : "Homes only"}</dd>
              </div>
            </dl>
            <p className="mt-auto pt-6 text-[13px] text-mute">Your price is confirmed before any work starts.</p>
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="mx-auto max-w-[1080px] px-6 py-[72px] md:py-[104px]">
          <h2 className={`${motion.rise} text-center text-[clamp(28px,3.4vw,40px)] font-semibold tracking-[-0.022em]`}>
            Often booked together.
          </h2>
          <div className={`${motion.rise} mt-10 grid gap-5 rounded-[28px] bg-band p-5 sm:grid-cols-2 lg:grid-cols-3`}>
            {related.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}
