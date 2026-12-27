import Link from "next/link";
import { SERVICE_GROUPS, SERVICES } from "@/lib/services";

export function SiteFooter({ phone, email }: { phone?: string; email?: string }) {
  return (
    <footer className="mt-auto bg-band text-[13px] text-mute">
      <div className="mx-auto max-w-[1080px] px-6 py-10">
        <p className="border-b border-rule pb-4">
          Prices shown are starting points. Your exact price is quoted free and confirmed before any work starts.
        </p>
        <div className="grid grid-cols-2 gap-8 py-8 md:grid-cols-5">
          {SERVICE_GROUPS.map((group) => (
            <div key={group}>
              <h2 className="font-semibold text-ink">{group}</h2>
              <ul className="mt-2.5 space-y-2">
                {SERVICES.filter((s) => s.group === group).map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="hover:text-ink hover:underline">
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2 className="font-semibold text-ink">Contact</h2>
            <ul className="mt-2.5 space-y-2">
              {phone ? (
                <li>
                  <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="hover:text-ink hover:underline">
                    {phone}
                  </a>
                </li>
              ) : null}
              {email ? (
                <li>
                  <a href={`mailto:${email}`} className="hover:text-ink hover:underline">
                    {email}
                  </a>
                </li>
              ) : null}
              <li>
                <Link href="/book" className="hover:text-ink hover:underline">
                  Get a free quote
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-2 border-t border-rule pt-4">
          <span>River Valley Cleaning & Hauling · Edmonton, Alberta</span>
          <span>Edmonton · St. Albert · Sherwood Park · Spruce Grove</span>
        </div>
      </div>
    </footer>
  );
}
