import Link from "next/link";
import { Logo } from "./Logo";

const NAV = [
  { href: "/services", label: "Services" },
  { href: "/#businesses", label: "For businesses" },
  { href: "/#how-it-works", label: "How it works" },
];

export function SiteHeader() {
  const phone = process.env.NEXT_PUBLIC_PHONE;
  return (
    <header className="sticky top-0 z-30 border-b border-line/70 bg-sand-50/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link href="/" aria-label="River Valley Property Co. home">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-medium text-muted md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-river-800"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          {phone ? (
            <a
              href={`tel:${phone.replace(/[^\d+]/g, "")}`}
              className="hidden text-sm font-semibold text-river-900 sm:inline"
            >
              {phone}
            </a>
          ) : null}
          <Link href="/book" className="btn-primary !py-2 text-sm">
            Book a job
          </Link>
        </div>
      </div>
    </header>
  );
}
