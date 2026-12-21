import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingForm } from "./BookingForm";

export const metadata: Metadata = {
  title: "Book a job",
  description: "Book junk removal, cleaning, moving help or outdoor work in Edmonton.",
};

export default function BookPage() {
  const phone = process.env.NEXT_PUBLIC_PHONE;
  return (
    <div className="mx-auto grid max-w-[1080px] gap-12 px-6 pb-24 pt-14 md:grid-cols-[1.6fr_1fr]">
      <div>
        <h1 className="text-[clamp(36px,5vw,56px)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink">
          Book a job
        </h1>
        <p className="mt-3 text-[19px] text-muted">
          Takes about two minutes. Nothing is charged now.
        </p>
        <div className="mt-8">
          <Suspense fallback={<div className="h-96 animate-pulse rounded-xl bg-white" />}>
            <BookingForm />
          </Suspense>
        </div>
      </div>
      <aside className="h-fit space-y-5 rounded-tile bg-band p-7 text-[15px] md:sticky md:top-20">
        <h2 className="font-semibold text-ink">What happens next</h2>
        <ol className="space-y-4 text-muted">
          <li>
            <span className="font-semibold text-ink">1. </span>
            You get an email with your booking reference.
          </li>
          <li>
            <span className="font-semibold text-ink">2. </span>
            Within one business day we confirm the date, time window and price.
          </li>
          <li>
            <span className="font-semibold text-ink">3. </span>
            The crew arrives in your window and sends photos when done.
          </li>
        </ol>
        {phone ? (
          <p className="border-t border-line pt-5 text-muted">
            Rather talk to someone?{" "}
            <a
              className="font-semibold text-river-800"
              href={`tel:${phone.replace(/[^\d+]/g, "")}`}
            >
              Call {phone}
            </a>
          </p>
        ) : null}
      </aside>
    </div>
  );
}
