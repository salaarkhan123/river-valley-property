import Link from "next/link";
import { seasonLabel, type Service } from "@/lib/services";
import { SERVICE_PHOTOS } from "@/lib/photos";
import { ServiceIcon } from "./ServiceIcon";
import { StockPhoto } from "./StockPhoto";

export function ServiceCard({ service }: { service: Service }) {
  const photo = SERVICE_PHOTOS[service.slug];
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex h-full min-w-0 flex-col overflow-hidden rounded-tile bg-page shadow-[0_1px_2px_rgb(12_35_64/0.05)] ring-1 ring-rule transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgb(12_35_64/0.4)] hover:ring-brand/30"
    >
      {photo ? (
        <StockPhoto
          photo={photo}
          width={640}
          height={400}
          className="aspect-[16/10] w-full"
        />
      ) : (
        <div className="flex aspect-[16/10] w-full items-center justify-center bg-band">
          <ServiceIcon slug={service.slug} size={64} />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-[21px] font-semibold leading-[1.2] tracking-[-0.01em] text-ink">
          {service.name}
        </h3>
        <p className="mt-2 flex-1 text-[16px] leading-[1.45] text-mute">
          {service.short}
        </p>
        <div className="mt-5 flex items-end justify-between gap-3 border-t border-rule pt-4">
          <div>
            <p className="text-[17px] font-semibold leading-tight text-ink">
              {service.priceFrom}
            </p>
            <p className="mt-0.5 text-[13px] text-mute">
              {seasonLabel(service)}
            </p>
          </div>
          <span className="text-[15px] font-medium text-brand transition-transform duration-300 group-hover:translate-x-1">
            Details ›
          </span>
        </div>
      </div>
    </Link>
  );
}
