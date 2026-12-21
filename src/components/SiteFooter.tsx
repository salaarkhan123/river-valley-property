import Link from "next/link";
import { SERVICES } from "@/lib/services";
import { Logo } from "./Logo";

export function SiteFooter() {
  const phone = process.env.NEXT_PUBLIC_PHONE;
  const email = process.env.NEXT_PUBLIC_EMAIL;
  return (
    <footer className="mt-auto border-t border-line bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-[1.2fr_2fr]">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xs text-sm text-muted">
            One crew for hauling, cleaning and outdoor work across Edmonton, St.
            Albert, Sherwood Park and Spruce Grove.
          </p>
          <div className="space-y-1 text-sm">
            {phone ? (
              <a
                className="block font-semibold text-river-900"
                href={`tel:${phone.replace(/[^\d+]/g, "")}`}
              >
                {phone}
              </a>
            ) : null}
            {email ? (
              <a className="block text-muted hover:text-river-800" href={`mailto:${email}`}>
                {email}
              </a>
            ) : null}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm sm:grid-cols-3">
          {SERVICES.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="text-muted transition-colors hover:text-river-800"
            >
              {s.name}
            </Link>
          ))}
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-4 text-xs text-muted">
          <span>River Valley Property Co. · Edmonton, Alberta</span>
          <span>Licensed and insured</span>
        </div>
      </div>
    </footer>
  );
}
