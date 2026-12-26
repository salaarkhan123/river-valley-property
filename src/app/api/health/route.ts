import { sql } from "drizzle-orm";
import { connection } from "next/server";
import { getDb } from "@/db";

/** For uptime monitors: 200 when the site can reach its database, 503 when it can't. */
export async function GET() {
  await connection();
  const started = Date.now();
  try {
    await getDb().execute(sql`select 1`);
    return Response.json(
      { ok: true, database: "up", ms: Date.now() - started },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (err) {
    console.error("Health check failed", err);
    return Response.json(
      { ok: false, database: "down" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
