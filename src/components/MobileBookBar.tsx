"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function MobileBookBar({ phone }: { phone?: string }) {
  const pathname = usePathname();
  if (pathname.startsWith("/book")) return null;

  const tel = phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : null;

  return (
    <>
      <div aria-hidden className="h-20 md:hidden" />
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-rule bg-page/90 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden">
        <div className="flex gap-3">
          {tel && (
            <a
              href={tel}
              className="flex-1 rounded-pill py-3 text-center text-[15px] font-medium text-brand ring-1 ring-brand"
            >
              Call
            </a>
          )}
          <Link
            href="/book"
            className="flex-[2] rounded-pill bg-brand py-3 text-center text-[15px] font-semibold text-white"
          >
            Book online
          </Link>
        </div>
      </div>
    </>
  );
}
