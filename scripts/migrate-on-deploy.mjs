// Runs before `next build`. On Vercel it applies any pending database
// migrations first, so new code never goes live against an old schema.
// If a migration fails the build fails, and the previous version stays live.
// Outside Vercel (your laptop, CI) it does nothing: run `npm run db:migrate` yourself.
import { spawnSync } from "node:child_process";

if (process.env.VERCEL !== "1") {
  process.exit(0);
}
if (!process.env.DATABASE_URL && !process.env.DATABASE_URL_UNPOOLED) {
  console.error("migrate-on-deploy: DATABASE_URL is not set, so migrations cannot run.");
  process.exit(1);
}
console.log("migrate-on-deploy: applying database migrations");
const result = spawnSync("npx", ["drizzle-kit", "migrate"], { stdio: "inherit" });
process.exit(result.status ?? 1);
