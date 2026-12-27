"use client";

import { useActionState, useRef } from "react";
import { createPlace, type PlaceState } from "../actions";

const initial: PlaceState = { error: "" };

export function PlaceForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, action, pending] = useActionState(async (prev: PlaceState, formData: FormData) => {
    const result = await createPlace(prev, formData);
    if (!result.error) formRef.current?.reset();
    return result;
  }, initial);

  return (
    <form ref={formRef} action={action} className="mt-4 grid gap-4 sm:grid-cols-3">
      <div>
        <label htmlFor="kind" className="text-sm font-semibold">
          Type
        </label>
        <select id="kind" name="kind" defaultValue="truck_depot" className="input mt-1.5">
          <option value="truck_depot">Truck pickup and return</option>
          <option value="dump">Dump or Eco Station</option>
        </select>
      </div>
      <div>
        <label htmlFor="name" className="text-sm font-semibold">
          Name
        </label>
        <input id="name" name="name" placeholder="U-Haul 51 Ave" className="input mt-1.5" />
      </div>
      <div>
        <label htmlFor="address" className="text-sm font-semibold">
          Street address
        </label>
        <input id="address" name="address" placeholder="9521 51 Ave NW, Edmonton" className="input mt-1.5" />
      </div>
      {state.error ? (
        <p className="text-sm text-danger sm:col-span-3" role="alert">
          {state.error}
        </p>
      ) : null}
      <div className="sm:col-span-3">
        <button type="submit" disabled={pending} className="btn-primary">
          {pending ? "Adding…" : "Add location"}
        </button>
      </div>
    </form>
  );
}
