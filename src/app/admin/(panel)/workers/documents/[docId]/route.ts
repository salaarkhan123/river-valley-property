import { eq } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { requireAdmin } from "@/lib/auth";

/** Shows a worker's document to a signed-in admin only. Never cached. */
export async function GET(_request: Request, ctx: RouteContext<"/admin/workers/documents/[docId]">) {
  await requireAdmin();
  const id = Number((await ctx.params).docId);
  if (!Number.isInteger(id) || id <= 0) return new Response("Not found", { status: 404 });
  const [row] = await getDb()
    .select({
      fileName: schema.workerDocuments.fileName,
      contentType: schema.workerDocuments.contentType,
      data: schema.workerDocumentFiles.data,
    })
    .from(schema.workerDocuments)
    .innerJoin(schema.workerDocumentFiles, eq(schema.workerDocumentFiles.documentId, schema.workerDocuments.id))
    .where(eq(schema.workerDocuments.id, id))
    .limit(1);
  if (!row) return new Response("This file has been removed.", { status: 404 });
  const asciiName = row.fileName.replace(/[^\x20-\x7e]/g, "_").replace(/["\\]/g, "_");
  return new Response(new Uint8Array(row.data), {
    headers: {
      "Content-Type": row.contentType,
      "Content-Length": String(row.data.length),
      "Content-Disposition": `inline; filename="${asciiName}"`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; sandbox",
      "X-Robots-Tag": "noindex",
    },
  });
}
