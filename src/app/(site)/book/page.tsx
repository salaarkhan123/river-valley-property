import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingForm } from "./BookingForm";

export const metadata: Metadata = {
  title: "Get a free quote",
  description: "Book junk removal, cleaning, moving help or outdoor work in Edmonton.",
};

export default function BookPage() {
  const phone = process.env.NEXT_PUBLIC_PHONE;
  return (
    <div className="mx-auto grid max-w-[1080px] gap-10 px-5 pb-20 pt-10 sm:px-6 md:grid-cols-[1.6fr_1fr] md:gap-12 md:pb-24 md:pt-14">
      <div>
        <h1 className="text-[clamp(28px,3.9vw,43px)] text-ink">Get a free quote</h1>
        <p className="mt-3 text-[17px] text-mute md:text-[19px]">
          Two minutes. Nothing is charged now.
        </p>
        <div className="mt-7">
          <Suspense fallback={<div className="h-96 animate-pulse rounded-tile bg-band" />}>
            <BookingForm />
          </Suspense>
        </div>
      </div>
      <aside className="h-fit rounded-tile bg-band p-6 text-[15px] ring-1 ring-rule sm:p-7 md:sticky md:top-20">
        <h2 className="text-[17px] text-ink">What happens next</h2>
        <ol className="mt-5 space-y-4 text-ink">
          {[
            "We email your booking reference.",
            "Within one business day we confirm your date, time window and price.",
            "The crew arrives in your window and sends photos when done.",
          ].map((text, i) => (
            <li key={text} className="flex gap-3 leading-[1.4]">
              <span
                aria-hidden="true"
                className="mt-px flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-[13px] font-semibold text-white"
              >
                {i + 1}
              </span>
              {text}
            </li>
          ))}
        </ol>
        {phone ? (
          <p className="mt-6 border-t border-rule pt-5 text-mute">
            Rather talk?{" "}
            <a
              className="whitespace-nowrap font-semibold text-brand hover:underline"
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
