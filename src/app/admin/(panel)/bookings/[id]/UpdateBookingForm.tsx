"use client";

import { submitWithoutReset } from "@/lib/submit";
import { useActionState } from "react";
import type { Booking, Crew } from "@/db/schema";
import { STATUS_LABEL, STATUS_ORDER } from "@/lib/status";
import { updateBooking, type UpdateState } from "../../actions";

const initial: UpdateState = { ok: false, error: "" };

export function UpdateBookingForm({ booking, crews }: { booking: Booking; crews: Crew[] }) {
  const action = updateBooking.bind(null, booking.id);
  const [state, formAction, pending] = useActionState(action, initial);

  return (
    <form onSubmit={submitWithoutReset(formAction)} className="mt-5 space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="status" className="text-sm font-semibold">
            Status
          </label>
          <select id="status" name="status" defaultValue={booking.status} className="input mt-1.5">
            {STATUS_ORDER.map((s) => (
              <option key={s} value={s}>
                {STATUS_LABEL[s]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="crewId" className="text-sm font-semibold">
            Crew
          </label>
          <select id="crewId" name="crewId" defaultValue={booking.crewId ?? ""} className="input mt-1.5">
            <option value="">Unassigned</option>
            {crews
              .filter((c) => c.active || c.id === booking.crewId)
              .map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.leadName})
                </option>
              ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="scheduledDate" className="text-sm font-semibold">
          Scheduled date
        </label>
        <input
          id="scheduledDate"
          name="scheduledDate"
          type="date"
          defaultValue={booking.scheduledDate ?? booking.preferredDate}
          className="input mt-1.5"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <MoneyField name="quotedPrice" label="Quoted price ($)" value={booking.quotedPrice} />
        <MoneyField name="finalPrice" label="Final price ($)" value={booking.finalPrice} hint="Leave blank to use the quote" />
        <MoneyField name="labourHours" label="Labour hours (all crew)" value={booking.labourHours} hint="e.g. 2 people × 1.5 h = 3" />
        <MoneyField name="directCosts" label="Direct costs ($)" value={booking.directCosts} hint="Dump fees, supplies, fuel" />
      </div>

      <div>
        <label htmlFor="internalNotes" className="text-sm font-semibold">
          Internal notes
        </label>
        <textarea
          id="internalNotes"
          name="internalNotes"
          rows={4}
          maxLength={5000}
          defaultValue={booking.internalNotes ?? ""}
          className="input mt-1.5"
        />
      </div>

      {state.error ? (
        <p className="rounded-lg bg-danger-50 px-3 py-2 text-sm text-danger" role="alert">
          {state.error}
        </p>
      ) : null}
      {state.ok ? (
        <p className="rounded-lg bg-river-50 px-3 py-2 text-sm text-river-800" role="status">
          Saved.
        </p>
      ) : null}

      <button type="submit" disabled={pending} className="btn-primary">
        {pending ? "Saving…" : "Save changes"}
      </button>
    </form>
  );
}

function MoneyField({
  name,
  label,
  value,
  hint,
}: {
  name: string;
  label: string;
  value: string | null;
  hint?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-semibold">
        {label}
      </label>
      <input id={name} name={name} inputMode="decimal" defaultValue={value ?? ""} className="input mt-1.5" />
      {hint ? <p className="mt-1 text-xs text-muted">{hint}</p> : null}
    </div>
  );
}
