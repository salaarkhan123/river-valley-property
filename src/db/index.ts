import "server-only";
import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

type Db = PostgresJsDatabase<typeof schema>;

const globalForDb = globalThis as unknown as { __rvDb?: Db };

function intFromEnv(name: string, fallback: number): number {
  const n = Number(process.env[name]);
  return Number.isInteger(n) && n > 0 ? n : fallback;
}

function createDb(): Db {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error(
      "DATABASE_URL is not set. Copy .env.example to .env.local and fill it in.",
    );
  }
  const client = postgres(url, {
    // Works through connection poolers (Neon, Supabase, PgBouncer).
    prepare: false,
    // Each server instance keeps a small pool; the host's pooler shares them out.
    max: intFromEnv("DB_POOL_MAX", 5),
    // Drop idle connections so a quiet site doesn't hold slots open.
    idle_timeout: 20,
    // Recycle connections so a database restart or failover heals by itself.
    max_lifetime: 60 * 30,
    // Fail fast with a clear error instead of hanging a page.
    connect_timeout: 10,
  });
  return drizzle(client, { schema });
}

/** Lazily created so builds without a database still succeed. */
export function getDb(): Db {
  if (!globalForDb.__rvDb) {
    globalForDb.__rvDb = createDb();
  }
  return globalForDb.__rvDb;
}

const TRANSIENT_CODES = new Set([
  "ECONNRESET",
  "ECONNREFUSED",
  "EPIPE",
  "ETIMEDOUT",
  "CONNECTION_CLOSED",
  "CONNECTION_ENDED",
  "CONNECT_TIMEOUT",
  "57P01", // admin_shutdown
  "57P02", // crash_shutdown
  "57P03", // cannot_connect_now
  "08000",
  "08003",
  "08006",
  "40001", // serialization_failure
  "40P01", // deadlock_detected
]);

/** Postgres or network error code, looking through Drizzle's wrapper. */
export function dbErrorCode(err: unknown): string | undefined {
  for (let e: unknown = err, depth = 0; e && depth < 4; depth++) {
    if (typeof e !== "object") return undefined;
    const code = (e as { code?: unknown }).code;
    if (typeof code === "string") return code;
    e = (e as { cause?: unknown }).cause;
  }
  return undefined;
}

export function isUniqueViolation(err: unknown): boolean {
  return dbErrorCode(err) === "23505";
}

/** Name of the constraint a database error broke, if any. */
export function dbConstraint(err: unknown): string | undefined {
  for (let e: unknown = err, depth = 0; e && depth < 4; depth++) {
    if (typeof e !== "object") return undefined;
    const name = (e as { constraint_name?: unknown }).constraint_name;
    if (typeof name === "string") return name;
    e = (e as { cause?: unknown }).cause;
  }
  return undefined;
}

/**
 * Run a database call again if the connection dropped mid-flight
 * (database restart, pooler hiccup). Only use for work that is safe to repeat.
 */
export async function withDbRetry<T>(fn: () => Promise<T>, retries = 2): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fn();
    } catch (err) {
      const code = dbErrorCode(err);
      if (attempt >= retries || !code || !TRANSIENT_CODES.has(code)) throw err;
      await new Promise((r) => setTimeout(r, 150 * 2 ** attempt));
    }
  }
}

export { schema };
