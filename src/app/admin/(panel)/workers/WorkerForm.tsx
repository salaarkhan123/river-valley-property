"use client";

import { useActionState } from "react";
import type { Crew, Worker } from "@/db/schema";
import { createWorker, updateWorker, type WorkerState } from "./actions";

const initial: WorkerState = { error: "" };

export function WorkerForm({ worker, crews }: { worker?: Worker; crews: Crew[] }) {
  const [state, action, pending] = useActionState(
    worker ? updateWorker.bind(null, worker.id) : createWorker,
    initial,
  );
  const crewOptions = crews.filter((c) => c.active || c.id === worker?.crewId);

  return (
    <form action={action} className="grid gap-4 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className="text-sm font-semibold">
          Name
        </label>
        <input id="name" name="name" defaultValue={worker?.name ?? ""} className="input mt-1.5" autoComplete="off" />
      </div>
      <div>
        <label htmlFor="role" className="text-sm font-semibold">
          Role
        </label>
        <input id="role" name="role" defaultValue={worker?.role ?? ""} placeholder="Hauler, cleaner, driver" className="input mt-1.5" />
      </div>
      <div>
        <label htmlFor="phone" className="text-sm font-semibold">
          Phone
        </label>
        <input id="phone" name="phone" type="tel" defaultValue={worker?.phone ?? ""} className="input mt-1.5" autoComplete="off" />
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-semibold">
          Email
        </label>
        <input id="email" name="email" type="email" defaultValue={worker?.email ?? ""} className="input mt-1.5" autoComplete="off" />
      </div>
      <div>
        <label htmlFor="payTerms" className="text-sm font-semibold">
          Pay terms
        </label>
        <input id="payTerms" name="payTerms" defaultValue={worker?.payTerms ?? ""} placeholder="Per job, or $20 an hour" className="input mt-1.5" />
      </div>
      <div>
        <label htmlFor="crewId" className="text-sm font-semibold">
          Crew
        </label>
        <select id="crewId" name="crewId" defaultValue={worker?.crewId ?? ""} className="input mt-1.5">
          <option value="">No crew</option>
          {crewOptions.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="startDate" className="text-sm font-semibold">
          Start date
        </label>
        <input id="startDate" name="startDate" type="date" defaultValue={worker?.startDate ?? ""} className="input mt-1.5" />
      </div>
      {worker ? (
        <label className="flex items-center gap-2.5 self-end pb-3 text-sm font-semibold">
          <input type="checkbox" name="active" defaultChecked={worker.active} />
          Active (can upload and be assigned)
        </label>
      ) : null}
      <div className="sm:col-span-2">
        <label htmlFor="notes" className="text-sm font-semibold">
          Notes
        </label>
        <textarea id="notes" name="notes" rows={3} defaultValue={worker?.notes ?? ""} className="input mt-1.5" />
      </div>
      {state.error ? (
        <p className="text-sm text-danger sm:col-span-2" role="alert">
          {state.error}
        </p>
      ) : null}
      <div className="flex items-center gap-3 sm:col-span-2">
        <button type="submit" disabled={pending} className="btn-primary">
          {pending ? "Saving…" : worker ? "Save changes" : "Add worker"}
        </button>
        {state.saved ? <span className="text-sm font-medium text-river-800">Saved.</span> : null}
      </div>
    </form>
  );
}
