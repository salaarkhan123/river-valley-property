import Link from "next/link";
import { Logo } from "@/components/Logo";
import { logout } from "../login/actions";

export const metadata = { robots: { index: false } };

const NAV = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/bookings", label: "Bookings" },
  { href: "/admin/crews", label: "Crews" },
  { href: "/admin/workers", label: "Workers" },
  { href: "/admin/places", label: "Locations" },
  { href: "/admin/numbers", label: "Job numbers" },
];

export default function PanelLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="flex min-h-full flex-1 flex-col md:flex-row">
      <aside className="border-b border-line bg-white md:w-60 md:shrink-0 md:border-b-0 md:border-r">
        <div className="flex items-center justify-between px-5 py-4 md:block">
          <Link href="/admin" aria-label="Admin overview">
            <Logo stacked />
          </Link>
          <form action={logout} className="md:hidden">
            <button className="text-sm font-medium text-muted hover:text-ink">Sign out</button>
          </form>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col md:pb-0">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-river-50 hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/"
            className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-river-50 hover:text-ink"
          >
            View site
          </Link>
        </nav>
        <form action={logout} className="hidden px-5 py-6 md:block">
          <button className="text-sm font-medium text-muted hover:text-ink">Sign out</button>
        </form>
      </aside>
      <div className="flex-1 px-5 py-8 tabular-nums md:px-10">{children}</div>
    </div>
  );
}
