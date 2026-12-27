"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { getDb, schema } from "@/db";
import { requireAdmin } from "@/lib/auth";

const optional = (max: number) =>
  z
    .string()
    .trim()
    .max(max, "That is too long.")
    .transform((v) => (v === "" ? null : v));

const workerSchema = z.object({
  name: z.string().trim().min(2, "Enter the worker's name.").max(120),
  phone: optional(40),
  email: optional(200).refine((v) => v === null || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), "Enter a valid email."),
  role: optional(80),
  payTerms: optional(200),
  crewId: z
    .string()
    .transform((v) => (v === "" ? null : Number(v)))
    .refine((v) => v === null || (Number.isInteger(v) && v > 0), "Unknown crew"),
  startDate: z
    .string()
    .trim()
    .refine((v) => v === "" || /^\d{4}-\d{2}-\d{2}$/.test(v), "Enter a valid start date.")
    .transform((v) => (v === "" ? null : v)),
  notes: optional(2000),
});

export type WorkerState = { error: string; saved?: boolean };

function parseWorker(formData: FormData) {
  return workerSchema.safeParse({
    name: String(formData.get("name") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    email: String(formData.get("email") ?? ""),
    role: String(formData.get("role") ?? ""),
    payTerms: String(formData.get("payTerms") ?? ""),
    crewId: String(formData.get("crewId") ?? ""),
    startDate: String(formData.get("startDate") ?? ""),
    notes: String(formData.get("notes") ?? ""),
  });
}

export async function createWorker(_prev: WorkerState, formData: FormData): Promise<WorkerState> {
  await requireAdmin();
  const parsed = parseWorker(formData);
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Check the fields." };
  const [row] = await getDb().insert(schema.workers).values(parsed.data).returning({ id: schema.workers.id });
  revalidatePath("/admin", "layout");
  redirect(`/admin/workers/${row.id}`);
}

export async function updateWorker(workerId: number, _prev: WorkerState, formData: FormData): Promise<WorkerState> {
  await requireAdmin();
  const parsed = parseWorker(formData);
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Check the fields." };
  await getDb()
    .update(schema.workers)
    .set({ ...parsed.data, active: formData.get("active") === "on" })
    .where(eq(schema.workers.id, workerId));
  revalidatePath("/admin", "layout");
  return { error: "", saved: true };
}

/** Removes the worker with every document and file they have. */
export async function deleteWorker(workerId: number): Promise<void> {
  await requireAdmin();
  await getDb().delete(schema.workers).where(eq(schema.workers.id, workerId));
  revalidatePath("/admin", "layout");
  redirect("/admin/workers");
}

/** Cancels the old upload link by replacing its secret. */
export async function resetUploadLink(workerId: number): Promise<void> {
  await requireAdmin();
  await getDb()
    .update(schema.workers)
    .set({ uploadToken: crypto.randomUUID() })
    .where(eq(schema.workers.id, workerId));
  revalidatePath("/admin", "layout");
}

export async function reviewDocument(documentId: number, status: "accepted" | "rejected"): Promise<void> {
  await requireAdmin();
  await getDb()
    .update(schema.workerDocuments)
    .set({ status, reviewedAt: new Date() })
    .where(eq(schema.workerDocuments.id, documentId));
  revalidatePath("/admin", "layout");
}

/** Deletes the file but keeps the record of what was received and the decision. */
export async function removeDocumentFile(documentId: number): Promise<void> {
  await requireAdmin();
  const db = getDb();
  await db.transaction(async (tx) => {
    await tx.delete(schema.workerDocumentFiles).where(eq(schema.workerDocumentFiles.documentId, documentId));
    await tx
      .update(schema.workerDocuments)
      .set({ fileRemovedAt: new Date() })
      .where(eq(schema.workerDocuments.id, documentId));
  });
  revalidatePath("/admin", "layout");
}

/** Deletes the record and its file. */
export async function deleteDocument(documentId: number): Promise<void> {
  await requireAdmin();
  await getDb().delete(schema.workerDocuments).where(eq(schema.workerDocuments.id, documentId));
  revalidatePath("/admin", "layout");
}
