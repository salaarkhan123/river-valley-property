import { Suspense } from "react";
import { asc } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { requireAdmin } from "@/lib/auth";
import { togglePlace } from "../actions";
import { PlaceForm } from "./PlaceForm";

export const metadata = { title: "Locations" };

const KIND_LABEL = { truck_depot: "Truck pickup and return", dump: "Dump or Eco Station" } as const;

async function PlaceList() {
  await requireAdmin();
  const places = await getDb()
    .select()
    .from(schema.places)
    .orderBy(asc(schema.places.kind), asc(schema.places.name));
  if (places.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-line bg-white px-5 py-8 text-center text-sm text-muted">
        No locations yet. Add where you pick up the truck and where you dump, then choose them on each job.
      </p>
    );
  }
  return (
    <ul className="divide-y divide-line rounded-xl border border-line bg-white">
      {places.map((p) => (
        <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-sm">
          <div>
            <p className="font-semibold">
              {p.name}
              {!p.active ? <span className="ml-2 text-xs font-normal text-muted">(inactive)</span> : null}
            </p>
            <p className="text-muted">
              {KIND_LABEL[p.kind]} · {p.address}
            </p>
          </div>
          <form action={togglePlace.bind(null, p.id)}>
            <button className="btn-secondary !py-1.5 text-xs">{p.active ? "Deactivate" : "Reactivate"}</button>
          </form>
        </li>
      ))}
    </ul>
  );
}

export default function PlacesPage() {
  return (
    <div className="max-w-3xl">
      <h1 className="font-semibold text-3xl tracking-[-0.022em] text-ink">Locations</h1>
      <p className="mt-2 text-sm text-muted">
        Truck rental locations and dumps. On each job you pick one of each, check the route distance, and enter the
        kilometres so the truck cost is right.
      </p>
      <div className="mt-8 grid gap-8">
        <Suspense fallback={<div className="h-40 animate-pulse rounded-xl bg-white" />}>
          <PlaceList />
        </Suspense>
        <section className="rounded-xl border border-line bg-white p-5">
          <h2 className="font-semibold">Add a location</h2>
          <PlaceForm />
        </section>
      </div>
    </div>
  );
}
