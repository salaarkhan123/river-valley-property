import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { getDb, schema } from "@/db";
import { requireAdmin } from "@/lib/auth";
import { saveWorkerDocument } from "@/lib/worker-files";

/** Admin upload of a document for a worker (for example a paper copy you scanned). */
export async function POST(request: Request, ctx: RouteContext<"/admin/workers/[id]/upload">) {
  await requireAdmin();
  const workerId = Number((await ctx.params).id);
  if (!Number.isInteger(workerId) || workerId <= 0) return Response.json({ error: "Unknown worker." }, { status: 404 });
  const [worker] = await getDb()
    .select({ id: schema.workers.id })
    .from(schema.workers)
    .where(eq(schema.workers.id, workerId))
    .limit(1);
  if (!worker) return Response.json({ error: "Unknown worker." }, { status: 404 });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ error: "That upload could not be read. Try a smaller file." }, { status: 400 });
  }
  const result = await saveWorkerDocument({
    workerId,
    kind: String(form.get("kind") ?? ""),
    uploadedBy: "admin",
    file: form.get("file"),
  });
  if (!result.ok) return Response.json({ error: result.error }, { status: 400 });
  revalidatePath("/admin", "layout");
  return Response.json({ ok: true });
}
