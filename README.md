# River Valley Cleaning & Hauling

Website and booking system for an Edmonton property services company: junk removal, moving help, office and turnover cleaning, power washing, lawn care, windows and gutters, garage cleanouts, snow removal and holiday lights.

## What's in it

**Public site**
- Home page, a services comparison page and a page per service (`src/lib/services.ts` holds every service, price, season and booking question).
- Three-step booking form at `/book`. It saves to Postgres, emails the customer and owner (if Resend is set up), and shows a reference like `RV-7K3Q9`.

**Admin** (`/admin`, one owner login)
- Overview: new requests, jobs in the next 7 days, this week's revenue and margin.
- Bookings: search and filter, then open a booking to set status, crew, scheduled date, quoted and final price, labour hours and direct costs.
- Crews: add crews and crew leads, and deactivate them.
- Job numbers: completed jobs by service for a week, 4 weeks or 26 weeks. Shows revenue, hours, labour cost, direct costs and margin, with margins below each service's target in red.

## Stack

Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS 4, Drizzle ORM with Postgres, Resend for email, and JWT session cookies (`jose`) with a bcrypt password hash.

## Run it locally

```bash
npm install
cp .env.example .env.local      # fill in the values
npm run hash-password -- "a-long-password"   # paste the output into ADMIN_PASSWORD_HASH
npm run db:migrate              # creates the tables
npm run dev
```

Open http://localhost:3000 and http://localhost:3000/admin.

## Deploy on Vercel

1. Create a Postgres database. Neon, Supabase, Render or Vercel's Postgres integration all work.
2. Import this repo in Vercel.
3. Add the environment variables from `.env.example` in the Vercel project settings. `SESSION_SECRET` should be a long random string (`openssl rand -base64 48`).
4. Run the migration once against the production database: `DATABASE_URL=... npm run db:migrate`.
5. Deploy, then sign in at `/admin`.

## Database

Postgres, with the schema in `src/db/schema.ts` and every change recorded as a numbered SQL file in `drizzle/`.

**Changing the schema**

1. Edit `src/db/schema.ts`.
2. Run `npm run db:generate -- --name what_changed` to create the migration. Read the SQL it wrote.
3. For anything Drizzle can't express (triggers, functions, data fixes), run `npx drizzle-kit generate --custom --name what_changed` and write the SQL by hand.
4. Run `npm run db:migrate`. Never edit a migration that has already been applied to production; add a new one.

On Vercel, pending migrations are applied automatically at the start of every build (`scripts/migrate-on-deploy.mjs`), including preview builds, which share the production database. If one fails, the build fails and the previous version stays live.

CI fails if the schema and the migrations disagree, or if the migrations don't apply to an empty database.

**What the database guarantees on its own**

- Prices, hours and costs can't be negative. A business booking must have a business name. A booking is marked completed if and only if it has a completed time.
- `updated_at` is set by a trigger on every change.
- Every status change is written to `booking_events` by a trigger, so there is a history even for changes made outside the app.
- `submission_id` is unique: a double-clicked or retried booking form returns the first booking instead of creating a second one, and sends the emails once.

**Connections**

- `DATABASE_URL` should be the host's pooled connection string. The app keeps at most `DB_POOL_MAX` (default 5) connections per server instance, drops idle ones after 20 seconds and recycles them every 30 minutes.
- `DATABASE_URL_UNPOOLED` (optional) is used for migrations, which need a direct connection.
- Booking saves retry automatically if the connection drops mid-request.

**Monitoring and backups**

- `GET /api/health` returns 200 when the site can reach the database and 503 when it can't. Point an uptime monitor at it.
- Turn on your host's point-in-time recovery (Neon and Supabase both have it) and check how many days it keeps.
- For an extra copy you control: `pg_dump "$DATABASE_URL_UNPOOLED" --format=custom --file=river-valley-$(date +%F).dump`. Restore into an empty database with `pg_restore --no-owner --dbname="$TARGET_URL" file.dump`. Do a test restore once so you know it works.

**When it grows**

The admin lists and reports are indexed and paged, so they stay fast into the hundreds of thousands of bookings. The admin search uses `ILIKE '%text%'`, which scans the table; if search gets slow, add the `pg_trgm` extension and trigram indexes on the searched columns.

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Route types plus TypeScript check |
| `npm run db:generate` | Create a migration from schema changes |
| `npm run db:migrate` | Apply migrations |
| `npm run hash-password -- "pw"` | Make the admin password hash |

## Workers and their documents

- `workers` holds contact details, role, pay terms and crew for each person who works jobs.
- `worker_documents` is one row per uploaded document (criminal record check, signed agreement, other) with its review status.
- `worker_document_files` holds the file bytes, apart from the record so lists never load them. Files are limited to 4 MB and to PDF, JPG, PNG or WebP, checked by content.
- Each worker has a private upload link (`/upload/<token>`). It lets them send documents and nothing else. Making a new link, or marking the worker inactive, turns the old link off.
- Files are served only through `/admin/workers/documents/<id>`, which requires an admin session and is never cached.
- Deleting a document deletes its file. Deleting a worker deletes all of their documents and files. "Delete file, keep record" removes the file and keeps the date and decision.
- To move files to object storage later, change `src/lib/worker-files.ts` and the document route; nothing else reads the bytes.
