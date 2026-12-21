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
    <p className="mt-6 inline-block rounded-lg bg-river-50 px-4 py-2 text-sm">
      Your reference: <span className="font-mono font-semibold text-river-900">{ref}</span>
    </p>
  );
}

export default function ConfirmedPage(props: PageProps<"/book/confirmed">) {
  return (
    <div className="mx-auto max-w-xl px-5 py-24 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-river-100">
        <svg viewBox="0 0 24 24" className="h-7 w-7 text-river-700" aria-hidden="true">
          <path
            d="M5 12.5l4.5 4.5L19 7.5"
            stroke="currentColor"
            strokeWidth="2.2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <h1 className="mt-6 font-serif text-3xl tracking-tight text-river-900">
        Booking received
      </h1>
      <p className="mt-3 text-muted">
        We&apos;ll confirm your date, time window and price within one business
        day. Check your email for a copy.
      </p>
      <Suspense fallback={null}>
        <Reference searchParams={props.searchParams} />
      </Suspense>
      <div className="mt-10">
        <Link href="/" className="btn-secondary">
          Back to home
        </Link>
      </div>
    </div>
  );
}
