import Link from "next/link";
import { seasonLabel, type Service } from "@/lib/services";
import { ServiceIcon } from "./ServiceIcon";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex h-full min-w-0 flex-col rounded-tile bg-page p-7 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgb(0_0_0/0.3)]"
    >
      <ServiceIcon slug={service.slug} />
      <h3 className="mt-5 text-[21px] font-semibold leading-[1.2] tracking-[-0.01em] text-ink">{service.name}</h3>
      <p className="mt-2 flex-1 leading-[1.45] text-mute">{service.short}</p>
      <div className="mt-5 flex items-end justify-between gap-3">
        <div>
          <p className="text-[15px] font-semibold text-ink">{service.priceFrom}</p>
          <p className="text-[13px] text-mute">{seasonLabel(service)}</p>
        </div>
        <span className="text-[15px] text-brand transition-transform duration-300 group-hover:translate-x-1">Learn more ›</span>
      </div>
    </Link>
  );
}
