"use client";

import { useActionState, useRef } from "react";
import { createCrew, type CrewState } from "../actions";

const initial: CrewState = { error: "" };

export function CrewForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, action, pending] = useActionState(async (prev: CrewState, formData: FormData) => {
    const result = await createCrew(prev, formData);
    if (!result.error) formRef.current?.reset();
    return result;
  }, initial);

  return (
    <form ref={formRef} action={action} className="mt-4 grid gap-4 sm:grid-cols-3">
      <div>
        <label htmlFor="name" className="text-sm font-semibold">
          Crew name
        </label>
        <input id="name" name="name" placeholder="Crew A" className="input mt-1.5" />
      </div>
      <div>
        <label htmlFor="leadName" className="text-sm font-semibold">
          Crew lead
        </label>
        <input id="leadName" name="leadName" className="input mt-1.5" />
      </div>
      <div>
        <label htmlFor="leadPhone" className="text-sm font-semibold">
          Lead phone
        </label>
        <input id="leadPhone" name="leadPhone" type="tel" className="input mt-1.5" />
      </div>
      {state.error ? (
        <p className="text-sm text-danger sm:col-span-3" role="alert">
          {state.error}
        </p>
      ) : null}
      <div className="sm:col-span-3">
        <button type="submit" disabled={pending} className="btn-primary">
          {pending ? "Adding…" : "Add crew"}
        </button>
      </div>
    </form>
  );
}
