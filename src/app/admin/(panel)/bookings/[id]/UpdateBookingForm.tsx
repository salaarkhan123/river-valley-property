"use client";

import { submitWithoutReset } from "@/lib/submit";
import { useActionState } from "react";
import type { Booking, Crew, Place } from "@/db/schema";
import { STATUS_LABEL, STATUS_ORDER } from "@/lib/status";
import { updateBooking, type UpdateState } from "../../actions";

const initial: UpdateState = { ok: false, error: "" };

export function UpdateBookingForm({
  booking,
  crews,
  places,
}: {
  booking: Booking;
  crews: Crew[];
  places: Place[];
}) {
  const depots = places.filter((p) => p.kind === "truck_depot" && (p.active || p.id === booking.truckDepotId));
  const dumps = places.filter((p) => p.kind === "dump" && (p.active || p.id === booking.dumpId));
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
      </div>

      <fieldset className="rounded-lg border border-line p-4">
        <legend className="px-1 text-sm font-semibold">Truck route</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="truckDepotId" className="text-sm font-semibold">
              Truck pickup and return
            </label>
            <select id="truckDepotId" name="truckDepotId" defaultValue={booking.truckDepotId ?? ""} className="input mt-1.5">
              <option value="">Not set</option>
              {depots.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="dumpId" className="text-sm font-semibold">
              Dump
            </label>
            <select id="dumpId" name="dumpId" defaultValue={booking.dumpId ?? ""} className="input mt-1.5">
              <option value="">None</option>
              {dumps.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
          <MoneyField
            name="kmDriven"
            label="Kilometres driven"
            value={booking.kmDriven}
            hint="Pickup, customer, dump, back to return. From the route check or the odometer."
          />
          <MoneyField
            name="truckCost"
            label="Truck cost ($)"
            value={booking.truckCost}
            hint="From the rental receipt. Leave blank to estimate from the kilometres."
          />
        </div>
        {places.length === 0 ? (
          <p className="mt-3 text-xs text-muted">Add truck and dump locations under Locations to pick them here.</p>
        ) : null}
      </fieldset>

      <fieldset className="rounded-lg border border-line p-4">
        <legend className="px-1 text-sm font-semibold">Labour and other costs</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <MoneyField
            name="contractorPay"
            label="Paid to contractors ($)"
            value={booking.contractorPay}
            hint="Total paid out for this job. Leave blank to use hours × the labour rate."
          />
          <MoneyField name="labourHours" label="Labour hours (all crew)" value={booking.labourHours} hint="e.g. 2 people × 1.5 h = 3" />
          <MoneyField name="directCosts" label="Other costs ($)" value={booking.directCosts} hint="Dump fees and supplies. Not the truck." />
        </div>
      </fieldset>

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
