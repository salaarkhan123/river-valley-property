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
import { createBooking } from "./actions";

const STEPS = ["Service", "When and where", "Your details"] as const;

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
      <p id={`${name}-error`} className="mt-1.5 text-sm text-danger">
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
    <form id="booking-form" onSubmit={submitWithoutReset(formAction)} noValidate className="space-y-8">
      {/* Progress */}
      <ol className="grid grid-cols-3 gap-2" aria-label="Booking steps">
        {STEPS.map((label, i) => (
          <li key={label}>
            <div
              className={`h-1.5 rounded-full ${i <= step ? "bg-river-700" : "bg-line"}`}
            />
            <p
              className={`mt-2 text-xs font-medium ${i === step ? "text-ink" : "text-muted"}`}
              aria-current={i === step ? "step" : undefined}
            >
              {i + 1}. {label}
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
      <fieldset className={step === 0 ? "space-y-6" : "hidden"}>
        <legend className="text-[28px] font-semibold tracking-[-0.022em] text-ink">
          What do you need done?
        </legend>
        <input type="hidden" name="serviceSlug" value={serviceSlug} />
        <div className="space-y-5">
          {SERVICE_GROUPS.map((group) => (
            <div key={group}>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                {group}
              </p>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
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
                      className={`rounded-2xl border p-4 text-left transition-all duration-200 ${
                        selected
                          ? "border-brand bg-river-50 ring-2 ring-brand"
                          : "border-rule bg-white hover:-translate-y-0.5 hover:border-brand/60"
                      }`}
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-ink">{s.name}</span>
                        <span className="text-xs font-semibold text-river-800">
                          {s.priceFrom}
                        </span>
                      </span>
                      <span className="mt-1 block text-xs text-muted">
                        {seasonLabel(s)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        {err("serviceSlug")}

        {service ? (
          <div className="space-y-5 rounded-tile bg-band p-6">
            <div>
              <label htmlFor="sizeOption" className="text-sm font-semibold">
                {service.sizeLabel}
              </label>
              <select
                id="sizeOption"
                name="sizeOption"
                key={service.slug}
                defaultValue={v.serviceSlug === service.slug ? v.sizeOption : ""}
                className="input mt-1.5"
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
              <label htmlFor="details" className="text-sm font-semibold">
                Details
              </label>
              <p className="text-xs text-muted">{service.detailsPrompt}</p>
              <textarea
                id="details"
                name="details"
                rows={4}
                maxLength={2000}
                defaultValue={v.details}
                className="input mt-1.5"
                aria-invalid={Boolean(state.errors.details)}
              />
              {err("details")}
            </div>
          </div>
        ) : null}
      </fieldset>

      {/* Step 2: when and where */}
      <fieldset className={step === 1 ? "space-y-5" : "hidden"}>
        <legend className="text-[28px] font-semibold tracking-[-0.022em] text-ink">
          When and where?
        </legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="preferredDate" className="text-sm font-semibold">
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
              className="input mt-1.5"
              aria-invalid={Boolean(state.errors.preferredDate)}
              aria-describedby={state.errors.preferredDate ? "preferredDate-error" : undefined}
            />
            {err("preferredDate")}
          </div>
          <div>
            <label htmlFor="timeWindow" className="text-sm font-semibold">
              Time window
            </label>
            <select
              id="timeWindow"
              name="timeWindow"
              defaultValue={v.timeWindow || "flexible"}
              className="input mt-1.5"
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
          <p className="rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-600">
            {service.name} usually runs {seasonLabel(service)}. You can still
            book, and we&apos;ll confirm whether that date works.
          </p>
        ) : null}
        <div>
          <label htmlFor="address" className="text-sm font-semibold">
            Street address
          </label>
          <input
            id="address"
            name="address"
            required
            autoComplete="street-address"
            defaultValue={v.address}
            className="input mt-1.5"
            aria-invalid={Boolean(state.errors.address)}
          />
          {err("address")}
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="city" className="text-sm font-semibold">
              City
            </label>
            <input
              id="city"
              name="city"
              required
              autoComplete="address-level2"
              defaultValue={v.city || "Edmonton"}
              className="input mt-1.5"
              aria-invalid={Boolean(state.errors.city)}
            />
            {err("city")}
          </div>
          <div>
            <label htmlFor="postalCode" className="text-sm font-semibold">
              Postal code <span className="font-normal text-muted">(optional)</span>
            </label>
            <input
              id="postalCode"
              name="postalCode"
              autoComplete="postal-code"
              defaultValue={v.postalCode}
              className="input mt-1.5 uppercase"
              aria-invalid={Boolean(state.errors.postalCode)}
            />
            {err("postalCode")}
          </div>
        </div>
      </fieldset>

      {/* Step 3: details */}
      <fieldset className={step === 2 ? "space-y-5" : "hidden"}>
        <legend className="text-[28px] font-semibold tracking-[-0.022em] text-ink">
          How do we reach you?
        </legend>
        <div>
          <label htmlFor="customerName" className="text-sm font-semibold">
            Full name
          </label>
          <input
            id="customerName"
            name="customerName"
            autoComplete="name"
            defaultValue={v.customerName}
            className="input mt-1.5"
            aria-invalid={Boolean(state.errors.customerName)}
          />
          {err("customerName")}
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="customerEmail" className="text-sm font-semibold">
              Email
            </label>
            <input
              id="customerEmail"
              name="customerEmail"
              type="email"
              autoComplete="email"
              defaultValue={v.customerEmail}
              className="input mt-1.5"
              aria-invalid={Boolean(state.errors.customerEmail)}
            />
            {err("customerEmail")}
          </div>
          <div>
            <label htmlFor="customerPhone" className="text-sm font-semibold">
              Phone
            </label>
            <input
              id="customerPhone"
              name="customerPhone"
              type="tel"
              autoComplete="tel"
              defaultValue={v.customerPhone}
              className="input mt-1.5"
              aria-invalid={Boolean(state.errors.customerPhone)}
            />
            {err("customerPhone")}
          </div>
        </div>
        <label className="flex items-center gap-3 text-sm">
          <input
            type="checkbox"
            name="isBusiness"
            checked={isBusiness}
            onChange={(e) => setIsBusiness(e.target.checked)}
            className="h-4 w-4 accent-river-700"
          />
          This is for a business or property I manage
        </label>
        {isBusiness ? (
          <div>
            <label htmlFor="businessName" className="text-sm font-semibold">
              Business name
            </label>
            <input
              id="businessName"
              name="businessName"
              autoComplete="organization"
              defaultValue={v.businessName}
              className="input mt-1.5"
              aria-invalid={Boolean(state.errors.businessName)}
            />
            {err("businessName")}
          </div>
        ) : null}
        {state.errors.form ? (
          <p className="rounded-lg bg-danger-50 px-4 py-3 text-sm text-danger" role="alert">
            {state.errors.form}
          </p>
        ) : null}
        <p className="text-xs text-muted">
          We&apos;ll use your details only to confirm and carry out this job.
        </p>
      </fieldset>

      {stepError ? (
        <p className="text-sm text-danger" role="alert">
          {stepError}
        </p>
      ) : null}

      <div className="flex items-center justify-between gap-3 border-t border-line pt-6">
        {step > 0 ? (
          <button type="button" onClick={back} className="btn-secondary">
            Back
          </button>
        ) : (
          <span />
        )}
        {step < STEPS.length - 1 ? (
          <button type="button" onClick={next} className="btn-primary">
            Continue
          </button>
        ) : (
          <button type="submit" disabled={pending} className="btn-primary">
            {pending ? "Sending…" : "Request booking"}
          </button>
        )}
      </div>
    </form>
  );
}
