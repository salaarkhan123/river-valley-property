import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Booking received",
  robots: { index: false },
};

async function Reference({ searchParams }: { searchParams: PageProps<"/book/confirmed">["searchParams"] }) {
  const params = await searchParams;
  const raw = typeof params.ref === "string" ? params.ref : "";
  const ref = /^RV-[A-Z0-9]{5}$/.test(raw) ? raw : "";
  if (!ref) return null;
  return (
    <div className="mx-auto mt-7 max-w-[320px] rounded-[14px] bg-page px-5 py-4 ring-1 ring-rule">
      <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-mute">Your reference</p>
      <p className="mt-1 font-mono text-[26px] font-semibold tracking-[0.04em] text-forest">{ref}</p>
    </div>
  );
}

export default function ConfirmedPage(props: PageProps<"/book/confirmed">) {
  return (
    <div className="mx-auto max-w-[640px] px-5 pb-20 pt-12 md:pb-28 md:pt-20">
      <div className="rounded-stage bg-band px-6 py-12 text-center ring-1 ring-rule sm:px-12 sm:py-14">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand shadow-[0_12px_24px_-10px_rgb(29_78_137/0.7)]">
          <svg viewBox="0 0 24 24" className="h-8 w-8 text-white" aria-hidden="true">
            <path
              d="M5 12.5l4.5 4.5L19 7.5"
              stroke="currentColor"
              strokeWidth="2.4"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h1 className="mt-6 text-[clamp(26px,3.9vw,37px)] text-ink">Booking received</h1>
        <p className="mx-auto mt-4 max-w-[420px] text-[17px] leading-[1.45] text-ink">
          We&apos;ll confirm your date, time window and price within one
          business day. A copy is in your email.
        </p>
        <Suspense fallback={null}>
          <Reference searchParams={props.searchParams} />
        </Suspense>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <Link href="/" className="btn-secondary">
            Back to home
          </Link>
          <Link href="/services" className="link-more">
            See all services ›
          </Link>
        </div>
      </div>
    </div>
  );
}
