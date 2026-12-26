"use client";

import { submitWithoutReset } from "@/lib/submit";
import { useActionState, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { BookingFormState } from "@/lib/booking-schema";
import {
  getService,
  inSeason,
  seasonLabel,
  SERVICE_GROUPS,
  SERVICES,
  TIME_WINDOWS,
} from "@/lib/services";
import { ServiceIcon } from "@/components/ServiceIcon";
import { createBooking } from "./actions";

const STEPS = ["Service", "When & where", "Your details"] as const;

// Visual only. The shared .input focus ring is a leftover green, so use the brand blue here.
const FIELD =
  "input mt-1.5 focus:shadow-[0_0_0_4px_rgb(29_78_137/0.16)]! aria-[invalid=true]:bg-danger-50/50";
const LABEL = "text-[15px] font-semibold text-ink";
const LEGEND = "display text-[20px] text-ink md:text-[23px]";

const STEP_FIELDS: Record<number, string[]> = {
  0: ["serviceSlug", "sizeOption", "details"],
  1: ["preferredDate", "timeWindow", "address", "city", "postalCode"],
  2: ["customerName", "customerEmail", "customerPhone", "businessName", "form"],
};

const initialState: BookingFormState = { errors: {}, values: {} };

function toLocalIso(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function BookingForm() {
  const searchParams = useSearchParams();
  const [state, formAction, pending] = useActionState(createBooking, initialState);
  const v = state.values;

  const [step, setStep] = useState(0);
  const [serviceSlug, setServiceSlug] = useState(
    () => v.serviceSlug || (getService(searchParams.get("service") ?? "")?.slug ?? ""),
  );
  const [date, setDate] = useState(v.preferredDate ?? "");
  const [isBusiness, setIsBusiness] = useState(v.isBusiness === "true");
  const [stepError, setStepError] = useState("");
  const dateRef = useRef<HTMLInputElement>(null);
  // One id per page load. The server uses it to recognise a double-click or a
  // retried request and return the first booking instead of saving a second.
  const submissionRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (submissionRef.current && !submissionRef.current.value) {
      submissionRef.current.value = crypto.randomUUID();
    }
  }, []);

  // Date limits depend on the visitor's clock, so set them on the input after mount.
  useEffect(() => {
    const el = dateRef.current;
    if (!el) return;
    const now = new Date();
    el.min = toLocalIso(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1));
    el.max = toLocalIso(new Date(now.getFullYear() + 1, now.getMonth(), now.getDate()));
  }, []);

  // After a failed submit, jump to the first step that has an error.
  const [seenState, setSeenState] = useState(state);
  if (seenState !== state) {
    setSeenState(state);
    const keys = Object.keys(state.errors);
    const firstStep = [0, 1, 2].find((i) => STEP_FIELDS[i].some((f) => keys.includes(f)));
    if (firstStep !== undefined) setStep(firstStep);
  }

  const service = useMemo(() => getService(serviceSlug), [serviceSlug]);
  const outOfSeason =
    service && date ? !inSeason(service, Number(date.slice(5, 7))) : false;

  function err(name: keyof BookingFormState["errors"]) {
    const message = state.errors[name];
    return message ? (
      <p id={`${name}-error`} className="mt-1.5 text-sm font-medium text-danger">
        {message}
      </p>
    ) : null;
  }

  function next() {
    if (step === 0 && !serviceSlug) {
      setStepError("Choose a service to continue.");
      return;
    }
    if (step === 1) {
      const form = document.getElementById("booking-form") as HTMLFormElement | null;
      const required = ["preferredDate", "address", "city"];
      for (const name of required) {
        const el = form?.elements.namedItem(name) as HTMLInputElement | null;
        if (el && !el.value.trim()) {
          setStepError("Fill in the date and address to continue.");
          el.focus();
          return;
        }
      }
    }
    setStepError("");
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function back() {
    setStepError("");
    setStep((s) => Math.max(s - 1, 0));
  }

  return (
    <form id="booking-form" onSubmit={submitWithoutReset(formAction)} noValidate className="space-y-7">
      <input ref={submissionRef} type="hidden" name="submissionId" />
      {/* Progress */}
      <ol className="grid grid-cols-3 gap-2" aria-label="Booking steps">
        {STEPS.map((label, i) => (
          <li key={label} aria-current={i === step ? "step" : undefined}>
            <div
              className={`h-1.5 rounded-full transition-colors duration-300 ${i <= step ? "bg-brand" : "bg-rule"}`}
            />
            <p className="mt-2.5 flex items-center gap-1.5 whitespace-nowrap text-[12px] leading-tight sm:gap-2 sm:text-[13px]">
              <span
                aria-hidden="true"
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold sm:h-6 sm:w-6 sm:text-[12px] ${
                  i < step
                    ? "bg-brand text-white"
                    : i === step
                      ? "bg-forest text-white"
                      : "bg-band text-mute ring-1 ring-rule"
                }`}
              >
                {i < step ? (
                  <svg viewBox="0 0 20 20" className="h-3 w-3">
                    <path d="M4 10.5l4 4 8-9" stroke="currentColor" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  i + 1
                )}
              </span>
              <span className={i === step ? "font-semibold text-ink" : "font-medium text-mute"}>
                <span className="sr-only">Step {i + 1}: </span>
                {label}
              </span>
            </p>
          </li>
        ))}
      </ol>

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {/* Step 1: service */}
      <fieldset className={step === 0 ? "space-y-5" : "hidden"}>
        <legend className={LEGEND}>
          What do you need done?
        </legend>
        <input type="hidden" name="serviceSlug" value={serviceSlug} />
        <div className="space-y-5">
          {SERVICE_GROUPS.map((group) => (
            <div key={group}>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                {group}
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2.5">
                {SERVICES.filter((s) => s.group === group).map((s) => {
                  const selected = s.slug === serviceSlug;
                  return (
                    <button
                      type="button"
                      key={s.slug}
                      onClick={() => {
                        setServiceSlug(s.slug);
                        setStepError("");
                      }}
                      aria-pressed={selected}
                      className={`relative flex items-start gap-3 rounded-[14px] p-3.5 text-left transition-all duration-200 sm:p-4 ${
                        selected
                          ? "bg-brand/[0.06] shadow-[0_8px_20px_-14px_rgb(29_78_137/0.6)] ring-2 ring-brand"
                          : "bg-page ring-1 ring-rule hover:-translate-y-0.5 hover:shadow-[0_10px_22px_-16px_rgb(12_35_64/0.45)] hover:ring-brand/50"
                      }`}
                    >
                      <span className="hidden shrink-0 sm:block">
                        <ServiceIcon slug={s.slug} size={32} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block pr-5 text-[15px] font-semibold leading-[1.25] text-ink sm:text-[16px]">
                          {s.name}
                        </span>
                        <span className="mt-1 block text-[13px] leading-[1.3] text-mute">
                          <span className="block font-semibold text-brand sm:inline">{s.priceFrom}</span>
                          <span aria-hidden="true" className="hidden sm:inline"> · </span>
                          <span className="whitespace-nowrap">{seasonLabel(s)}</span>
                        </span>
                      </span>
                      {selected ? (
                        <span
                          aria-hidden="true"
                          className="absolute right-2.5 top-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-brand text-white"
                        >
                          <svg viewBox="0 0 20 20" className="h-3 w-3">
                            <path d="M4 10.5l4 4 8-9" stroke="currentColor" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        {err("serviceSlug")}

        {service ? (
          <div className="space-y-5 rounded-tile bg-band p-5 ring-1 ring-rule sm:p-6">
            <div>
              <label htmlFor="sizeOption" className={LABEL}>
                {service.sizeLabel}
              </label>
              <select
                id="sizeOption"
                name="sizeOption"
                key={service.slug}
                defaultValue={v.serviceSlug === service.slug ? v.sizeOption : ""}
                className={FIELD}
                aria-invalid={Boolean(state.errors.sizeOption)}
              >
                <option value="">Choose one</option>
                {service.sizeOptions.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
              {err("sizeOption")}
            </div>
            <div>
              <label htmlFor="details" className={LABEL}>
                Details
              </label>
              <p className="mt-0.5 text-[13px] leading-[1.4] text-mute">{service.detailsPrompt}</p>
              <textarea
                id="details"
                name="details"
                rows={3}
                maxLength={2000}
                defaultValue={v.details}
                className={FIELD}
                aria-invalid={Boolean(state.errors.details)}
              />
              {err("details")}
            </div>
          </div>
        ) : null}
      </fieldset>

      {/* Step 2: when and where */}
      <fieldset className={step === 1 ? "space-y-5" : "hidden"}>
        <legend className={LEGEND}>
          When and where?
        </legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="preferredDate" className={LABEL}>
              Preferred date
            </label>
            <input
              id="preferredDate"
              name="preferredDate"
              type="date"
              required
              ref={dateRef}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={FIELD}
              aria-invalid={Boolean(state.errors.preferredDate)}
              aria-describedby={state.errors.preferredDate ? "preferredDate-error" : undefined}
            />
            {err("preferredDate")}
          </div>
          <div>
            <label htmlFor="timeWindow" className={LABEL}>
              Time window
            </label>
            <select
              id="timeWindow"
              name="timeWindow"
              defaultValue={v.timeWindow || "flexible"}
              className={FIELD}
            >
              {TIME_WINDOWS.map((w) => (
                <option key={w.value} value={w.value}>
                  {w.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        {outOfSeason && service ? (
          <p className="rounded-[12px] border-l-4 border-accent bg-amber-50 px-4 py-3 text-sm text-ink">
            {service.name} usually runs {seasonLabel(service)}. Book anyway and
            we&apos;ll confirm if that date works.
          </p>
        ) : null}
        <div>
          <label htmlFor="address" className={LABEL}>
            Street address
          </label>
          <input
            id="address"
            name="address"
            required
            autoComplete="street-address"
            defaultValue={v.address}
            className={FIELD}
            aria-invalid={Boolean(state.errors.address)}
          />
          {err("address")}
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="city" className={LABEL}>
              City
            </label>
            <input
              id="city"
              name="city"
              required
              autoComplete="address-level2"
              defaultValue={v.city || "Edmonton"}
              className={FIELD}
              aria-invalid={Boolean(state.errors.city)}
            />
            {err("city")}
          </div>
          <div>
            <label htmlFor="postalCode" className={LABEL}>
              Postal code <span className="font-normal text-mute">(optional)</span>
            </label>
            <input
              id="postalCode"
              name="postalCode"
              autoComplete="postal-code"
              defaultValue={v.postalCode}
              className={`${FIELD} uppercase`}
              aria-invalid={Boolean(state.errors.postalCode)}
            />
            {err("postalCode")}
          </div>
        </div>
      </fieldset>

      {/* Step 3: details */}
      <fieldset className={step === 2 ? "space-y-5" : "hidden"}>
        <legend className={LEGEND}>
          How do we reach you?
        </legend>
        <div>
          <label htmlFor="customerName" className={LABEL}>
            Full name
          </label>
          <input
            id="customerName"
            name="customerName"
            autoComplete="name"
            defaultValue={v.customerName}
            className={FIELD}
            aria-invalid={Boolean(state.errors.customerName)}
          />
          {err("customerName")}
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="customerEmail" className={LABEL}>
              Email
            </label>
            <input
              id="customerEmail"
              name="customerEmail"
              type="email"
              autoComplete="email"
              defaultValue={v.customerEmail}
              className={FIELD}
              aria-invalid={Boolean(state.errors.customerEmail)}
            />
            {err("customerEmail")}
          </div>
          <div>
            <label htmlFor="customerPhone" className={LABEL}>
              Phone
            </label>
            <input
              id="customerPhone"
              name="customerPhone"
              type="tel"
              autoComplete="tel"
              defaultValue={v.customerPhone}
              className={FIELD}
              aria-invalid={Boolean(state.errors.customerPhone)}
            />
            {err("customerPhone")}
          </div>
        </div>
        <label className="flex cursor-pointer items-center gap-3 rounded-[12px] bg-band px-4 py-3.5 text-[15px] text-ink ring-1 ring-rule">
          <input
            type="checkbox"
            name="isBusiness"
            checked={isBusiness}
            onChange={(e) => setIsBusiness(e.target.checked)}
            className="h-[18px] w-[18px] shrink-0 accent-brand"
          />
          For a business or a property I manage
        </label>
        {isBusiness ? (
          <div>
            <label htmlFor="businessName" className={LABEL}>
              Business name
            </label>
            <input
              id="businessName"
              name="businessName"
              autoComplete="organization"
              defaultValue={v.businessName}
              className={FIELD}
              aria-invalid={Boolean(state.errors.businessName)}
            />
            {err("businessName")}
          </div>
        ) : null}
        {state.errors.form ? (
          <p className="rounded-[12px] bg-danger-50 px-4 py-3 text-sm font-medium text-danger ring-1 ring-danger/25" role="alert">
            {state.errors.form}
          </p>
        ) : null}
        <p className="text-[13px] text-mute">
          We only use your details for this job.
        </p>
      </fieldset>

      {stepError ? (
        <p className="rounded-[12px] bg-danger-50 px-4 py-3 text-sm font-medium text-danger ring-1 ring-danger/25" role="alert">
          {stepError}
        </p>
      ) : null}

      <div className="flex items-center justify-between gap-3 border-t border-rule pt-6">
        {step > 0 ? (
          <button type="button" onClick={back} className="btn-secondary">
            Back
          </button>
        ) : (
          <span className="hidden sm:block" />
        )}
        {step < STEPS.length - 1 ? (
          <button key="continue" type="button" onClick={next} className="btn-cta flex-1 px-7 py-3.5 text-center text-[17px] shadow-[0_10px_24px_-12px_rgb(242_181_68/0.9)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none sm:min-w-[180px]">
            Continue
          </button>
        ) : (
          <button key="submit" type="submit" disabled={pending} className="btn-cta flex-1 px-7 py-3.5 text-center text-[17px] shadow-[0_10px_24px_-12px_rgb(242_181_68/0.9)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none sm:min-w-[180px]">
            {pending ? "Sending…" : "Request my quote"}
          </button>
        )}
      </div>
    </form>
  );
}
