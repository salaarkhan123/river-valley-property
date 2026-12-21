import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ServiceCard } from "@/components/ServiceCard";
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

export default async function ServicePage(props: PageProps<"/services/[slug]">) {
  const { slug } = await props.params;
  const service = getService(slug);
  if (!service) notFound();

  const related = SERVICES.filter(
    (s) => s.group === service.group && s.slug !== service.slug,
  ).slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <Link href="/services" className="text-sm font-medium text-muted hover:text-river-800">
        ← All services
      </Link>
      <div className="mt-6 grid gap-12 md:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-river-700">
            {service.group}
          </p>
          <h1 className="mt-2 font-serif text-4xl tracking-tight text-river-900 md:text-5xl">
            {service.name}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            {service.description}
          </p>
          <h2 className="mt-10 font-semibold text-ink">What&apos;s included</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {service.includes.map((item) => (
              <li key={item} className="flex gap-3 text-sm text-ink">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  className="mt-0.5 h-4 w-4 shrink-0 text-river-600"
                >
                  <path
                    d="M4 10.5l4 4 8-9"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <aside className="h-fit rounded-2xl border border-line bg-white p-6">
          <dl className="space-y-4 text-sm">
            <div>
              <dt className="text-muted">Starting price</dt>
              <dd className="mt-1 font-serif text-3xl text-river-900">
                {service.priceFrom}
              </dd>
              <dd className="mt-1 text-xs text-muted">{service.priceNote}</dd>
            </div>
            <div className="flex justify-between border-t border-line pt-4">
              <dt className="text-muted">Season</dt>
              <dd className="font-medium">{seasonLabel(service)}</dd>
            </div>
            <div className="flex justify-between border-t border-line pt-4">
              <dt className="text-muted">Businesses</dt>
              <dd className="font-medium">
                {service.businessFriendly ? "Yes, invoicing available" : "Homes only"}
              </dd>
            </div>
          </dl>
          <Link href={`/book?service=${service.slug}`} className="btn-primary mt-6 w-full">
            Book {service.name.toLowerCase()}
          </Link>
          <p className="mt-3 text-center text-xs text-muted">
            Price confirmed before any work starts.
          </p>
        </aside>
      </div>

      {related.length > 0 ? (
        <section className="mt-20">
          <h2 className="font-serif text-2xl tracking-tight text-river-900">
            Often booked together
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
