import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { getDb, schema } from "@/db";
import { saveWorkerDocument } from "@/lib/worker-files";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** A worker uploads their own document through their private link. They can send, never read. */
export async function POST(request: Request, ctx: RouteContext<"/api/worker-upload/[token]">) {
  const { token } = await ctx.params;
  const gone = Response.json({ error: "This upload link is no longer valid. Ask for a new one." }, { status: 404 });
  if (!UUID.test(token)) return gone;
  const [worker] = await getDb()
    .select({ id: schema.workers.id })
    .from(schema.workers)
    .where(and(eq(schema.workers.uploadToken, token), eq(schema.workers.active, true)))
    .limit(1);
  if (!worker) return gone;

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ error: "That upload could not be read. Try a smaller file." }, { status: 400 });
  }
  if (form.get("consent") !== "yes") {
    return Response.json({ error: "Tick the box to confirm before uploading." }, { status: 400 });
  }
  const result = await saveWorkerDocument({
    workerId: worker.id,
    kind: String(form.get("kind") ?? ""),
    uploadedBy: "worker",
    file: form.get("file"),
  });
  if (!result.ok) return Response.json({ error: result.error }, { status: 400 });
  revalidatePath("/admin", "layout");
  return Response.json({ ok: true });
}
