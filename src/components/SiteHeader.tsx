"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "./Logo";

const LINKS = [
  ["Services", "/services"],
  ["Turnovers", "/#turnover"],
  ["Seasons", "/#seasons"],
  ["How it works", "/#how"],
] as const;

export function SiteHeader({ phone }: { phone?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-black/[0.06] bg-white/80 backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-12 max-w-[1080px] items-center gap-x-2.5 px-6 text-sm">
        <Link href="/" aria-label="River Valley Property Co. home" className="mr-auto">
          <Logo compact />
        </Link>
        <nav aria-label="Main" className="flex items-center gap-x-7">
          {LINKS.map(([label, href]) => (
            <Link key={href} href={href} className="hidden text-ink/80 transition-colors hover:text-ink md:block">
              {label}
            </Link>
          ))}
          {phone ? (
            <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="hidden text-ink/80 hover:text-ink lg:block">
              {phone}
            </a>
          ) : null}
          <button
            type="button"
            className="flex min-h-11 cursor-pointer items-center text-ink md:hidden"
            aria-expanded={menuOpen}
            aria-controls="phone-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
          <Link
            href="/book"
            className="whitespace-nowrap rounded-pill bg-brand px-4 py-1.5 font-medium text-white transition-colors hover:bg-brand-dark"
          >
            Book a job
          </Link>
        </nav>
      </div>
      {menuOpen ? (
        <nav id="phone-menu" aria-label="Main menu" className="border-t border-rule md:hidden">
          <ul className="mx-auto flex max-w-[1080px] flex-col px-6 py-2 text-[17px]">
            {LINKS.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="flex min-h-11 items-center text-ink" onClick={() => setMenuOpen(false)}>
                  {label}
                </Link>
              </li>
            ))}
            {phone ? (
              <li>
                <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="flex min-h-11 items-center text-brand">
                  Call {phone}
                </a>
              </li>
            ) : null}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
