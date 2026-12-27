import Link from "next/link";
import { Suspense } from "react";
import { asc, desc, eq, sql } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { requireAdmin } from "@/lib/auth";
import { WorkerForm } from "./WorkerForm";

export const metadata = { title: "Workers" };

async function WorkerList() {
  await requireAdmin();
  const db = getDb();
  const w = schema.workers;
  const d = schema.workerDocuments;
  const [rows, crews] = await Promise.all([
    db
      .select({
        id: w.id,
        name: w.name,
        role: w.role,
        phone: w.phone,
        email: w.email,
        active: w.active,
        crew: schema.crews.name,
        // One grouped pass over documents, not one query per worker.
        pending: sql<number>`(count(${d.id}) filter (where ${d.status} = 'pending'))::int`,
        checkAccepted: sql<boolean>`coalesce(bool_or(${d.kind} = 'background_check' and ${d.status} = 'accepted'), false)`,
      })
      .from(w)
      .leftJoin(schema.crews, eq(schema.crews.id, w.crewId))
      .leftJoin(d, eq(d.workerId, w.id))
      .groupBy(w.id, schema.crews.name)
      .orderBy(desc(w.active), asc(w.name))
      .limit(500),
    db.select().from(schema.crews).orderBy(asc(schema.crews.name)),
  ]);

  return (
    <div className="grid gap-8">
      {rows.length === 0 ? (
        <p className="rounded-xl border border-dashed border-line bg-white px-5 py-8 text-center text-sm text-muted">
          No workers yet. Add one, then send them their private link to upload a criminal record check.
        </p>
      ) : (
        <ul className="divide-y divide-line rounded-xl border border-line bg-white">
          {rows.map((r) => (
            <li key={r.id}>
              <Link href={`/admin/workers/${r.id}`} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-sm hover:bg-river-50">
                <div>
                  <p className="font-semibold">
                    {r.name}
                    {!r.active ? <span className="ml-2 text-xs font-normal text-muted">(inactive)</span> : null}
                  </p>
                  <p className="text-muted">
                    {[r.role, r.crew, r.phone, r.email].filter(Boolean).join(" · ") || "No details yet"}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold">
                  {r.pending > 0 ? (
                    <span className="rounded-full bg-danger-50 px-2.5 py-1 text-danger">{r.pending} to review</span>
                  ) : null}
                  <span
                    className={`rounded-full px-2.5 py-1 ${r.checkAccepted ? "bg-river-100 text-river-900" : "bg-line/60 text-muted"}`}
                  >
                    {r.checkAccepted ? "Record check accepted" : "No accepted record check"}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
      <section className="rounded-xl border border-line bg-white p-5">
        <h2 className="font-semibold">Add a worker</h2>
        <div className="mt-4">
          <WorkerForm crews={crews} />
        </div>
      </section>
    </div>
  );
}

export default function WorkersPage() {
  return (
    <div className="max-w-4xl">
      <h1 className="font-semibold text-3xl tracking-[-0.022em] text-ink">Workers</h1>
      <p className="mt-2 text-sm text-muted">
        Contact details and documents for everyone who works jobs. Each worker gets a private link to upload their
        criminal record check; only you can open what they send.
      </p>
      <div className="mt-8">
        <Suspense fallback={<div className="h-64 animate-pulse rounded-xl bg-white" />}>
          <WorkerList />
        </Suspense>
      </div>
    </div>
  );
}
