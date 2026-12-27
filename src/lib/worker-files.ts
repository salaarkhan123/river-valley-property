import "server-only";
import { count, eq } from "drizzle-orm";
import { getDb, schema } from "@/db";
import type { WorkerDocumentKind } from "@/db/schema";

/** Kept under the hosting platform's request size limit. */
export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;
export const MAX_DOCUMENTS_PER_WORKER = 20;

export const DOCUMENT_KINDS: { value: WorkerDocumentKind; label: string }[] = [
  { value: "background_check", label: "Criminal record check" },
  { value: "agreement", label: "Signed agreement" },
  { value: "other", label: "Other document" },
];

export function isDocumentKind(v: string): v is WorkerDocumentKind {
  return DOCUMENT_KINDS.some((k) => k.value === v);
}

/** Decides the file type from its first bytes, not from the name or the browser's claim. */
function sniff(buf: Buffer): string | null {
  if (buf.length >= 5 && buf.subarray(0, 5).toString("latin1") === "%PDF-") return "application/pdf";
  if (buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "image/jpeg";
  if (buf.length >= 8 && buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])))
    return "image/png";
  if (
    buf.length >= 12 &&
    buf.subarray(0, 4).toString("latin1") === "RIFF" &&
    buf.subarray(8, 12).toString("latin1") === "WEBP"
  )
    return "image/webp";
  return null;
}

function cleanName(name: string): string {
  const base = name.split(/[\\/]/).pop() ?? "";
  const cleaned = base.replace(/[^\p{L}\p{N} ._-]/gu, "").trim().slice(0, 120);
  return cleaned || "document";
}

export type SaveResult = { ok: true; id: number } | { ok: false; error: string };

export async function saveWorkerDocument(input: {
  workerId: number;
  kind: string;
  uploadedBy: "worker" | "admin";
  file: unknown;
}): Promise<SaveResult> {
  if (!isDocumentKind(input.kind)) return { ok: false, error: "Choose what kind of document this is." };
  const file = input.file;
  if (!(file instanceof File) || file.size === 0) return { ok: false, error: "Choose a file to upload." };
  if (file.size > MAX_UPLOAD_BYTES) return { ok: false, error: "That file is over 4 MB. Upload a smaller PDF or photo." };

  const data = Buffer.from(await file.arrayBuffer());
  const contentType = sniff(data);
  if (!contentType) return { ok: false, error: "Upload a PDF, JPG, PNG or WebP file." };

  const db = getDb();
  const [{ n }] = await db
    .select({ n: count() })
    .from(schema.workerDocuments)
    .where(eq(schema.workerDocuments.workerId, input.workerId));
  if (n >= MAX_DOCUMENTS_PER_WORKER) {
    return { ok: false, error: "This worker already has the maximum number of documents. Delete one first." };
  }

  const id = await db.transaction(async (tx) => {
    const [doc] = await tx
      .insert(schema.workerDocuments)
      .values({
        workerId: input.workerId,
        kind: input.kind as WorkerDocumentKind,
        fileName: cleanName(file.name),
        contentType,
        sizeBytes: data.length,
        uploadedBy: input.uploadedBy,
      })
      .returning({ id: schema.workerDocuments.id });
    await tx.insert(schema.workerDocumentFiles).values({ documentId: doc.id, data });
    return doc.id;
  });
  return { ok: true, id };
}
