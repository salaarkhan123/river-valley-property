import { Suspense } from "react";
import { asc } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { requireAdmin } from "@/lib/auth";
import { toggleCrew } from "../actions";
import { CrewForm } from "./CrewForm";

export const metadata = { title: "Crews" };

async function CrewList() {
  await requireAdmin();
  const crews = await getDb().select().from(schema.crews).orderBy(asc(schema.crews.name));
  if (crews.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-line bg-white px-5 py-8 text-center text-sm text-muted">
        No crews yet. Add your first crew to start assigning jobs.
      </p>
    );
  }
  return (
    <ul className="divide-y divide-line rounded-xl border border-line bg-white">
      {crews.map((c) => (
        <li key={c.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-sm">
          <div>
            <p className="font-semibold">
              {c.name}
              {!c.active ? <span className="ml-2 text-xs font-normal text-muted">(inactive)</span> : null}
            </p>
            <p className="text-muted">
              Lead: {c.leadName}
              {c.leadPhone ? ` · ${c.leadPhone}` : ""}
            </p>
          </div>
          <form action={toggleCrew.bind(null, c.id)}>
            <button className="btn-secondary !py-1.5 text-xs">
              {c.active ? "Deactivate" : "Reactivate"}
            </button>
          </form>
        </li>
      ))}
    </ul>
  );
}

export default function CrewsPage() {
  return (
    <div className="max-w-3xl">
      <h1 className="font-semibold text-3xl tracking-[-0.022em] text-ink">Crews</h1>
      <div className="mt-8 grid gap-8">
        <Suspense fallback={<div className="h-40 animate-pulse rounded-xl bg-white" />}>
          <CrewList />
        </Suspense>
        <section className="rounded-xl border border-line bg-white p-5">
          <h2 className="font-semibold">Add a crew</h2>
          <CrewForm />
        </section>
      </div>
    </div>
  );
}
