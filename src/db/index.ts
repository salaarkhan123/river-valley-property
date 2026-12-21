import "server-only";
import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

type Db = PostgresJsDatabase<typeof schema>;

const globalForDb = globalThis as unknown as { __rvDb?: Db };

function createDb(): Db {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error(
      "DATABASE_URL is not set. Copy .env.example to .env.local and fill it in.",
    );
  }
  // prepare: false keeps this compatible with pooled connections (Neon, Supabase, PgBouncer)
  const client = postgres(url, { prepare: false, max: 5 });
  return drizzle(client, { schema });
}

/** Lazily created so builds without a database still succeed. */
export function getDb(): Db {
  if (!globalForDb.__rvDb) {
    globalForDb.__rvDb = createDb();
  }
  return globalForDb.__rvDb;
}

export { schema };
