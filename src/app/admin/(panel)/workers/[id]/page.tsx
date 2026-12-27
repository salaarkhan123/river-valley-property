import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { asc, desc, eq } from "drizzle-orm";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { CopyField } from "@/components/admin/CopyField";
import { DocumentUpload } from "@/components/DocumentUpload";
import { getDb, schema } from "@/db";
import { requireAdmin } from "@/lib/auth";
import { DOCUMENT_KINDS } from "@/lib/worker-files";
import { deleteDocument, deleteWorker, removeDocumentFile, resetUploadLink, reviewDocument } from "../actions";
import { WorkerForm } from "../WorkerForm";

export const metadata = { title: "Worker" };

const STATUS = {
  pending: { label: "To review", className: "bg-danger-50 text-danger" },
  accepted: { label: "Accepted", className: "bg-river-100 text-river-900" },
  rejected: { label: "Not accepted", className: "bg-line/60 text-muted" },
} as const;

const when = new Intl.DateTimeFormat("en-CA", { dateStyle: "medium", timeStyle: "short", timeZone: "America/Edmonton" });

function size(bytes: number) {
  return bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

async function WorkerDetail({ params }: { params: PageProps<"/admin/workers/[id]">["params"] }) {
  await requireAdmin();
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0) notFound();

  const db = getDb();
  const [worker] = await db.select().from(schema.workers).where(eq(schema.workers.id, id)).limit(1);
  if (!worker) notFound();
  const [crews, documents, h] = await Promise.all([
    db.select().from(schema.crews).orderBy(asc(schema.crews.name)),
    db
      .select()
      .from(schema.workerDocuments)
      .where(eq(schema.workerDocuments.workerId, id))
      .orderBy(desc(schema.workerDocuments.createdAt)),
    headers(),
  ]);
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "";
  const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const uploadLink = `${proto}://${host}/upload/${worker.uploadToken}`;
  const kindLabel = (kind: string) => DOCUMENT_KINDS.find((k) => k.value === kind)?.label ?? kind;

  return (
    <div className="grid gap-6">
      <h1 className="font-semibold text-3xl tracking-[-0.022em] text-ink">
        {worker.name}
        {!worker.active ? <span className="ml-3 text-base font-normal text-muted">(inactive)</span> : null}
      </h1>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-line bg-white p-5">
          <h2 className="font-semibold">Details</h2>
          <div className="mt-4">
            <WorkerForm worker={worker} crews={crews} />
          </div>
        </section>

        <div className="grid content-start gap-6">
          <section className="rounded-xl border border-line bg-white p-5 text-sm">
            <h2 className="font-semibold">Private upload link</h2>
            <p className="mt-2 text-muted">
              Text or email this to {worker.name.split(" ")[0]}. They can upload with it but cannot see anything.
              {!worker.active ? " The link is off while the worker is inactive." : ""}
            </p>
            <div className="mt-3">
              <CopyField value={uploadLink} label="Upload link" />
            </div>
            <form action={resetUploadLink.bind(null, worker.id)} className="mt-3">
              <ConfirmButton
                message="Make a new link? The old link stops working."
                className="text-xs font-medium text-muted underline hover:text-ink"
              >
                Cancel this link and make a new one
              </ConfirmButton>
            </form>
          </section>

          <section className="rounded-xl border border-line bg-white p-5">
            <h2 className="font-semibold">Upload for them</h2>
            <p className="mt-2 text-sm text-muted">For a paper copy you scanned or a file they emailed you.</p>
            <div className="mt-4">
              <DocumentUpload endpoint={`/admin/workers/${worker.id}/upload`} />
            </div>
          </section>
        </div>
      </div>

      <section className="rounded-xl border border-line bg-white p-5">
        <h2 className="font-semibold">Documents</h2>
        {documents.length === 0 ? (
          <p className="mt-3 text-sm text-muted">Nothing uploaded yet.</p>
        ) : (
          <ul className="mt-3 divide-y divide-line text-sm">
            {documents.map((doc) => (
              <li key={doc.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                <div className="min-w-0">
                  <p className="font-semibold">
                    {kindLabel(doc.kind)}
                    <span className={`ml-2 rounded-full px-2.5 py-1 text-xs ${STATUS[doc.status].className}`}>
                      {STATUS[doc.status].label}
                    </span>
                  </p>
                  <p className="mt-1 text-muted">
                    {doc.fileName} · {size(doc.sizeBytes)} · uploaded {when.format(doc.createdAt)} by{" "}
                    {doc.uploadedBy === "worker" ? "the worker" : "you"}
                    {doc.reviewedAt ? ` · reviewed ${when.format(doc.reviewedAt)}` : ""}
                  </p>
                  {doc.fileRemovedAt ? (
                    <p className="mt-1 text-xs text-muted">File deleted {when.format(doc.fileRemovedAt)}. Record kept.</p>
                  ) : null}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {!doc.fileRemovedAt ? (
                    <a
                      href={`/admin/workers/documents/${doc.id}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-secondary !py-1.5 text-xs"
                    >
                      View
                    </a>
                  ) : null}
                  {doc.status !== "accepted" ? (
                    <form action={reviewDocument.bind(null, doc.id, "accepted")}>
                      <button className="btn-secondary !py-1.5 text-xs">Accept</button>
                    </form>
                  ) : null}
                  {doc.status !== "rejected" ? (
                    <form action={reviewDocument.bind(null, doc.id, "rejected")}>
                      <button className="btn-secondary !py-1.5 text-xs">Don&apos;t accept</button>
                    </form>
                  ) : null}
                  {!doc.fileRemovedAt ? (
                    <form action={removeDocumentFile.bind(null, doc.id)}>
                      <ConfirmButton
                        message="Delete the file and keep the record? The file cannot be recovered."
                        className="btn-secondary !py-1.5 text-xs"
                      >
                        Delete file, keep record
                      </ConfirmButton>
                    </form>
                  ) : null}
                  <form action={deleteDocument.bind(null, doc.id)}>
                    <ConfirmButton
                      message="Delete this document and its record? This cannot be undone."
                      className="btn-secondary !py-1.5 text-xs !text-danger"
                    >
                      Delete
                    </ConfirmButton>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-4 text-xs text-muted">
          Once you have reviewed a record check, delete the file and keep the record. You hold less sensitive
          information that way.
        </p>
      </section>

      <section className="rounded-xl border border-danger/30 bg-white p-5 text-sm">
        <h2 className="font-semibold">Remove worker</h2>
        <p className="mt-2 text-muted">Deletes their contact details and every document and file. This cannot be undone.</p>
        <form action={deleteWorker.bind(null, worker.id)} className="mt-3">
          <ConfirmButton
            message={`Delete ${worker.name} and all of their documents? This cannot be undone.`}
            className="btn-secondary !py-1.5 text-xs !text-danger"
          >
            Delete worker and all documents
          </ConfirmButton>
        </form>
      </section>
    </div>
  );
}

export default function WorkerPage(props: PageProps<"/admin/workers/[id]">) {
  return (
    <div className="max-w-5xl">
      <Link href="/admin/workers" className="text-sm font-medium text-muted hover:text-river-800">
        ← Workers
      </Link>
      <div className="mt-4">
        <Suspense fallback={<div className="h-96 animate-pulse rounded-xl bg-white" />}>
          <WorkerDetail params={props.params} />
        </Suspense>
      </div>
    </div>
  );
}
