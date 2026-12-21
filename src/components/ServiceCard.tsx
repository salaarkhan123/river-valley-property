import Link from "next/link";
import { seasonLabel, type Service } from "@/lib/services";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex h-full flex-col rounded-xl border border-line bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-river-600 hover:shadow-[0_8px_24px_-12px_rgb(22_59_45/0.35)]"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-semibold text-ink">{service.name}</h3>
        <span className="shrink-0 rounded-full bg-river-50 px-2 py-0.5 text-[0.7rem] font-medium text-river-700">
          {seasonLabel(service)}
        </span>
      </div>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
        {service.short}
      </p>
      <div className="mt-4 flex items-center justify-between text-sm">
        <span className="font-semibold text-river-900">{service.priceFrom}</span>
        <span
          aria-hidden="true"
          className="text-river-700 transition-transform group-hover:translate-x-0.5"
        >
          →
        </span>
      </div>
    </Link>
  );
}
